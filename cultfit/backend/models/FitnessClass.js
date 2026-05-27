const mongoose = require('mongoose');

const fitnessClassSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, enum: ['hiit','yoga','dance','strength','boxing','cycling','zumba','pilates'], required: true },
  instructor: { type: String, required: true },
  center: { type: String, required: true },
  city: { type: String, required: true },
  date: { type: Date, required: true },
  timeSlot: { type: String, required: true },
  duration: { type: Number, default: 60 }, // minutes
  capacity: { type: Number, default: 20 },
  enrolled: { type: Number, default: 0 },
  difficulty: { type: String, enum: ['beginner','intermediate','advanced'], default: 'intermediate' },
  image: { type: String },
  isActive: { type: Boolean, default: true }
});

module.exports = mongoose.model('FitnessClass', fitnessClassSchema);
