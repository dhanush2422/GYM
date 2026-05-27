import { motion } from 'framer-motion';
import { ChevronDown, Play } from 'lucide-react';

export default function Hero({ onLoginClick }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* BG Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80"
          alt="gym"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/60 via-dark/40 to-dark" />
      </div>

      {/* Orbs */}
      <div className="orb w-96 h-96 bg-pink top-20 -left-32 animate-float" />
      <div className="orb w-80 h-80 bg-gold top-40 right-0 animate-float-delayed" />
      <div className="orb w-64 h-64 bg-aqua bottom-40 left-1/4 animate-float-slow" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4"
        >
          <span className="inline-block bg-pink/20 border border-pink/30 text-pink font-display font-bold text-sm px-4 py-1 rounded-full tracking-widest uppercase">
            #BeBetterEveryDay
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display font-black text-5xl md:text-7xl lg:text-8xl uppercase leading-none mb-6"
        >
          A Fitness
          <span className="gradient-text block">Movement</span>
          Worth The Sweat
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto"
        >
          Join group workouts, gyms, and sports with one pass. 500+ centers across India.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a href="#plans" className="btn-primary text-lg px-10 py-4">
            EXPLORE HEALTHPASS
          </a>
          <button onClick={onLoginClick}
            className="flex items-center justify-center gap-2 btn-outline text-lg px-10 py-4">
            <Play size={18} fill="currentColor" /> Book Free Trial
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex justify-center gap-12 mt-16"
        >
          {[['500+', 'Centers'], ['50L+', 'Members'], ['200+', 'Cities']].map(([num, label]) => (
            <div key={label} className="text-center">
              <div className="font-display font-black text-3xl gradient-text">{num}</div>
              <div className="text-gray-400 text-sm font-semibold tracking-wide">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a href="#plans"
        animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-400 hover:text-white transition-colors">
        <ChevronDown size={32} />
      </motion.a>
    </section>
  );
}
