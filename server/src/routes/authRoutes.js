const express = require('express');
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const { protect } = require('../middleware/auth');
const {
  register, verifyEmail, login, refreshToken,
  logout, forgotPassword, resetPassword, getMe,
} = require('../controllers/authController');

const router = express.Router();

// ── PUBLIC ──
router.post('/register', [
  body('firstName').trim().notEmpty().withMessage('First name is required'),
  body('lastName').trim().notEmpty().withMessage('Last name is required'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
  body('phone').optional().trim(),
  body('nationality').optional().trim(),
  body('country').optional().trim(),
  body('serviceInterest').optional().isIn(['study_visa','work_visa','tourist_visa','tours','flight','other']),
  validate,
], register);

router.get('/verify-email', verifyEmail);

router.post('/login', [
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty(),
  body('remember').optional().isBoolean(),
  validate,
], login);

router.post('/refresh', refreshToken);
router.post('/logout', logout);

router.post('/forgot-password', [
  body('email').isEmail().normalizeEmail(),
  validate,
], forgotPassword);

router.post('/reset-password', [
  body('token').notEmpty(),
  body('password').isLength({ min: 8 }),
  validate,
], resetPassword);

// ── PROTECTED ──
router.get('/me', protect, getMe);

module.exports = router;
