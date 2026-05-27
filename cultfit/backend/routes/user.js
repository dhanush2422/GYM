const express = require('express');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

const router = express.Router();

const formatUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  city: user.city,
  mobile: user.phone,
  activePlan: user.activePlan,
  planExpiry: user.planExpiry,
  initials: user.name?.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase(),
});

// @GET /api/user/profile
router.get('/profile', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    res.json({ success: true, user: formatUser(user) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @PUT /api/user/profile
router.put('/profile', protect, async (req, res) => {
  try {
    const { name, mobile, city } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, phone: mobile, city },
      { new: true, runValidators: true }
    );
    res.json({ success: true, message: 'Profile updated!', user: formatUser(user) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @PUT /api/user/change-password
router.put('/change-password', protect, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id).select('+password');
    if (!(await user.comparePassword(currentPassword))) {
      return res.status(400).json({ success: false, message: 'Current password is incorrect' });
    }
    user.password = newPassword;
    await user.save();
    res.json({ success: true, message: 'Password changed successfully!' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @POST /api/user/subscribe
router.post('/subscribe', protect, async (req, res) => {
  try {
    const { plan } = req.body;
    const validPlans = ['elite', 'pro', 'play', 'select'];
    if (!validPlans.includes(plan)) {
      return res.status(400).json({ success: false, message: 'Invalid plan' });
    }
    const expiry = new Date();
    expiry.setMonth(expiry.getMonth() + 1);
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { activePlan: plan, planExpiry: expiry },
      { new: true }
    );
    res.json({
      success: true,
      message: `Subscribed to healthpass ${plan.toUpperCase()}!`,
      user: formatUser(user),
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
