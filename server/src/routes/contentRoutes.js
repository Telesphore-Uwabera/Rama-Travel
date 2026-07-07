const express = require('express');
const router = express.Router();
const { protect, restrictTo } = require('../middleware/auth');
const {
  getTours, getTour, createTour, updateTour, deleteTour,
  getOpportunities, createOpportunity, updateOpportunity, deleteOpportunity,
} = require('../controllers/contentController');
const { getReviews, submitReview, getAllReviews, updateReview, deleteReview } = require('../controllers/reviewController');

/* ── TOURS ── */
router.get('/tours',          getTours);           // public
router.get('/tours/:id',      getTour);            // public
router.post('/tours',         protect, restrictTo('admin', 'staff'), createTour);
router.patch('/tours/:id',    protect, restrictTo('admin', 'staff'), updateTour);
router.delete('/tours/:id',   protect, restrictTo('admin', 'staff'), deleteTour);

/* ── OPPORTUNITIES ── */
router.get('/opportunities',         getOpportunities);  // public
router.post('/opportunities',        protect, restrictTo('admin', 'staff'), createOpportunity);
router.patch('/opportunities/:id',   protect, restrictTo('admin', 'staff'), updateOpportunity);
router.delete('/opportunities/:id',  protect, restrictTo('admin', 'staff'), deleteOpportunity);

/* ── REVIEWS ── */
router.get('/reviews',        getReviews);         // public — approved only
router.post('/reviews',       submitReview);       // public — pending approval
router.get('/reviews/all',    protect, restrictTo('admin', 'staff'), getAllReviews);
router.patch('/reviews/:id',  protect, restrictTo('admin', 'staff'), updateReview);
router.delete('/reviews/:id', protect, restrictTo('admin', 'staff'), deleteReview);

module.exports = router;
