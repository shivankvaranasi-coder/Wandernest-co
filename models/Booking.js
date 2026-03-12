const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  ref:         { type: String, unique: true },
  user:        { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  tourId:      { type: Number, required: true },
  tourTitle:   { type: String },
  tourImg:     { type: String },
  destination: { type: String },
  days:        { type: Number },
  travelDate:  { type: Date, required: true },
  adults:      { type: Number, default: 1, min: 1 },
  children:    { type: Number, default: 0, min: 0 },
  budgetType:  { type: String, enum: ['budget', 'midRange', 'luxury'], default: 'midRange' },
  totalAmount: { type: Number, required: true },
  status:      { type: String, enum: ['pending', 'confirmed', 'cancelled', 'completed'], default: 'confirmed' },
  notes:       { type: String, default: '' },
  createdAt:   { type: Date, default: Date.now },
});

// Auto-generate a unique booking reference before saving
bookingSchema.pre('save', function (next) {
  if (!this.ref) {
    this.ref = 'WN' + Date.now().toString(36).toUpperCase();
  }
  next();
});

module.exports = mongoose.model('Booking', bookingSchema);
