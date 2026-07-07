const pool = require('../db/pool');
const { sendContactAutoReplyEmail } = require('../services/email');

/**
 * PUBLIC: submit contact form (no auth required)
 */
async function submitContact(req, res, next) {
  try {
    const { name, email, phone, subject, message, serviceType } = req.body;

    const { rows } = await pool.query(`
      INSERT INTO contact_messages (name, email, phone, subject, message, service_type)
      VALUES ($1,$2,$3,$4,$5,$6)
      RETURNING id, created_at
    `, [name, email.toLowerCase(), phone || null, subject || null, message, serviceType || null]);

    // Send auto-reply (non-blocking)
    sendContactAutoReplyEmail(name, email, subject || 'your inquiry').catch(e =>
      console.error('Auto-reply email error:', e.message)
    );

    res.status(201).json({
      success: true,
      message: "Your message has been received. We'll get back to you soon!",
      data: { id: rows[0].id, receivedAt: rows[0].created_at },
    });
  } catch (err) {
    next(err);
  }
}

/**
 * ADMIN/STAFF: List all messages
 */
async function getAllMessages(req, res, next) {
  try {
    const { isRead, page = 1, limit = 50 } = req.query;
    const offset = (page - 1) * limit;
    const params = [limit, offset];
    const where  = isRead !== undefined ? `WHERE is_read = $3` : '';
    if (isRead !== undefined) params.push(isRead === 'true');

    const { rows } = await pool.query(`
      SELECT * FROM contact_messages ${where}
      ORDER BY is_read ASC, created_at DESC
      LIMIT $1 OFFSET $2
    `, params);

    res.json({ success: true, data: rows });
  } catch (err) {
    next(err);
  }
}

/**
 * ADMIN/STAFF: Mark message as read
 */
async function markAsRead(req, res, next) {
  try {
    await pool.query('UPDATE contact_messages SET is_read = TRUE WHERE id = $1', [req.params.id]);
    res.json({ success: true, message: 'Marked as read.' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  submitContact,
  getAllMessages,
  markAsRead,
};
