import Hero from '../components/Hero';
import HealthpassPlans from '../components/HealthpassPlans';
import TrainerMosaic from '../components/TrainerMosaic';
import WellnessHub from '../components/WellnessHub';

export default function Home({ onLoginClick }) {
  return (
    <main>
      <Hero onLoginClick={onLoginClick} />
      <HealthpassPlans onLoginClick={onLoginClick} />
      <TrainerMosaic />
      <WellnessHub />

      {/* App Download */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="orb w-80 h-80 bg-aqua left-0 top-0 opacity-10" />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <p className="text-aqua font-display font-bold tracking-widest uppercase text-sm mb-3">Download App</p>
          <h2 className="section-heading mb-4">Download The Most<br /><span className="gradient-text">Loved Fitness App</span></h2>
          <p className="text-gray-400 mb-8">Start your fitness journey with us. Join the movement!</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#" className="glass-card rounded-xl px-6 py-3 flex items-center gap-3 hover:border-white/30 transition-colors card-hover">
              <div className="text-left">
                <div className="text-xs text-gray-400">Download on the</div>
                <div className="font-bold text-sm">App Store</div>
              </div>
            </a>
            <a href="#" className="glass-card rounded-xl px-6 py-3 flex items-center gap-3 hover:border-white/30 transition-colors card-hover">
              <div className="text-left">
                <div className="text-xs text-gray-400">Get it on</div>
                <div className="font-bold text-sm">Google Play</div>
              </div>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
