const mongoose = require('mongoose');

const tourSchema = new mongoose.Schema({
  tourId:      { type: Number, unique: true, required: true },
  title:       { type: String, required: true },
  destination: { type: String, required: true },
  state:       { type: String, required: true },
  region: {
    type: String,
    enum: ['North India', 'South India', 'East India', 'West India', 'Northeast India', 'Central India'],
    required: true,
  },
  category: {
    type: String,
    enum: ['Adventure', 'Beach', 'Heritage', 'Hill Station', 'Wildlife', 'Spiritual', 'Luxury'],
    required: true,
  },
  days:    { type: Number },
  nights:  { type: Number },
  price: {
    budget:   { type: Number },
    midRange: { type: Number },
    luxury:   { type: Number },
  },
  rating:    { type: Number, default: 4.5, min: 1, max: 5 },
  reviews:   { type: Number, default: 0 },
  featured:  { type: Boolean, default: false },
  img:       { type: String },
  highlights:[{ type: String }],
  includes:  [{ type: String }],
  bestSeason:[{ type: String }],
  ai: {
    trend: { type: String, enum: ['rising', 'falling', 'stable'], default: 'stable' },
    msg:   { type: String, default: 'Good time to book' },
  },
  itinerary: [{
    day:   Number,
    title: String,
    desc:  String,
  }],
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Tour', tourSchema);
