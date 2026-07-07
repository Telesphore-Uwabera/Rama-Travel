const pool = require('../db/pool');

/** PUBLIC: Get approved/featured reviews */
async function getReviews(req, res, next) {
  try {
    const { limit = 10, featured } = req.query;
    const whereClause = featured === 'true'
      ? 'WHERE is_approved = TRUE AND is_featured = TRUE'
      : 'WHERE is_approved = TRUE';
    const { rows } = await pool.query(
      `SELECT id, name, service_type, destination, rating, quote, created_at
       FROM reviews ${whereClause}
       ORDER BY is_featured DESC, created_at DESC LIMIT $1`,
      [Number(limit)]
    );
    res.json({ success: true, data: rows });
  } catch (err) { next(err); }
}

/** PUBLIC: Submit a new review */
async function submitReview(req, res, next) {
  try {
    const { name, email, serviceType, destination, rating, quote } = req.body;
    if (!name || !quote) return res.status(400).json({ success: false, message: 'Name and review text are required.' });
    await pool.query(
      `INSERT INTO reviews (name, email, service_type, destination, rating, quote) VALUES ($1,$2,$3,$4,$5,$6)`,
      [name, email || null, serviceType || null, destination || null, Math.min(5, Math.max(1, parseInt(rating) || 5)), quote]
    );
    res.status(201).json({ success: true, message: 'Thank you! Your review has been submitted for approval.' });
  } catch (err) { next(err); }
}

/** ADMIN: All reviews */
async function getAllReviews(req, res, next) {
  try {
    const { approved, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;
    const params = [limit, offset];
    let where = '';
    if (approved !== undefined) { params.push(approved === 'true'); where = `WHERE is_approved = $${params.length}`; }
    const { rows } = await pool.query(`SELECT * FROM reviews ${where} ORDER BY created_at DESC LIMIT $1 OFFSET $2`, params);
    const { rows: c } = await pool.query(`SELECT COUNT(*) FROM reviews ${where}`, params.slice(2));
    res.json({ success: true, data: rows, pagination: { page: Number(page), limit: Number(limit), total: Number(c[0].count) } });
  } catch (err) { next(err); }
}

/** ADMIN: Update approval/featured */
async function updateReview(req, res, next) {
  try {
    const { isApproved, isFeatured } = req.body;
    const updates = []; const params = [];
    if (isApproved !== undefined) { params.push(isApproved); updates.push(`is_approved = $${params.length}`); }
    if (isFeatured !== undefined) { params.push(isFeatured); updates.push(`is_featured = $${params.length}`); }
    if (!updates.length) return res.status(400).json({ success: false, message: 'Nothing to update.' });
    params.push(req.params.id);
    const { rows } = await pool.query(`UPDATE reviews SET ${updates.join(', ')} WHERE id = $${params.length} RETURNING *`, params);
    if (!rows.length) return res.status(404).json({ success: false, message: 'Not found.' });
    res.json({ success: true, data: rows[0] });
  } catch (err) { next(err); }
}

async function deleteReview(req, res, next) {
  try {
    await pool.query('DELETE FROM reviews WHERE id = $1', [req.params.id]);
    res.json({ success: true, message: 'Deleted.' });
  } catch (err) { next(err); }
}

module.exports = { getReviews, submitReview, getAllReviews, updateReview, deleteReview };
