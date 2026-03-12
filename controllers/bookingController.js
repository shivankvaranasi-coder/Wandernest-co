const Booking = require('../models/Booking');
const Tour    = require('../models/Tour');

// ─────────────────────────────────────────────────────────
// @desc    Create a new booking
// @route   POST /api/bookings
// @access  Protected (JWT)
// ─────────────────────────────────────────────────────────
exports.createBooking = async (req, res) => {
  try {
    const { tourId, travelDate, adults, children, budgetType, notes } = req.body;

    if (!tourId || !travelDate) {
      return res.status(400).json({ success: false, message: 'Tour ID and travel date are required' });
    }

    // Find the tour
    const tour = await Tour.findOne({ tourId: parseInt(tourId) });
    if (!tour) {
      return res.status(404).json({ success: false, message: 'Tour not found' });
    }

    // Calculate total price
    const pricePerAdult = tour.price[budgetType] || tour.price.midRange;
    const pricePerChild = Math.round(pricePerAdult * 0.5); // children at half price
    const totalAmount   = (pricePerAdult * (parseInt(adults) || 1)) + (pricePerChild * (parseInt(children) || 0));

    // Create booking in MongoDB
    const booking = await Booking.create({
      user:        req.user.id,
      tourId:      tour.tourId,
      tourTitle:   tour.title,
      tourImg:     tour.img,
      destination: tour.destination,
      days:        tour.days,
      travelDate,
      adults:      parseInt(adults) || 1,
      children:    parseInt(children) || 0,
      budgetType:  budgetType || 'midRange',
      totalAmount,
      notes:       notes || '',
    });

    res.status(201).json({ success: true, booking });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ─────────────────────────────────────────────────────────
// @desc    Get all bookings for logged-in user
// @route   GET /api/bookings/my
// @access  Protected (JWT)
// ─────────────────────────────────────────────────────────
exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json({ success: true, count: bookings.length, bookings });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ─────────────────────────────────────────────────────────
// @desc    Cancel a booking by ref
// @route   PUT /api/bookings/:ref/cancel
// @access  Protected (JWT)
// ─────────────────────────────────────────────────────────
exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findOne({ ref: req.params.ref });

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    // Only the booking owner can cancel
    if (booking.user.toString() !== req.user.id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to cancel this booking' });
    }

    if (booking.status === 'cancelled') {
      return res.status(400).json({ success: false, message: 'Booking is already cancelled' });
    }

    booking.status = 'cancelled';
    await booking.save();

    res.json({ success: true, booking });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
