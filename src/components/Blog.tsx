'use client';

import { motion } from 'framer-motion';

const posts = [
  { title: 'Behind the Scenes of UI/UX Magic', tag: 'UI/UX Design', date: 'Nov 12, 2023' },
  { title: 'Lean Management for Rural Sector', tag: 'Product Design', date: 'Oct 01, 2023' },
  { title: 'Innovate in Digital Media', tag: 'Case Study', date: 'Aug 14, 2023' },
];

const Blog = () => {
  return (
    <section id="blog" className="section bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white">Dari Blog Saya</h2>
            <p className="text-slate-400 mt-1">Insight dan tulisan seputar desain & pengembangan</p>
          </div>
          <a href="#" className="btn-secondary whitespace-nowrap">Lihat Semua</a>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card overflow-hidden hover:border-orange-400/40"
            >
              <div className="aspect-[4/3] bg-gradient-to-br from-orange-500/20 to-amber-500/20" />
              <div className="p-5">
                <div className="text-xs text-slate-400 mb-1">{p.tag} • {p.date}</div>
                <h3 className="text-white font-semibold">{p.title}</h3>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
