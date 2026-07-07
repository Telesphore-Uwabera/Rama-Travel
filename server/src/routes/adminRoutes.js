const express = require('express');
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const { protect, restrictTo } = require('../middleware/auth');
const { getDashboardStats, getUsers, updateUser, sendNotification } = require('../controllers/adminController');

const router = express.Router();

// All admin routes require login + admin role
router.use(protect, restrictTo('admin'));

router.get('/dashboard', getDashboardStats);
router.get('/users', getUsers);

router.patch('/users/:id', [
  body('role').optional().isIn(['client','staff','admin']),
  body('status').optional().isIn(['pending','active','suspended']),
  validate,
], updateUser);

router.post('/notifications', [
  body('userId').isUUID(),
  body('title').trim().notEmpty(),
  body('body').trim().notEmpty(),
  validate,
], sendNotification);

module.exports = router;
