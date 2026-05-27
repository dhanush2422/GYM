import { Link } from 'react-router-dom';
import { Dumbbell } from 'lucide-react';

const LINKS = {
  Company: [['About', '#'], ['Careers', '#'], ['Blog', '#'], ['Contact', '#']],
  Business: [['Franchise', '#'], ['Corporate', '#'], ['Partner', '#'], ['B2B', '#']],
  Legal: [['Privacy Policy', '#'], ['Terms & Conditions', '#'], ['Security', '#']],
  Explore: [['Gyms Near Me', '#'], ['Group Classes', '#'], ['Sports', '#'], ['Store', '#']],
};

export default function Footer() {
  return (
    <footer className="bg-black/40 border-t border-border pt-16 pb-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-pink rounded-lg flex items-center justify-center">
                <Dumbbell size={18} className="text-white" />
              </div>
              <span className="font-display font-black text-2xl">health<span className="text-pink">.</span>fit</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              We make group workouts fun, food healthy, mental fitness easy, and medical care hassle-free.
            </p>
            <p className="text-pink font-display font-bold tracking-widest text-sm">#BeBetterEveryDay</p>
          </div>

          {/* Links */}
          {Object.entries(LINKS).map(([cat, links]) => (
            <div key={cat}>
              <h4 className="font-display font-bold text-sm tracking-widest uppercase text-white mb-4">{cat}</h4>
              <ul className="space-y-2">
                {links.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="text-gray-400 text-sm hover:text-white transition-colors">{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">© 2024 HealthFit Healthcare Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-4">
            {['YouTube', 'Instagram', 'Twitter', 'LinkedIn', 'Facebook'].map(s => (
              <a key={s} href="#" className="text-gray-500 hover:text-pink transition-colors text-xs font-semibold">{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
