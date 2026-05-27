import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const FALLBACK_PLANS = [
  { id: 'elite', displayName: 'healthpass ELITE', tagline: 'The ultimate fitness experience', color: '#FF3A5C', popular: true,
    price: { monthly: 2499, quarterly: 6499, annual: 19999 },
    features: ['Unlimited group classes', 'All ELITE & PRO gyms', 'At-home live workouts', 'Priority booking', 'Guest passes (2/month)', 'Nutrition consultation'] },
  { id: 'pro', displayName: 'healthpass PRO', tagline: 'Gym-first fitness pass', color: '#F5A623', popular: false,
    price: { monthly: 1799, quarterly: 4699, annual: 14999 },
    features: ['All PRO gyms unlimited', '2 ELITE sessions/month', 'At-home live workouts', 'Standard booking', 'Locker access'] },
  { id: 'play', displayName: 'healthpass PLAY', tagline: 'Sports & outdoor fitness', color: '#00D4FF', popular: false,
    price: { monthly: 1299, quarterly: 3299, annual: 10999 },
    features: ['Badminton courts', 'Swimming pool access', 'Tennis & squash', 'Guaranteed partner', 'Guided sessions'] },
  { id: 'select', displayName: 'healthpass SELECT', tagline: 'Your home center', color: '#00E676', popular: false,
    price: { monthly: 999, quarterly: 2499, annual: 7999 },
    features: ['One chosen center unlimited', 'Limited other sessions', 'At-home live workouts', 'Basic amenities'] },
];

export default function HealthpassPlans({ onLoginClick }) {
  const { user, updateUser } = useAuth();
  const [plans, setPlans] = useState(FALLBACK_PLANS);
  const [billing, setBilling] = useState('monthly');
  const [loading, setLoading] = useState(null);
  const [ref, inView] = useInView(0.1);

  useEffect(() => {
    api.get('/plans').then(r => setPlans(r.data.plans)).catch(() => {});
  }, []);

  const subscribe = async (planId) => {
    if (!user) return onLoginClick();
    setLoading(planId);
    try {
      const { data } = await api.post('/user/subscribe', { plan: planId });
      updateUser(data.user);
      toast.success(`Subscribed to ${planId.toUpperCase()}! 🎉`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to subscribe');
    } finally {
      setLoading(null);
    }
  };

  return (
    <section id="plans" className="relative py-24 px-4 overflow-hidden">
      <div className="orb w-96 h-96 bg-pink -left-48 top-0 opacity-10" />
      <div className="orb w-96 h-96 bg-gold -right-48 bottom-0 opacity-10" />

      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        <motion.div className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}>
          <p className="text-pink font-display font-bold tracking-widest uppercase text-sm mb-3">Choose Your Pass</p>
          <h2 className="section-heading mb-4">One Membership,<br />All Your Fitness Needs</h2>

          <div className="inline-flex items-center bg-card rounded-full p-1 mt-6 gap-1">
            {['monthly', 'quarterly', 'annual'].map(b => (
              <button key={b} onClick={() => setBilling(b)}
                className={`px-5 py-2 rounded-full text-sm font-bold capitalize transition-all duration-300 ${
                  billing === b ? 'bg-pink text-white shadow-lg' : 'text-gray-400 hover:text-white'
                }`}>
                {b}
                {b === 'annual' && <span className="ml-1 text-xs text-green">-30%</span>}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, i) => (
            <motion.div key={plan.id}
              initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className={`relative glass-card rounded-2xl overflow-hidden card-hover ${
                plan.popular ? 'ring-2 ring-pink' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute top-3 right-3 flex items-center gap-1 bg-pink text-white text-xs font-bold px-2 py-1 rounded-full">
                  <Star size={10} fill="currentColor" /> POPULAR
                </div>
              )}
              <div className="h-1" style={{ background: plan.color }} />
              <div className="p-6">
                <h3 className="font-display font-black text-xl mb-1" style={{ color: plan.color }}>
                  {plan.displayName}
                </h3>
                <p className="text-gray-400 text-sm mb-4">{plan.tagline}</p>
                <div className="mb-6">
                  <span className="font-display font-black text-3xl text-white">
                    ₹{plan.price[billing]?.toLocaleString()}
                  </span>
                  <span className="text-gray-400 text-sm">/{billing === 'monthly' ? 'mo' : billing === 'quarterly' ? 'qtr' : 'yr'}</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-300">
                      <Check size={14} className="mt-0.5 flex-shrink-0" style={{ color: plan.color }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => subscribe(plan.id)}
                  disabled={loading === plan.id || user?.activePlan === plan.id}
                  className="w-full py-3 rounded-xl font-bold text-sm transition-all duration-300 disabled:opacity-60"
                  style={user?.activePlan === plan.id
                    ? { background: `${plan.color}22`, color: plan.color, border: `1px solid ${plan.color}` }
                    : { background: plan.color, color: '#fff' }
                  }
                >
                  {loading === plan.id ? 'Processing...' : user?.activePlan === plan.id ? '✓ ACTIVE' : 'TRY FOR FREE'}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
