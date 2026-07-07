const pool = require('../db/pool');
const { sendBookingConfirmationEmail } = require('../services/email');

/* ════════════════ TOUR BOOKINGS ════════════════ */

async function createTourBooking(req, res, next) {
  try {
    const { tourName, tourCategory, travelDate, numTravelers, specialRequests, totalPrice } = req.body;

    const { rows } = await pool.query(`
      INSERT INTO tour_bookings
        (user_id, tour_name, tour_category, travel_date, num_travelers, special_requests, total_price)
      VALUES ($1,$2,$3,$4,$5,$6,$7)
      RETURNING *
    `, [req.user.id, tourName, tourCategory || null, travelDate, numTravelers || 1,
        specialRequests || null, totalPrice || null]);

    // Send confirmation email
    const { rows: userRows } = await pool.query('SELECT first_name, email FROM users WHERE id = $1', [req.user.id]);
    if (userRows.length > 0) {
      sendBookingConfirmationEmail(
        userRows[0],
        'tour',
        { Tour: tourName, Date: travelDate, Travelers: numTravelers }
      ).catch(e => console.error('Tour confirmation email error:', e.message));
    }

    res.status(201).json({ success: true, message: 'Tour booking submitted.', data: rows[0] });
  } catch (err) {
    next(err);
  }
}

async function getMyTourBookings(req, res, next) {
  try {
    const { rows } = await pool.query(
      'SELECT * FROM tour_bookings WHERE user_id = $1 ORDER BY created_at DESC',
      [req.user.id]
    );
    res.json({ success: true, data: rows });
  } catch (err) {
    next(err);
  }
}

/* ═ ADMIN ═ */
async function getAllTourBookings(req, res, next) {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;
    const params = [limit, offset];
    const where  = status ? `WHERE tb.status = $3` : '';
    if (status) params.push(status);

    const { rows } = await pool.query(`
      SELECT tb.*, u.first_name, u.last_name, u.email, u.phone
      FROM tour_bookings tb
      JOIN users u ON u.id = tb.user_id
      ${where}
      ORDER BY tb.created_at DESC
      LIMIT $1 OFFSET $2
    `, params);

    res.json({ success: true, data: rows });
  } catch (err) {
    next(err);
  }
}

async function updateTourBookingStatus(req, res, next) {
  try {
    const { status } = req.body;
    const { rows } = await pool.query(
      'UPDATE tour_bookings SET status = $1 WHERE id = $2 RETURNING *',
      [status, req.params.id]
    );
    if (!rows.length) return res.status(404).json({ success: false, message: 'Booking not found.' });
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
}

/* ════════════════ FLIGHT BOOKINGS ════════════════ */

async function createFlightBooking(req, res, next) {
  try {
    const { origin, destination, departureDate, returnDate,
            passengers, cabinClass, specialRequests, totalPrice } = req.body;

    const { rows } = await pool.query(`
      INSERT INTO flight_bookings
        (user_id, origin, destination, departure_date, return_date,
         passengers, cabin_class, special_requests, total_price)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
      RETURNING *
    `, [req.user.id, origin, destination, departureDate, returnDate || null,
        passengers || 1, cabinClass || 'economy', specialRequests || null, totalPrice || null]);

    // Send confirmation email
    const { rows: userRows } = await pool.query('SELECT first_name, email FROM users WHERE id = $1', [req.user.id]);
    if (userRows.length > 0) {
      sendBookingConfirmationEmail(
        userRows[0],
        'flight',
        { From: origin, To: destination, Departure: departureDate, Return: returnDate || 'One-way', Passengers: passengers, Class: cabinClass || 'Economy' }
      ).catch(e => console.error('Flight confirmation email error:', e.message));
    }

    res.status(201).json({ success: true, message: 'Flight booking submitted.', data: rows[0] });
  } catch (err) {
    next(err);
  }
}

async function getMyFlightBookings(req, res, next) {
  try {
    const { rows } = await pool.query(
      'SELECT * FROM flight_bookings WHERE user_id = $1 ORDER BY created_at DESC',
      [req.user.id]
    );
    res.json({ success: true, data: rows });
  } catch (err) {
    next(err);
  }
}

/* ═ ADMIN ═ */
async function getAllFlightBookings(req, res, next) {
  try {
    const { rows } = await pool.query(`
      SELECT fb.*, u.first_name, u.last_name, u.email, u.phone
      FROM flight_bookings fb
      JOIN users u ON u.id = fb.user_id
      ORDER BY fb.created_at DESC
    `);
    res.json({ success: true, data: rows });
  } catch (err) {
    next(err);
  }
}

async function updateFlightBookingStatus(req, res, next) {
  try {
    const { status } = req.body;
    const { rows } = await pool.query(
      'UPDATE flight_bookings SET status = $1 WHERE id = $2 RETURNING *',
      [status, req.params.id]
    );
    if (!rows.length) return res.status(404).json({ success: false, message: 'Booking not found.' });
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createTourBooking, getMyTourBookings, getAllTourBookings, updateTourBookingStatus,
  createFlightBooking, getMyFlightBookings, getAllFlightBookings, updateFlightBookingStatus,
};
