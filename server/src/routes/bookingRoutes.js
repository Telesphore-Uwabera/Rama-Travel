const express = require('express');
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const { protect, restrictTo } = require('../middleware/auth');
const {
  createTourBooking, getMyTourBookings, getAllTourBookings, updateTourBookingStatus,
  createFlightBooking, getMyFlightBookings, getAllFlightBookings, updateFlightBookingStatus,
} = require('../controllers/bookingController');

const router = express.Router();
router.use(protect);

/* ── TOURS ── */
router.post('/tours', [
  body('tourName').trim().notEmpty(),
  body('travelDate').isDate(),
  body('numTravelers').optional().isInt({ min: 1 }),
  validate,
], createTourBooking);

router.get('/tours/my', getMyTourBookings);
router.get('/tours', restrictTo('admin', 'staff'), getAllTourBookings);
router.patch('/tours/:id/status', restrictTo('admin', 'staff'), [
  body('status').isIn(['pending','confirmed','cancelled','completed']),
  validate,
], updateTourBookingStatus);

/* ── FLIGHTS ── */
router.post('/flights', [
  body('origin').trim().notEmpty(),
  body('destination').trim().notEmpty(),
  body('departureDate').isDate(),
  body('returnDate').optional().isDate(),
  body('passengers').optional().isInt({ min: 1 }),
  body('cabinClass').optional().isIn(['economy','business','first']),
  validate,
], createFlightBooking);

router.get('/flights/my', getMyFlightBookings);
router.get('/flights', restrictTo('admin', 'staff'), getAllFlightBookings);
router.patch('/flights/:id/status', restrictTo('admin', 'staff'), [
  body('status').isIn(['pending','confirmed','cancelled','completed']),
  validate,
], updateFlightBookingStatus);

module.exports = router;
