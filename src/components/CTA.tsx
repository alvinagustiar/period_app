'use client';

import { motion } from 'framer-motion';

const CTA = () => {
  return (
    <section id="cta" className="section bg-slate-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl md:text-3xl font-extrabold text-white">Punya Ide Proyek yang Menarik?</h2>
        <p className="text-slate-400 mt-2">Mari kita diskusikan dan wujudkan menjadi produk nyata yang berdampak.</p>

        <div className="mt-6 flex items-center justify-center gap-3">
          <a href="#contact" className="btn-primary">Hubungi Saya</a>
          <a href="#projects" className="btn-secondary">Lihat Proyek</a>
        </div>
      </div>
    </section>
  );
};

export default CTA;
