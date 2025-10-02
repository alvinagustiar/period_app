'use client';

import { motion } from 'framer-motion';
import { Brush, Globe, MonitorSmartphone } from 'lucide-react';

const services = [
  {
    title: 'UI/UX Design',
    icon: Brush,
    desc: 'Desain antarmuka modern, fokus pada usability dan conversion.',
  },
  {
    title: 'Web Design',
    icon: Globe,
    desc: 'Website cepat, responsif, SEO-friendly dengan performa optimal.',
  },
  {
    title: 'Landing Page',
    icon: MonitorSmartphone,
    desc: 'Landing page yang persuasif untuk meningkatkan konversi.',
  },
];

const Services = () => {
  return (
    <section id="services" className="section bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white">Layanan Saya</h2>
          <p className="text-slate-400 mt-2">Solusi yang saya tawarkan untuk membantu bisnismu berkembang</p>
        </div>

        {/* Cards - behave like slider on small screens */}
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 -mx-4 px-4 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:mx-0 sm:px-0">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="min-w-[80%] sm:min-w-0 snap-center card p-6 group hover:border-orange-400/40"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white">
                  <s.icon size={22} />
                </div>
                <span className="text-xs text-orange-400 font-semibold">0{i + 1}</span>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{s.title}</h3>
              <p className="text-slate-400 text-sm">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
