const express = require('express');
const router  = express.Router();
const { createBooking, getMyBookings, cancelBooking } = require('../controllers/bookingController');
const { protect } = require('../middleware/auth');

// All booking routes require JWT authentication
router.post('/',              protect, createBooking);
router.get('/my',             protect, getMyBookings);
router.put('/:ref/cancel',    protect, cancelBooking);

module.exports = router;
