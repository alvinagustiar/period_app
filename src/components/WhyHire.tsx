'use client';

import { motion } from 'framer-motion';

const WhyHire = () => {
  return (
    <section id="why" className="section bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 items-center card p-6 md:p-10">
          {/* Image placeholder */}
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-orange-500/20 to-amber-500/20 flex items-center justify-center">
            <img src="./whyhire.jpeg" alt="whyhireme" className="w-full h-full object-cover" />
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-3"><span className="text-orange-400">Kenapa</span> Memilih Saya?</h3>
            <p className="text-slate-400 mb-6">Fokus pada hasil, pengalaman pengguna, dan komunikasi yang jelas. Saya membantu mewujudkan ide menjadi produk nyata yang efektif.</p>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-800 border border-slate-700">
                <div className="text-2xl font-bold text-orange-400">450+</div>
                <div className="text-slate-400 text-sm">Jam Kolaborasi</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-800 border border-slate-700">
                <div className="text-2xl font-bold text-orange-400">50+</div>
                <div className="text-slate-400 text-sm">Proyek Diselesaikan</div>
              </div>
            </div>

            <div className="mt-6">
              <a href="#contact" className="btn-primary">Diskusikan Proyek</a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyHire;
