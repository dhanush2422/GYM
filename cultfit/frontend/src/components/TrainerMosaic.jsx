import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';

const TILES = [
  { img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80', label: 'HIIT' },
  { img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&q=80', label: 'Yoga' },
  { img: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=400&q=80', label: 'Strength' },
  { img: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&q=80', label: 'Boxing' },
  { img: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=400&q=80', label: 'Gym' },
  { img: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&q=80', label: 'Cycling' },
  { img: 'https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?w=400&q=80', label: 'Stretch' },
  { img: 'https://images.unsplash.com/photo-1607962837359-5e7e89f86776?w=400&q=80', label: 'Dance' },
];

export default function TrainerMosaic() {
  const [ref, inView] = useInView(0.1);
  return (
    <section className="py-20 px-4 overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}>
          <p className="text-gold font-display font-bold tracking-widest uppercase text-sm mb-3">Group Classes</p>
          <h2 className="section-heading">Fun, Trainer-Led<br /><span className="gradient-text">Group Classes</span></h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {TILES.map((tile, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.07, type: 'spring', stiffness: 200 }}
              className="relative aspect-square rounded-2xl overflow-hidden group cursor-pointer"
            >
              <img src={tile.img} alt={tile.label} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="font-display font-black text-lg tracking-wider text-white">{tile.label}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
