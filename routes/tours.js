const express = require('express');
const router  = express.Router();
const { getTours, getTourById, aiOptimizer } = require('../controllers/tourController');
const { protect } = require('../middleware/auth');

// Public routes
router.get('/', getTours);

// Protected routes (require JWT)
// NOTE: /ai-optimizer must be before /:id to avoid route conflict
router.post('/ai-optimizer', protect, aiOptimizer);

// Public route
router.get('/:id', getTourById);

module.exports = router;
