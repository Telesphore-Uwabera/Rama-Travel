const pool = require('../db/pool');
const { sendStatusUpdateEmail } = require('../services/email');

/* ─── CLIENT: Create application ─────────────────────────── */
async function createApplication(req, res, next) {
  try {
    const { serviceType, destination, travelDate, notes } = req.body;

    const { rows } = await pool.query(`
      INSERT INTO visa_applications
        (user_id, service_type, destination, travel_date, notes, status, submitted_at)
      VALUES ($1, $2, $3, $4, $5, 'submitted', NOW())
      RETURNING *
    `, [req.user.id, serviceType, destination, travelDate || null, notes || null]);

    res.status(201).json({ success: true, message: 'Application submitted.', data: rows[0] });
  } catch (err) {
    next(err);
  }
}

/* ─── CLIENT: My applications ────────────────────────────── */
async function getMyApplications(req, res, next) {
  try {
    const { rows } = await pool.query(`
      SELECT va.*,
             u.first_name AS staff_first, u.last_name AS staff_last
      FROM visa_applications va
      LEFT JOIN users u ON u.id = va.assigned_to
      WHERE va.user_id = $1
      ORDER BY va.created_at DESC
    `, [req.user.id]);

    res.json({ success: true, data: rows });
  } catch (err) {
    next(err);
  }
}

/* ─── CLIENT: Single application ────────────────────────── */
async function getApplication(req, res, next) {
  try {
    const { rows } = await pool.query(
      'SELECT * FROM visa_applications WHERE id = $1 AND user_id = $2',
      [req.params.id, req.user.id]
    );

    if (!rows.length) return res.status(404).json({ success: false, message: 'Application not found.' });
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
}

/* ─── ADMIN: All applications ────────────────────────────── */
async function getAllApplications(req, res, next) {
  try {
    const { status, type, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;
    const params = [];
    const filters = [];

    if (status) { params.push(status); filters.push(`va.status = $${params.length}`); }
    if (type)   { params.push(type);   filters.push(`va.service_type = $${params.length}`); }

    const where = filters.length ? `WHERE ${filters.join(' AND ')}` : '';
    params.push(limit, offset);

    const { rows } = await pool.query(`
      SELECT va.*,
             u.first_name, u.last_name, u.email, u.phone,
             s.first_name AS staff_first, s.last_name AS staff_last
      FROM visa_applications va
      JOIN users u ON u.id = va.user_id
      LEFT JOIN users s ON s.id = va.assigned_to
      ${where}
      ORDER BY va.created_at DESC
      LIMIT $${params.length - 1} OFFSET $${params.length}
    `, params);

    const count = await pool.query(
      `SELECT COUNT(*) FROM visa_applications va ${where}`,
      params.slice(0, params.length - 2)
    );

    res.json({
      success: true,
      data: rows,
      pagination: { page: Number(page), limit: Number(limit), total: Number(count.rows[0].count) },
    });
  } catch (err) {
    next(err);
  }
}

/* ─── ADMIN/STAFF: Update application status ─────────────── */
async function updateApplicationStatus(req, res, next) {
  try {
    const { status, adminNotes, assignedTo } = req.body;

    const { rows } = await pool.query(`
      UPDATE visa_applications
      SET status = $1,
          admin_notes = COALESCE($2, admin_notes),
          assigned_to = COALESCE($3::uuid, assigned_to),
          resolved_at = CASE WHEN $1 IN ('approved','rejected','cancelled') THEN NOW() ELSE resolved_at END
      WHERE id = $4
      RETURNING *, (SELECT email FROM users WHERE id = user_id) AS user_email,
                   (SELECT first_name FROM users WHERE id = user_id) AS user_first_name
    `, [status, adminNotes || null, assignedTo || null, req.params.id]);

    if (!rows.length) return res.status(404).json({ success: false, message: 'Application not found.' });

    const app = rows[0];
    // Email notification (non-blocking)
    sendStatusUpdateEmail(
      { email: app.user_email, first_name: app.user_first_name },
      app.service_type.replace(/_/g, ' '),
      status
    ).catch(e => console.error('Status email error:', e.message));

    res.json({ success: true, message: 'Status updated.', data: app });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createApplication,
  getMyApplications,
  getApplication,
  getAllApplications,
  updateApplicationStatus,
};
