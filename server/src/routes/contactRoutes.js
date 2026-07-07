const express = require('express');
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const { protect, restrictTo } = require('../middleware/auth');
const { submitContact, getAllMessages, markAsRead } = require('../controllers/contactController');

const router = express.Router();

// Public: submit form
router.post('/', [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().normalizeEmail(),
  body('message').trim().isLength({ min: 10 }).withMessage('Message must be at least 10 characters'),
  body('serviceType').optional().isIn(['study_visa','work_visa','tourist_visa','tours','flight','other']),
  validate,
], submitContact);

// Admin/Staff: read messages
router.get('/', protect, restrictTo('admin', 'staff'), getAllMessages);
router.patch('/:id/read', protect, restrictTo('admin', 'staff'), markAsRead);

module.exports = router;
