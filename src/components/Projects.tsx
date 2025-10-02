'use client';

import { motion } from 'framer-motion';
import { Github, ExternalLink, Code, Smartphone, Globe, Star, Calendar, Users } from 'lucide-react';
import { projects } from '@/lib/data';

const Projects = () => {
  const getProjectIcon = (technologies: string[]) => {
    if (technologies.some(tech => tech.includes('Flutter') || tech.includes('Dart'))) {
      return <Smartphone size={24} />;
    } else if (technologies.some(tech => tech.includes('React') || tech.includes('Node'))) {
      return <Globe size={24} />;
    } else {
      return <Code size={24} />;
    }
  };

  const getProjectColor = (technologies: string[]) => {
    if (technologies.some(tech => tech.includes('Flutter') || tech.includes('Dart'))) {
      return 'from-cyan-500 to-blue-600';
    } else if (technologies.some(tech => tech.includes('React') || tech.includes('Node'))) {
      return 'from-blue-500 to-purple-600';
    } else {
      return 'from-slate-500 to-slate-600';
    }
  };

  const getProjectGradient = (technologies: string[]) => {
    if (technologies.some(tech => tech.includes('Flutter') || tech.includes('Dart'))) {
      return 'from-cyan-500/20 via-blue-600/20 to-purple-600/20';
    } else if (technologies.some(tech => tech.includes('React') || tech.includes('Node'))) {
      return 'from-blue-500/20 via-purple-600/20 to-pink-600/20';
    } else {
      return 'from-slate-500/20 via-gray-600/20 to-slate-700/20';
    }
  };

  return (
    <section id="projects" className="section bg-slate-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 via-blue-500/10 to-purple-600/10"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.1)_0%,transparent_50%)]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="section-title">Proyek Unggulan</h2>
          <p className="section-subtitle">
            Pameran karya terbaru dan proyek teknis yang menunjukkan keahlian dan passion saya dalam pengembangan
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2 justify-center mb-8">
          <button className="chip chip-active">Semua</button>
          <button className="chip">UI/UX</button>
          <button className="chip">Website</button>
          <button className="chip">Landing Page</button>
          <button className="chip">Mobile</button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                delay: index * 0.15, 
                duration: 0.8,
                ease: "easeOut"
              }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
              className="card group overflow-hidden relative"
            >
              {/* Project Header with Enhanced Gradient */}
              <div className={`relative p-6 bg-gradient-to-r ${getProjectColor(project.technologies)} overflow-hidden`}>
                {/* Animated background pattern */}
                <div className={`absolute inset-0 bg-gradient-to-r ${getProjectGradient(project.technologies)} opacity-50`}></div>
                <div className="absolute inset-0 bg-black/20"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <motion.div 
                      className="text-white p-3 bg-white/20 rounded-xl backdrop-blur-sm"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      {getProjectIcon(project.technologies)}
                    </motion.div>
                    <div className="flex space-x-2">
                      {project.githubUrl && (
                        <motion.a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.15, y: -2 }}
                          whileTap={{ scale: 0.9 }}
                          className="p-2 bg-white/20 rounded-lg text-white hover:bg-white/30 transition-all duration-200 backdrop-blur-sm"
                        >
                          <Github size={16} />
                        </motion.a>
                      )}
                      {project.liveUrl && (
                        <motion.a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.15, y: -2 }}
                          whileTap={{ scale: 0.9 }}
                          className="p-2 bg-white/20 rounded-lg text-white hover:bg-white/30 transition-all duration-200 backdrop-blur-sm"
                        >
                          <ExternalLink size={16} />
                        </motion.a>
                      )}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                  <p className="text-white/90 text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6 space-y-6">
                {/* Technologies with Enhanced Styling */}
                <div>
                  <h4 className="text-sm font-semibold text-slate-400 mb-3 flex items-center">
                    <Code size={16} className="mr-2" />
                    Teknologi
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <motion.span
                        key={tech}
                        whileHover={{ scale: 1.05 }}
                        className="px-3 py-1.5 bg-slate-800/80 border border-slate-700/50 rounded-full text-xs text-cyan-400 font-medium backdrop-blur-sm hover:border-cyan-400/50 transition-all duration-200"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Features with Enhanced Layout */}
                <div>
                  <h4 className="text-sm font-semibold text-slate-400 mb-3 flex items-center">
                    <Star size={16} className="mr-2" />
                    Fitur Utama
                  </h4>
                  <ul className="space-y-2">
                    {project.features.slice(0, 3).map((feature, featureIndex) => (
                      <motion.li 
                        key={featureIndex} 
                        className="flex items-start space-x-3"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: featureIndex * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <span className="text-cyan-400 text-xs mt-1.5 flex-shrink-0">•</span>
                        <span className="text-slate-300 text-sm leading-relaxed">{feature}</span>
                      </motion.li>
                    ))}
                    {project.features.length > 3 && (
                      <li className="text-slate-400 text-xs flex items-center">
                        <span className="mr-2">+{project.features.length - 3} fitur lainnya</span>
                        <motion.div
                          animate={{ x: [0, 5, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          →
                        </motion.div>
                      </li>
                    )}
                  </ul>
                </div>

                {/* Project Stats */}
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <div className="flex items-center space-x-1">
                    <Calendar size={12} />
                    <span>2024</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users size={12} />
                    <span>Pribadi</span>
                  </div>
                </div>

                {/* Enhanced Project Actions */}
                <div className="pt-4 border-t border-slate-700/50">
                  <div className="flex space-x-3">
                    {project.githubUrl && (
                      <motion.a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-600/50 hover:border-cyan-400/50 rounded-lg text-slate-300 hover:text-cyan-400 transition-all duration-200 text-sm font-medium backdrop-blur-sm"
                      >
                        <Github size={16} />
                        <span>Lihat Kode</span>
                      </motion.a>
                    )}
                    {project.liveUrl && (
                      <motion.a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 rounded-lg text-white transition-all duration-200 text-sm font-medium shadow-lg hover:shadow-xl"
                      >
                        <ExternalLink size={16} />
                        <span>Demo Live</span>
                      </motion.a>
                    )}
                  </div>
                </div>
              </div>

              {/* Hover Effect Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </motion.div>
          ))}
        </div>

        {/* Enhanced Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <div className="card p-10 max-w-3xl mx-auto relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-blue-600/5 to-purple-600/5"></div>
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600"></div>
            
            <div className="relative z-10">
              <motion.h3 
                className="text-3xl font-bold mb-6 gradient-text"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                Tertarik Bekerja Bersama?
              </motion.h3>
              <p className="text-slate-400 mb-8 text-lg leading-relaxed">
                Saya selalu terbuka untuk mendiskusikan proyek baru, ide kreatif, atau kesempatan untuk menjadi bagian dari visi Anda. 
                Mari kita ciptakan sesuatu yang luar biasa bersama!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  href="https://github.com/alvinagustiar"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 rounded-lg text-white font-medium transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  <Github size={20} />
                  <span>Lihat Lebih Banyak di GitHub</span>
                </motion.a>
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center space-x-3 px-8 py-4 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-600/50 hover:border-cyan-400/50 rounded-lg text-slate-300 hover:text-cyan-400 font-medium transition-all duration-200 backdrop-blur-sm"
                >
                  <ExternalLink size={20} />
                  <span>Hubungi Saya</span>
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects; 