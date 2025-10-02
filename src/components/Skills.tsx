'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Database, Settings, Smartphone, Award, Clock, FolderOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { skills } from '@/lib/data';

const Skills = () => {
  const [expandedSkill, setExpandedSkill] = useState<string | null>(null);

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Mahir':
        return 'from-emerald-500 to-cyan-500';
      case 'Menengah':
        return 'from-blue-500 to-cyan-500';
      case 'Pemula':
        return 'from-slate-500 to-blue-500';
      default:
        return 'from-slate-500 to-slate-400';
    }
  };

  const getLevelBadge = (level: string) => {
    switch (level) {
      case 'Mahir':
        return { text: 'Expert', color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' };
      case 'Menengah':
        return { text: 'Intermediate', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' };
      case 'Pemula':
        return { text: 'Beginner', color: 'bg-slate-500/20 text-slate-400 border-slate-500/30' };
      default:
        return { text: 'Learning', color: 'bg-slate-500/20 text-slate-400 border-slate-500/30' };
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Frontend':
        return <Smartphone size={24} />;
      case 'Backend':
        return <Code size={24} />;
      case 'Database':
        return <Database size={24} />;
      case 'Tools':
        return <Settings size={24} />;
      default:
        return <Code size={24} />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Frontend':
        return 'text-cyan-400';
      case 'Backend':
        return 'text-blue-400';
      case 'Database':
        return 'text-emerald-400';
      case 'Tools':
        return 'text-purple-400';
      default:
        return 'text-slate-400';
    }
  };

  const categories = ['Frontend', 'Backend', 'Database', 'Tools'];

  return (
    <section id="skills" className="section bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Keahlian & Spesialisasi</h2>
          <p className="section-subtitle">
            Keahlian teknis dan tingkat kemahiran saya dalam berbagai teknologi
          </p>
        </motion.div>

        <div className="space-y-12">
          {categories.map((category, categoryIndex) => {
            const categorySkills = skills.filter(skill => skill.category === category);
            
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: categoryIndex * 0.2, duration: 0.8 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <div className="flex items-center space-x-3 mb-8">
                  <div className={`${getCategoryColor(category)}`}>
                    {getCategoryIcon(category)}
                  </div>
                  <h3 className="text-2xl font-bold text-white">{category}</h3>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categorySkills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ 
                        delay: categoryIndex * 0.2 + skillIndex * 0.1, 
                        duration: 0.6 
                      }}
                      viewport={{ once: true }}
                      whileHover={{ y: -5 }}
                      className="card p-6 hover:border-cyan-400/50 cursor-pointer group"
                      onClick={() => setExpandedSkill(expandedSkill === skill.name ? null : skill.name)}
                    >
                      {/* Skill Header */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <motion.span 
                            className="text-2xl"
                            whileHover={{ scale: 1.2, rotate: 10 }}
                            transition={{ duration: 0.2 }}
                          >
                            {skill.icon}
                          </motion.span>
                          <div>
                            <h4 className="font-semibold text-white group-hover:text-cyan-400 transition-colors">
                              {skill.name}
                            </h4>
                            <span className={`text-xs px-2 py-1 rounded-full border ${getLevelBadge(skill.level).color} font-medium`}>
                              {getLevelBadge(skill.level).text}
                            </span>
                          </div>
                        </div>
                        <motion.div
                          animate={{ rotate: expandedSkill === skill.name ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <ChevronDown size={16} className="text-slate-400" />
                        </motion.div>
                      </div>

                      {/* Skill Stats */}
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <Clock size={14} className="text-cyan-400" />
                          <div>
                            <span className="text-xs text-slate-400">Experience</span>
                            <p className="text-sm font-medium text-white">{skill.experience}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FolderOpen size={14} className="text-cyan-400" />
                          <div>
                            <span className="text-xs text-slate-400">Projects</span>
                            <p className="text-sm font-medium text-white">{skill.projects}+</p>
                          </div>
                        </div>
                      </div>

                      {/* Skill Description */}
                      <p className="text-slate-300 text-sm leading-relaxed mb-4">
                        {skill.description}
                      </p>

                      {/* Expandable Achievements */}
                      <AnimatePresence>
                        {expandedSkill === skill.name && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="space-y-3"
                          >
                            <div className="border-t border-slate-700 pt-4">
                              <h5 className="text-sm font-semibold text-cyan-400 mb-3 flex items-center">
                                <Award size={14} className="mr-2" />
                                Key Achievements
                              </h5>
                              <ul className="space-y-2">
                                {skill.achievements.map((achievement, index) => (
                                  <motion.li
                                    key={index}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="flex items-start space-x-2 text-sm"
                                  >
                                    <span className="text-cyan-400 text-xs mt-1.5 flex-shrink-0">•</span>
                                    <span className="text-slate-300 leading-relaxed">{achievement}</span>
                                  </motion.li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Skills Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 card p-8"
        >
          <h3 className="text-2xl font-bold mb-6 gradient-text text-center">
            Ringkasan Keahlian & Pengalaman
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-400 mb-2">
                {skills.filter(s => s.level === 'Mahir').length}
              </div>
              <div className="text-slate-400 text-sm">Expert Level</div>
              <div className="text-xs text-slate-500 mt-1">Keahlian Utama</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400 mb-2">
                {skills.filter(s => s.level === 'Menengah').length}
              </div>
              <div className="text-slate-400 text-sm">Intermediate</div>
              <div className="text-xs text-slate-500 mt-1">Kemampuan Solid</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-cyan-400 mb-2">
                {skills.reduce((total, skill) => total + skill.projects, 0)}+
              </div>
              <div className="text-slate-400 text-sm">Total Projects</div>
              <div className="text-xs text-slate-500 mt-1">Pengalaman Praktis</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400 mb-2">
                {categories.length}
              </div>
              <div className="text-slate-400 text-sm">Kategori</div>
              <div className="text-xs text-slate-500 mt-1">Full-Stack</div>
            </div>
          </div>
          
          {/* Additional Stats */}
          <div className="mt-8 pt-6 border-t border-slate-700">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <Clock className="text-cyan-400" size={20} />
                  <span className="text-lg font-semibold text-white">3+ Tahun</span>
                </div>
                <div className="text-slate-400 text-sm">Total Pengalaman</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <Award className="text-cyan-400" size={20} />
                  <span className="text-lg font-semibold text-white">4+</span>
                </div>
                <div className="text-slate-400 text-sm">Sertifikasi</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <Code className="text-cyan-400" size={20} />
                  <span className="text-lg font-semibold text-white">11+</span>
                </div>
                <div className="text-slate-400 text-sm">Teknologi Dikuasai</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills; 