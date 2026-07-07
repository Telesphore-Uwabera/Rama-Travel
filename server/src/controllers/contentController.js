/**
 * contentController.js
 * Manages admin-posted content: Tours, Opportunities (jobs/scholarships), Stats
 */
const pool = require('../db/pool');

/* ═══════════════════════════════════════════
   TOURS
═══════════════════════════════════════════ */

async function getTours(req, res, next) {
  try {
    const { category, featured, limit = 20, page = 1 } = req.query;
    const offset = (page - 1) * limit;
    const params = [];
    const filters = ['is_active = TRUE'];

    if (category) { params.push(category); filters.push(`category = $${params.length}`); }
    if (featured === 'true') filters.push('is_featured = TRUE');

    params.push(limit, offset);
    const where = `WHERE ${filters.join(' AND ')}`;

    const { rows } = await pool.query(
      `SELECT * FROM tours ${where} ORDER BY is_featured DESC, sort_order ASC, created_at DESC LIMIT $${params.length - 1} OFFSET $${params.length}`,
      params
    );
    const { rows: c } = await pool.query(`SELECT COUNT(*) FROM tours ${where}`, params.slice(0, -2));

    res.json({ success: true, data: rows, pagination: { page: Number(page), limit: Number(limit), total: Number(c[0].count) } });
  } catch (err) { next(err); }
}

async function getTour(req, res, next) {
  try {
    const { rows } = await pool.query('SELECT * FROM tours WHERE id = $1 AND is_active = TRUE', [req.params.id]);
    if (!rows.length) return res.status(404).json({ success: false, message: 'Tour not found.' });
    res.json({ success: true, data: rows[0] });
  } catch (err) { next(err); }
}

async function createTour(req, res, next) {
  try {
    const {
      title, category, description, duration, maxPeople, location,
      price, priceNote, imageUrl, badge, includes, highlights,
      isFeatured, sortOrder
    } = req.body;

    if (!title || !category || !price) {
      return res.status(400).json({ success: false, message: 'Title, category and price are required.' });
    }

    const { rows } = await pool.query(
      `INSERT INTO tours (title, category, description, duration, max_people, location,
        price, price_note, image_url, badge, includes, highlights, is_featured, sort_order)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14) RETURNING *`,
      [title, category, description || null, duration || null, maxPeople || null, location || null,
       price, priceNote || 'per person', imageUrl || null, badge || null,
       Array.isArray(includes) ? JSON.stringify(includes) : includes || null,
       Array.isArray(highlights) ? JSON.stringify(highlights) : highlights || null,
       isFeatured || false, sortOrder || 0]
    );
    res.status(201).json({ success: true, message: 'Tour created.', data: rows[0] });
  } catch (err) { next(err); }
}

async function updateTour(req, res, next) {
  try {
    const fields = ['title','category','description','duration','max_people','location',
                    'price','price_note','image_url','badge','includes','highlights',
                    'is_featured','sort_order','is_active'];
    const bodyMap = { title:'title', category:'category', description:'description',
                      duration:'duration', maxPeople:'max_people', location:'location',
                      price:'price', priceNote:'price_note', imageUrl:'image_url',
                      badge:'badge', includes:'includes', highlights:'highlights',
                      isFeatured:'is_featured', sortOrder:'sort_order', isActive:'is_active' };
    const updates = []; const params = [];
    for (const [bodyKey, colName] of Object.entries(bodyMap)) {
      if (req.body[bodyKey] !== undefined) {
        params.push(req.body[bodyKey]);
        updates.push(`${colName} = $${params.length}`);
      }
    }
    if (!updates.length) return res.status(400).json({ success: false, message: 'Nothing to update.' });
    params.push(req.params.id);
    const { rows } = await pool.query(
      `UPDATE tours SET ${updates.join(', ')}, updated_at = NOW() WHERE id = $${params.length} RETURNING *`, params
    );
    if (!rows.length) return res.status(404).json({ success: false, message: 'Tour not found.' });
    res.json({ success: true, data: rows[0] });
  } catch (err) { next(err); }
}

async function deleteTour(req, res, next) {
  try {
    await pool.query('UPDATE tours SET is_active = FALSE WHERE id = $1', [req.params.id]);
    res.json({ success: true, message: 'Tour archived.' });
  } catch (err) { next(err); }
}

/* ═══════════════════════════════════════════
   OPPORTUNITIES (Jobs & Scholarships)
═══════════════════════════════════════════ */

async function getOpportunities(req, res, next) {
  try {
    const { type, country, limit = 20, page = 1 } = req.query;
    const offset = (page - 1) * limit;
    const params = [];
    const filters = ['is_active = TRUE'];

    if (type)    { params.push(type);    filters.push(`type = $${params.length}`); }
    if (country) { params.push(`%${country}%`); filters.push(`country ILIKE $${params.length}`); }

    params.push(limit, offset);
    const where = `WHERE ${filters.join(' AND ')}`;

    const { rows } = await pool.query(
      `SELECT * FROM opportunities ${where} ORDER BY is_featured DESC, created_at DESC LIMIT $${params.length - 1} OFFSET $${params.length}`,
      params
    );
    const { rows: c } = await pool.query(`SELECT COUNT(*) FROM opportunities ${where}`, params.slice(0, -2));

    res.json({ success: true, data: rows, pagination: { page: Number(page), limit: Number(limit), total: Number(c[0].count) } });
  } catch (err) { next(err); }
}

async function createOpportunity(req, res, next) {
  try {
    const {
      type, title, country, organization, deadline, description,
      requirements, benefits, applicationUrl, isFeatured
    } = req.body;

    if (!type || !title || !country) {
      return res.status(400).json({ success: false, message: 'Type, title and country are required.' });
    }

    const { rows } = await pool.query(
      `INSERT INTO opportunities (type, title, country, organization, deadline, description,
        requirements, benefits, application_url, is_featured)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`,
      [type, title, country, organization || null, deadline || null, description || null,
       requirements || null, benefits || null, applicationUrl || null, isFeatured || false]
    );
    res.status(201).json({ success: true, message: 'Opportunity created.', data: rows[0] });
  } catch (err) { next(err); }
}

async function updateOpportunity(req, res, next) {
  try {
    const { isActive, isFeatured, title, description, deadline } = req.body;
    const updates = []; const params = [];
    if (isActive   !== undefined) { params.push(isActive);   updates.push(`is_active = $${params.length}`); }
    if (isFeatured !== undefined) { params.push(isFeatured); updates.push(`is_featured = $${params.length}`); }
    if (title)       { params.push(title);       updates.push(`title = $${params.length}`); }
    if (description) { params.push(description); updates.push(`description = $${params.length}`); }
    if (deadline)    { params.push(deadline);    updates.push(`deadline = $${params.length}`); }
    if (!updates.length) return res.status(400).json({ success: false, message: 'Nothing to update.' });
    params.push(req.params.id);
    const { rows } = await pool.query(
      `UPDATE opportunities SET ${updates.join(', ')}, updated_at = NOW() WHERE id = $${params.length} RETURNING *`, params
    );
    if (!rows.length) return res.status(404).json({ success: false, message: 'Not found.' });
    res.json({ success: true, data: rows[0] });
  } catch (err) { next(err); }
}

async function deleteOpportunity(req, res, next) {
  try {
    await pool.query('UPDATE opportunities SET is_active = FALSE WHERE id = $1', [req.params.id]);
    res.json({ success: true, message: 'Opportunity archived.' });
  } catch (err) { next(err); }
}

module.exports = {
  getTours, getTour, createTour, updateTour, deleteTour,
  getOpportunities, createOpportunity, updateOpportunity, deleteOpportunity,
};
