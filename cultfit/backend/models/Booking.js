const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  classId: { type: mongoose.Schema.Types.ObjectId, ref: 'FitnessClass' },
  className: { type: String, required: true },
  classType: { type: String },
  center: { type: String },
  instructor: { type: String },
  date: { type: Date, required: true },
  timeSlot: { type: String },
  status: { type: String, enum: ['confirmed','cancelled','completed','pending'], default: 'confirmed' },
  bookedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Booking', bookingSchema);
