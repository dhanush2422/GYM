import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const HUBS = [
  { title: 'health.transform', desc: 'Get coached to lose weight for good', img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=500&q=80', color: '#FF3A5C' },
  { title: 'The .fit Way', desc: 'Making health easy, one day at a time', img: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=500&q=80', color: '#F5A623' },
  { title: 'Workout Gear', desc: 'Everything you need for your workout', img: 'https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?w=500&q=80', color: '#00D4FF' },
  { title: 'sugar.fit', desc: 'Reverse Type 2 Diabetes & Prediabetes', img: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=500&q=80', color: '#00E676' },
];

export default function WellnessHub() {
  const [ref, inView] = useInView(0.1);
  return (
    <section className="py-20 px-4" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}>
          <p className="text-aqua font-display font-bold tracking-widest uppercase text-sm mb-3">Wellness Hub</p>
          <h2 className="section-heading">One Place For All<br /><span className="gradient-text">Your Well-Being</span></h2>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HUBS.map((h, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="relative rounded-2xl overflow-hidden group cursor-pointer card-hover h-56"
            >
              <img src={h.img} alt={h.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="flex items-end justify-between">
                  <div>
                    <h3 className="font-display font-black text-lg" style={{ color: h.color }}>{h.title}</h3>
                    <p className="text-gray-300 text-sm">{h.desc}</p>
                  </div>
                  <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ml-2"
                    style={{ background: `${h.color}22`, border: `1px solid ${h.color}` }}>
                    <ArrowRight size={14} style={{ color: h.color }} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
