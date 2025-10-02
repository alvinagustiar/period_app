'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, User, Target, Award } from 'lucide-react';
import { personalInfo, education } from '@/lib/data';

const About = () => {
  const [stats, setStats] = useState({
    experience: 0,
    projects: 0,
    skills: 0,
    certifications: 0
  });

  useEffect(() => {
    const animateStats = () => {
      const targetStats = {
        experience: 3,
        projects: 5,
        skills: 11,
        certifications: 4
      };

      const duration = 2000;
      const steps = 60;
      const stepDuration = duration / steps;

      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;

        setStats({
          experience: Math.floor(targetStats.experience * progress),
          projects: Math.floor(targetStats.projects * progress),
          skills: Math.floor(targetStats.skills * progress),
          certifications: Math.floor(targetStats.certifications * progress)
        });

        if (currentStep >= steps) {
          clearInterval(timer);
          setStats(targetStats);
        }
      }, stepDuration);

      return () => clearInterval(timer);
    };

    // Start animation when component mounts
    const timer = setTimeout(animateStats, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="about" className="section bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Tentang Saya</h2>
          <p className="section-subtitle">
            Kenali saya lebih baik dan pahami perjalanan saya dalam teknologi
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Personal Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="card p-8">
              <h3 className="text-2xl font-bold mb-6 gradient-text">Siapa Saya</h3>
              <p className="text-slate-300 mb-6 leading-relaxed">
                {personalInfo.description}
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <User className="text-cyan-400" size={20} />
                  <span className="text-slate-300">
                    <strong>Status:</strong> {personalInfo.currentStatus}
                  </span>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Target className="text-cyan-400" size={20} />
                  <span className="text-slate-300">
                    <strong>Fokus:</strong> Pengembangan Mobile & Web
                  </span>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Award className="text-cyan-400" size={20} />
                  <span className="text-slate-300">
                    <strong>Spesialisasi:</strong> Flutter & React.js
                  </span>
                </div>
              </div>
            </div>

            {/* Personality Traits */}
            <div className="card p-8">
              <h3 className="text-2xl font-bold mb-6 gradient-text">Sifat Kepribadian</h3>
              <div className="flex flex-wrap gap-3">
                {personalInfo.personality.map((trait, index) => (
                  <motion.span
                    key={trait}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="px-4 py-2 bg-slate-800 border border-cyan-400/20 rounded-full text-cyan-400 text-sm font-medium"
                  >
                    {trait}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column - Education Timeline & Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Education Timeline */}
            <div className="card p-8">
              <h3 className="text-2xl font-bold mb-6 gradient-text flex items-center">
                <GraduationCap className="mr-3" size={24} />
                Riwayat Pendidikan
              </h3>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <motion.div
                    key={edu.period}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.2, duration: 0.6 }}
                    viewport={{ once: true }}
                    className="relative pl-8 border-l-2 border-cyan-400/30"
                  >
                    <div className="absolute -left-2 top-0 w-4 h-4 bg-cyan-400 rounded-full"></div>
                    <div className="mb-2">
                      <span className="text-cyan-400 font-semibold">{edu.period}</span>
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-1">
                      {edu.institution}
                    </h4>
                    <p className="text-slate-400 font-medium mb-2">{edu.degree}</p>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      {edu.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Stats Counter */}
            <div className="card p-8">
              <h3 className="text-2xl font-bold mb-6 gradient-text">Statistik Saya</h3>
              <div className="grid grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="text-3xl font-bold text-cyan-400 mb-2">
                    {stats.experience}+
                  </div>
                  <div className="text-slate-400 text-sm">Tahun Pengalaman</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="text-3xl font-bold text-cyan-400 mb-2">
                    {stats.projects}+
                  </div>
                  <div className="text-slate-400 text-sm">Proyek Selesai</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="text-3xl font-bold text-cyan-400 mb-2">
                    {stats.skills}+
                  </div>
                  <div className="text-slate-400 text-sm">Keahlian Dikuasai</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="text-3xl font-bold text-cyan-400 mb-2">
                    {stats.certifications}+
                  </div>
                  <div className="text-slate-400 text-sm">Sertifikasi</div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About; 