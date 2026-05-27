const mongoose = require('mongoose');

const planSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  type: { type: String, enum: ['elite','pro','play','select'], required: true },
  price: { type: Number, required: true },
  duration: { type: Number, default: 30 }, // days
  description: { type: String },
  features: [{ type: String }],
  color: { type: String, default: '#FF3A5C' },
  isPopular: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true }
});

module.exports = mongoose.model('Plan', planSchema);
