import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, MapPin, Edit3, Save, X, Calendar, Dumbbell } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import api from '../utils/api';
import toast from 'react-hot-toast';

const CITIES = ['Bangalore', 'Delhi', 'Mumbai', 'Hyderabad', 'Chennai', 'Pune', 'Gurgaon', 'Noida', 'Kolkata'];
const PLAN_COLORS = { elite: '#FF3A5C', pro: '#F5A623', play: '#00D4FF', select: '#00E676' };

export default function Profile() {
  const { user, updateUser, loading } = useAuth();
  const [editing, setEditing] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [form, setForm] = useState({ name: '', mobile: '', city: '' });

  useEffect(() => {
    if (user) setForm({ name: user.name, mobile: user.mobile || '', city: user.city });
  }, [user]);

  useEffect(() => {
    if (user) {
      api.get('/bookings').then(r => setBookings(r.data.bookings)).catch(() => {});
    }
  }, [user]);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="text-gray-400">Loading...</div></div>;
  if (!user) return <Navigate to="/" replace />;

  const saveProfile = async () => {
    try {
      const { data } = await api.put('/user/profile', form);
      updateUser(data.user);
      setEditing(false);
      toast.success('Profile updated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update');
    }
  };

  const cancelBooking = async (id) => {
    try {
      await api.put(`/bookings/${id}/cancel`);
      setBookings(b => b.map(bk => bk._id === id ? { ...bk, status: 'cancelled' } : bk));
      toast.success('Booking cancelled');
    } catch {
      toast.error('Failed to cancel');
    }
  };

  const planColor = user.activePlan ? PLAN_COLORS[user.activePlan] : null;

  return (
    <div className="min-h-screen pt-20 px-4 pb-12">
      <div className="max-w-4xl mx-auto">
        {/* Header card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-6 mb-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-pink/10 to-transparent" />
          <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-pink to-gold flex items-center justify-center text-3xl font-black">
              {user.initials || user.name?.[0]}
            </div>
            <div className="flex-1">
              <h1 className="font-display font-black text-3xl">{user.name}</h1>
              <p className="text-gray-400">{user.email}</p>
              {user.activePlan && (
                <span className="inline-block mt-2 px-3 py-1 rounded-full text-sm font-bold"
                  style={{ background: `${planColor}22`, color: planColor, border: `1px solid ${planColor}` }}>
                  healthpass {user.activePlan.toUpperCase()} ✓
                </span>
              )}
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Edit profile */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-bold text-xl flex items-center gap-2"><User size={20} className="text-pink" /> Profile</h2>
              {!editing
                ? <button onClick={() => setEditing(true)} className="flex items-center gap-1 text-sm text-pink hover:underline"><Edit3 size={14} /> Edit</button>
                : <div className="flex gap-2">
                    <button onClick={saveProfile} className="flex items-center gap-1 text-sm text-green hover:underline"><Save size={14} /> Save</button>
                    <button onClick={() => setEditing(false)} className="flex items-center gap-1 text-sm text-gray-400 hover:underline"><X size={14} /> Cancel</button>
                  </div>
              }
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-gray-500 uppercase tracking-wider font-semibold block mb-1">Full Name</label>
                {editing
                  ? <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} className="input-field" />
                  : <p className="text-white font-medium">{user.name}</p>
                }
              </div>
              <div>
                <label className="text-xs text-gray-500 uppercase tracking-wider font-semibold block mb-1">Email</label>
                <p className="text-white font-medium flex items-center gap-2"><Mail size={14} className="text-gray-500" /> {user.email}</p>
              </div>
              <div>
                <label className="text-xs text-gray-500 uppercase tracking-wider font-semibold block mb-1">Mobile</label>
                {editing
                  ? <input value={form.mobile} onChange={e => setForm(p => ({ ...p, mobile: e.target.value }))} className="input-field" placeholder="10-digit mobile" maxLength={10} />
                  : <p className="text-white font-medium flex items-center gap-2"><Phone size={14} className="text-gray-500" /> {user.mobile || '—'}</p>
                }
              </div>
              <div>
                <label className="text-xs text-gray-500 uppercase tracking-wider font-semibold block mb-1">City</label>
                {editing
                  ? <select value={form.city} onChange={e => setForm(p => ({ ...p, city: e.target.value }))} className="input-field">
                      {CITIES.map(c => <option key={c}>{c}</option>)}
                    </select>
                  : <p className="text-white font-medium flex items-center gap-2"><MapPin size={14} className="text-gray-500" /> {user.city}</p>
                }
              </div>
            </div>
          </motion.div>

          {/* My Plan */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
            className="glass-card rounded-2xl p-6">
            <h2 className="font-display font-bold text-xl flex items-center gap-2 mb-6">
              <Dumbbell size={20} className="text-gold" /> Active Plan
            </h2>
            {user.activePlan ? (
              <div className="text-center py-4">
                <div className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl font-black"
                  style={{ background: `${planColor}22`, border: `2px solid ${planColor}` }}>
                  💪
                </div>
                <h3 className="font-display font-black text-2xl mb-1" style={{ color: planColor }}>
                  healthpass {user.activePlan.toUpperCase()}
                </h3>
                {user.planExpiry && (
                  <p className="text-gray-400 text-sm">Expires: {new Date(user.planExpiry).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                )}
                <a href="#plans" className="inline-block mt-4 text-sm text-pink hover:underline">Upgrade plan →</a>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-400 mb-4">No active plan</p>
                <a href="/#plans" className="btn-primary text-sm px-6 py-2">Explore Plans</a>
              </div>
            )}
          </motion.div>
        </div>

        {/* Bookings */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="glass-card rounded-2xl p-6 mt-6">
          <h2 className="font-display font-bold text-xl flex items-center gap-2 mb-6">
            <Calendar size={20} className="text-aqua" /> My Bookings
          </h2>
          {bookings.length === 0 ? (
            <p className="text-gray-400 text-center py-8">No bookings yet. Book your first session!</p>
          ) : (
            <div className="space-y-3">
              {bookings.map(b => (
                <div key={b._id} className="flex items-center justify-between p-4 bg-dark rounded-xl border border-border">
                  <div>
                    <p className="font-semibold">{b.sessionName}</p>
                    <p className="text-sm text-gray-400">{b.center} · {new Date(b.date).toLocaleDateString()} · {b.timeSlot}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                      b.status === 'upcoming' ? 'bg-green/20 text-green' :
                      b.status === 'completed' ? 'bg-gray-500/20 text-gray-400' : 'bg-red-500/20 text-red-400'
                    }`}>{b.status}</span>
                    {b.status === 'upcoming' && (
                      <button onClick={() => cancelBooking(b._id)} className="text-xs text-red-400 hover:underline">Cancel</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
