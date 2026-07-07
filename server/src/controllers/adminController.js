const pool = require('../db/pool');

/**
 * Admin dashboard stats summary
 */
async function getDashboardStats(req, res, next) {
  try {
    const [users, visaApps, tours, flights, contacts, revenue] = await Promise.all([
      pool.query(`SELECT
        COUNT(*) AS total,
        COUNT(*) FILTER (WHERE status = 'active')  AS active,
        COUNT(*) FILTER (WHERE status = 'pending') AS pending,
        COUNT(*) FILTER (WHERE created_at >= NOW() - INTERVAL '30 days') AS new_this_month
        FROM users WHERE role = 'client'`),
      pool.query(`SELECT
        COUNT(*) AS total,
        COUNT(*) FILTER (WHERE status = 'submitted') AS submitted,
        COUNT(*) FILTER (WHERE status = 'in_review') AS in_review,
        COUNT(*) FILTER (WHERE status = 'approved')  AS approved
        FROM visa_applications`),
      pool.query(`SELECT COUNT(*) AS total,
        COUNT(*) FILTER (WHERE status = 'pending')   AS pending,
        COUNT(*) FILTER (WHERE status = 'confirmed') AS confirmed
        FROM tour_bookings`),
      pool.query(`SELECT COUNT(*) AS total,
        COUNT(*) FILTER (WHERE status = 'pending')   AS pending,
        COUNT(*) FILTER (WHERE status = 'confirmed') AS confirmed
        FROM flight_bookings`),
      pool.query(`SELECT COUNT(*) AS total,
        COUNT(*) FILTER (WHERE is_read = FALSE) AS unread
        FROM contact_messages`),
      pool.query(`SELECT COALESCE(SUM(amount),0) AS total FROM payments WHERE status = 'paid'`),
    ]);

    res.json({
      success: true,
      data: {
        users:        users.rows[0],
        visaApps:     visaApps.rows[0],
        tourBookings: tours.rows[0],
        flightBookings: flights.rows[0],
        contacts:     contacts.rows[0],
        totalRevenue: revenue.rows[0].total,
      },
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Admin: list all users with filters
 */
async function getUsers(req, res, next) {
  try {
    const { role, status, search, page = 1, limit = 30 } = req.query;
    const offset = (page - 1) * limit;
    const params = [];
    const filters = [];

    if (role)   { params.push(role);   filters.push(`role = $${params.length}`); }
    if (status) { params.push(status); filters.push(`status = $${params.length}`); }
    if (search) {
      params.push(`%${search}%`);
      filters.push(`(first_name ILIKE $${params.length} OR last_name ILIKE $${params.length} OR email ILIKE $${params.length})`);
    }

    const where = filters.length ? `WHERE ${filters.join(' AND ')}` : '';
    params.push(limit, offset);

    const { rows } = await pool.query(`
      SELECT id, first_name, last_name, email, phone, nationality,
             country_of_residence, service_interest, role, status,
             email_verified, last_login, created_at
      FROM users ${where}
      ORDER BY created_at DESC
      LIMIT $${params.length - 1} OFFSET $${params.length}
    `, params);

    const count = await pool.query(
      `SELECT COUNT(*) FROM users ${where}`,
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

/**
 * Admin: update user role or status
 */
async function updateUser(req, res, next) {
  try {
    const { role, status } = req.body;
    const updates = [];
    const params  = [];

    if (role)   { params.push(role);   updates.push(`role = $${params.length}`); }
    if (status) { params.push(status); updates.push(`status = $${params.length}`); }

    if (!updates.length) {
      return res.status(400).json({ success: false, message: 'Nothing to update.' });
    }

    params.push(req.params.id);
    const { rows } = await pool.query(
      `UPDATE users SET ${updates.join(', ')} WHERE id = $${params.length} RETURNING id, email, role, status`,
      params
    );

    if (!rows.length) return res.status(404).json({ success: false, message: 'User not found.' });
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
}

/**
 * Admin: add a notification for a user
 */
async function sendNotification(req, res, next) {
  try {
    const { userId, title, body, type } = req.body;
    await pool.query(
      'INSERT INTO notifications (user_id, title, body, type) VALUES ($1,$2,$3,$4)',
      [userId, title, body, type || null]
    );
    res.status(201).json({ success: true, message: 'Notification sent.' });
  } catch (err) {
    next(err);
  }
}

module.exports = { getDashboardStats, getUsers, updateUser, sendNotification };
