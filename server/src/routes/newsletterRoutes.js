const express = require('express');
const router = express.Router();
const { subscribe, unsubscribe, getSubscribers, sendBroadcast } = require('../controllers/newsletterController');
const { protect, restrictTo } = require('../middleware/auth');

// PUBLIC
router.post('/subscribe',   subscribe);
router.get('/unsubscribe',  unsubscribe);

// ADMIN only
router.get('/subscribers',  protect, restrictTo('admin', 'staff'), getSubscribers);
router.post('/broadcast',   protect, restrictTo('admin'), sendBroadcast);

module.exports = router;
