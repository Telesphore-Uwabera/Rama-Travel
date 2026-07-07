const express = require('express');
const router = express.Router();
const { bookAppointment } = require('../controllers/appointmentController');

// POST /api/appointments — public endpoint
router.post('/', bookAppointment);

module.exports = router;
