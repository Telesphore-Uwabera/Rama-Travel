// Appointments are stored as contact_messages with service_type and a special subject format
// POST /api/appointments — public
const pool = require('../db/pool');
const { sendContactAutoReplyEmail } = require('../services/email');

async function bookAppointment(req, res, next) {
  try {
    const { name, email, phone, serviceType, notes, appointmentDate, appointmentTime } = req.body;

    // Validate required fields
    if (!name || !email || !appointmentDate || !appointmentTime) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, appointment date, and time are required.',
      });
    }

    const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRx.test(email)) {
      return res.status(400).json({ success: false, message: 'Invalid email address.' });
    }

    const subject = `Appointment Request: ${appointmentDate} at ${appointmentTime}`;
    const message = `Service: ${serviceType || 'Not specified'}\nDate: ${appointmentDate}\nTime: ${appointmentTime}\nNotes: ${notes || 'None'}`;

    await pool.query(
      'INSERT INTO contact_messages (name, email, phone, subject, message, service_type) VALUES ($1,$2,$3,$4,$5,$6)',
      [name, email.toLowerCase().trim(), phone || null, subject, message, serviceType || 'other']
    );

    // Send auto-reply email (non-blocking)
    sendContactAutoReplyEmail(name, email, `consultation appointment on ${appointmentDate} at ${appointmentTime}`)
      .catch(e => console.error('Appointment email error:', e.message));

    res.status(201).json({
      success: true,
      message: 'Appointment booked! We will confirm within 24 hours.',
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { bookAppointment };
