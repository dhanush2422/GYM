const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  phone: { type: String, unique: true, sparse: true },
  password: { type: String, required: true, minlength: 6 },
  city: { type: String, default: 'Bangalore' },
  avatar: { type: String, default: '' },
  gender: { type: String, enum: ['male','female','other',''] , default: '' },
  dob: { type: Date },
  activePlan: { type: String, enum: ['elite', 'pro', 'play', 'select', null], default: null },
  planExpiry: { type: Date, default: null },
  totalWorkouts: { type: Number, default: 0 },
  streak: { type: Number, default: 0 },
  role: { type: String, enum: ['user','admin'], default: 'user' },
  isVerified: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.toJSON = function() {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

module.exports = mongoose.model('User', userSchema);
