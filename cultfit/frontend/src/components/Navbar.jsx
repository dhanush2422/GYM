import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, MapPin, User, Menu, X, ChevronDown, LogOut, Dumbbell } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const CITIES = ['Bangalore', 'Delhi', 'Mumbai', 'Hyderabad', 'Chennai', 'Pune', 'Gurgaon'];

export default function Navbar({ onLoginClick }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastY, setLastY] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cityOpen, setCityOpen] = useState(false);
  const [city, setCity] = useState('Bangalore');
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 20);
      setHidden(currentY > lastY && currentY > 80);
      setLastY(currentY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastY]);

  return (
    <motion.nav
      animate={{ y: hidden ? -80 : 0 }}
      transition={{ duration: 0.3 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-dark/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-pink rounded-lg flex items-center justify-center">
            <Dumbbell size={18} className="text-white" />
          </div>
          <span className="font-display font-black text-xl tracking-wide">
            health<span className="text-pink">.</span>fit
          </span>
        </Link>

        {/* Nav links (desktop) */}
        <div className="hidden md:flex items-center gap-8">
          {[['FITNESS', '/fitness'], ['SPORTS', '/sports'], ['STORE', '/store']].map(([label, href]) => (
            <Link key={label} to={href}
              className="font-display font-bold text-sm tracking-widest text-gray-300 hover:text-white transition-colors relative group">
              {label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-pink group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          {/* City selector */}
          <div className="relative hidden md:block">
            <button onClick={() => setCityOpen(!cityOpen)}
              className="flex items-center gap-1 text-sm text-gray-300 hover:text-white transition-colors">
              <MapPin size={14} className="text-pink" />
              <span className="font-semibold">{city}</span>
              <ChevronDown size={14} className={`transition-transform ${cityOpen ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {cityOpen && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                  className="absolute top-full mt-2 right-0 glass-card rounded-xl overflow-hidden w-40 z-50">
                  {CITIES.map(c => (
                    <button key={c} onClick={() => { setCity(c); setCityOpen(false); }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-pink/10 transition-colors ${c === city ? 'text-pink font-semibold' : 'text-gray-300'}`}>
                      {c}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Cart */}
          <button className="relative p-2 text-gray-300 hover:text-white transition-colors">
            <ShoppingCart size={20} />
          </button>

          {/* Auth */}
          {user ? (
            <div className="relative">
              <button onClick={() => setProfileOpen(!profileOpen)}
                className="w-9 h-9 rounded-full bg-gradient-to-br from-pink to-gold flex items-center justify-center font-bold text-sm text-white">
                {user.initials || user.name?.[0]?.toUpperCase()}
              </button>
              <AnimatePresence>
                {profileOpen && (
                  <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                    className="absolute top-full mt-2 right-0 glass-card rounded-xl overflow-hidden w-48 z-50">
                    <div className="px-4 py-3 border-b border-border">
                      <p className="font-semibold text-sm">{user.name}</p>
                      <p className="text-xs text-gray-400">{user.email}</p>
                    </div>
                    <Link to="/profile" onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2 px-4 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                      <User size={16} /> My Profile
                    </Link>
                    <Link to="/my-bookings" onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2 px-4 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                      <Dumbbell size={16} /> My Bookings
                    </Link>
                    <button onClick={() => { logout(); setProfileOpen(false); }}
                      className="flex items-center gap-2 w-full px-4 py-3 text-sm text-red-400 hover:text-red-300 hover:bg-white/5 transition-colors">
                      <LogOut size={16} /> Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <button onClick={onLoginClick} className="btn-primary text-sm px-5 py-2">
              Login
            </button>
          )}

          {/* Hamburger */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-1 text-gray-300">
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-dark/98 border-t border-border overflow-hidden">
            <div className="px-4 py-4 space-y-4">
              {[['FITNESS', '/fitness'], ['SPORTS', '/sports'], ['STORE', '/store']].map(([label, href]) => (
                <Link key={label} to={href} onClick={() => setMobileOpen(false)}
                  className="block font-display font-bold tracking-widest text-gray-300 hover:text-pink transition-colors">
                  {label}
                </Link>
              ))}
              {!user && (
                <button onClick={() => { onLoginClick(); setMobileOpen(false); }} className="btn-primary w-full text-center">
                  Login / Sign Up
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
