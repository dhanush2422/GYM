const express = require('express');

const router = express.Router();

const PLANS = [
  {
    id: 'elite',
    displayName: 'healthpass ELITE',
    tagline: 'The ultimate fitness experience',
    color: '#FF3A5C',
    popular: true,
    price: { monthly: 2499, quarterly: 6499, annual: 19999 },
    features: [
      'Unlimited group classes',
      'All ELITE & PRO gyms',
      'At-home live workouts',
      'Priority booking',
      'Guest passes (2/month)',
      'Nutrition consultation'
    ]
  },
  {
    id: 'pro',
    displayName: 'healthpass PRO',
    tagline: 'Gym-first fitness pass',
    color: '#F5A623',
    popular: false,
    price: { monthly: 1799, quarterly: 4699, annual: 14999 },
    features: [
      'All PRO gyms unlimited',
      '2 ELITE sessions/month',
      'At-home live workouts',
      'Standard booking',
      'Locker access'
    ]
  },
  {
    id: 'play',
    displayName: 'healthpass PLAY',
    tagline: 'Sports & outdoor fitness',
    color: '#00D4FF',
    popular: false,
    price: { monthly: 1299, quarterly: 3299, annual: 10999 },
    features: [
      'Badminton courts',
      'Swimming pool access',
      'Tennis & squash',
      'Guaranteed partner',
      'Guided sessions',
      'Equipment provided'
    ]
  },
  {
    id: 'select',
    displayName: 'healthpass SELECT',
    tagline: 'Your home center, your rules',
    color: '#00E676',
    popular: false,
    price: { monthly: 999, quarterly: 2499, annual: 7999 },
    features: [
      'One chosen center unlimited',
      'Limited other city sessions',
      'At-home live workouts',
      'Basic amenities'
    ]
  }
];

// @GET /api/plans
router.get('/', (req, res) => {
  res.json({ success: true, plans: PLANS });
});

// @GET /api/plans/:id
router.get('/:id', (req, res) => {
  const plan = PLANS.find(p => p.id === req.params.id);
  if (!plan) return res.status(404).json({ success: false, message: 'Plan not found' });
  res.json({ success: true, plan });
});

module.exports = router;
