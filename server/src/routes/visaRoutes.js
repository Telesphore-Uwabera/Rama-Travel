const express = require('express');
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const { protect, restrictTo } = require('../middleware/auth');
const {
  createApplication, getMyApplications, getApplication,
  getAllApplications, updateApplicationStatus,
} = require('../controllers/visaController');

const router = express.Router();

// All routes require login
router.use(protect);

// Client routes
router.post('/', [
  body('serviceType').isIn(['study_visa','work_visa','tourist_visa','other']),
  body('destination').trim().notEmpty(),
  body('travelDate').optional().isDate(),
  validate,
], createApplication);

router.get('/my', getMyApplications);
router.get('/my/:id', getApplication);

// Staff / Admin routes
router.get('/', restrictTo('admin', 'staff'), getAllApplications);
router.patch('/:id/status', restrictTo('admin', 'staff'), [
  body('status').isIn(['submitted','in_review','approved','rejected','cancelled']),
  validate,
], updateApplicationStatus);

module.exports = router;
