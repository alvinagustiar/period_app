'use client';

import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Jayesh Patil',
    role: 'Product Manager',
    text: 'Alvin bekerja cepat, komunikatif, dan hasilnya melebihi ekspektasi. UX-nya rapi dan mudah digunakan.',
    rating: 5,
  },
  {
    name: 'Rizky Saputra',
    role: 'Founder',
    text: 'Landing page kami langsung naik konversinya setelah redesign. Sangat direkomendasikan!',
    rating: 5,
  },
  {
    name: 'Ayu Lestari',
    role: 'Marketing Lead',
    text: 'Desain bersih, implementasi cepat, kolaborasi nyaman dari awal sampai akhir.',
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="section relative">
      <div className="absolute inset-0 bg-[radial-gradient(50%_50%_at_50%_0%,rgba(255,122,0,0.15)_0%,transparent_60%)]" />
      <div className="absolute inset-0 -z-10 bg-slate-900" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-10">
          <h2 className="section-title">Testimoni Klien</h2>
          <p className="section-subtitle">Apa kata mereka tentang hasil kerja saya</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card p-6 bg-slate-900/70 border-slate-700 hover:border-orange-400/40"
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="text-white font-semibold">{t.name}</div>
                  <div className="text-slate-400 text-sm">{t.role}</div>
                </div>
                <div className="text-orange-400 text-sm">{Array.from({length: t.rating}).map(()=>'★').join('')}</div>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">“{t.text}”</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
