'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ExternalLink, Calendar, Building, Eye, Download, CheckCircle } from 'lucide-react';
import { certifications } from '@/lib/data';
import Image from 'next/image';

const Certifications = () => {
  const [selectedCert, setSelectedCert] = useState<string | null>(null);

  const getCertificationIcon = (issuer: string) => {
    if (issuer.includes('Dicoding')) return '🎓';
    if (issuer.includes('Code Politan')) return '💻';
    if (issuer.includes('Build With Angga')) return '🚀';
    if (issuer.includes('Pondok Pesantren')) return '📚';
    return '🏆';
  };

  const getCertificationColor = (issuer: string) => {
    if (issuer.includes('Dicoding')) return 'from-blue-500 to-cyan-500';
    if (issuer.includes('Code Politan')) return 'from-purple-500 to-pink-500';
    if (issuer.includes('Build With Angga')) return 'from-orange-500 to-red-500';
    if (issuer.includes('Pondok Pesantren')) return 'from-emerald-500 to-teal-500';
    return 'from-slate-500 to-slate-600';
  };

  const getCertificationGradient = (issuer: string) => {
    if (issuer.includes('Dicoding')) return 'from-blue-500/20 via-cyan-500/20 to-blue-600/20';
    if (issuer.includes('Code Politan')) return 'from-purple-500/20 via-pink-500/20 to-purple-600/20';
    if (issuer.includes('Build With Angga')) return 'from-orange-500/20 via-red-500/20 to-orange-600/20';
    if (issuer.includes('Pondok Pesantren')) return 'from-emerald-500/20 via-teal-500/20 to-emerald-600/20';
    return 'from-slate-500/20 via-gray-500/20 to-slate-600/20';
  };

  return (
    <section id="certifications" className="section bg-slate-800 relative overflow-hidden">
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
          <h2 className="section-title">Sertifikasi & Kredensial</h2>
          <p className="section-subtitle">
            Bukti kompetensi dan keahlian yang telah saya peroleh melalui program sertifikasi terpercaya
          </p>
        </motion.div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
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
              className="card group overflow-hidden relative cursor-pointer"
              onClick={() => setSelectedCert(selectedCert === cert.id ? null : cert.id)}
            >
              {/* Certificate Header with Enhanced Gradient */}
              <div className={`relative p-6 bg-gradient-to-r ${getCertificationColor(cert.issuer)} overflow-hidden`}>
                {/* Animated background pattern */}
                <div className={`absolute inset-0 bg-gradient-to-r ${getCertificationGradient(cert.issuer)} opacity-50`}></div>
                <div className="absolute inset-0 bg-black/20"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <motion.div 
                      className="text-white p-3 bg-white/20 rounded-xl backdrop-blur-sm"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <span className="text-2xl">{getCertificationIcon(cert.issuer)}</span>
                    </motion.div>
                    <div className="flex space-x-2">
                      <motion.div
                        whileHover={{ scale: 1.15, y: -2 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 bg-white/20 rounded-lg text-white hover:bg-white/30 transition-all duration-200 backdrop-blur-sm"
                      >
                        <Eye size={16} />
                      </motion.div>
                      {cert.credentialUrl && (
                        <motion.a
                          href={cert.credentialUrl}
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
                  <h3 className="text-xl font-bold text-white mb-3">{cert.title}</h3>
                  <p className="text-white/90 text-sm leading-relaxed">
                    {cert.issuer}
                  </p>
                </div>
              </div>

              {/* Certificate Content */}
              <div className="p-6 space-y-6">
                {/* Certificate Details */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Building className="text-cyan-400" size={18} />
                    <div>
                      <span className="text-slate-400 text-sm">Penerbit</span>
                      <p className="text-white font-medium">{cert.issuer}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Calendar className="text-cyan-400" size={18} />
                    <div>
                      <span className="text-slate-400 text-sm">Tanggal</span>
                      <p className="text-white font-medium">{cert.date}</p>
                    </div>
                  </div>
                </div>

                {/* Certificate Status */}
                <div className="flex items-center space-x-2 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
                  <CheckCircle className="text-emerald-400" size={16} />
                  <span className="text-emerald-400 text-sm font-medium">Sertifikat Terverifikasi</span>
                </div>

                {/* Certificate Actions */}
                <div className="pt-4 border-t border-slate-700/50">
                  <div className="flex space-x-3">
                    <motion.button
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-600/50 hover:border-cyan-400/50 rounded-lg text-slate-300 hover:text-cyan-400 transition-all duration-200 text-sm font-medium backdrop-blur-sm"
                    >
                      <Eye size={16} />
                      <span>Lihat Detail</span>
                    </motion.button>
                    {cert.credentialUrl && (
                      <motion.a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 rounded-lg text-white transition-all duration-200 text-sm font-medium shadow-lg hover:shadow-xl"
                      >
                        <Download size={16} />
                        <span>Download</span>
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

        {/* Certificate Modal/Detail View */}
        <AnimatePresence>
          {selectedCert && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedCert(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="bg-slate-900 rounded-2xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto border border-slate-700"
                onClick={(e) => e.stopPropagation()}
              >
                {(() => {
                  const cert = certifications.find(c => c.id === selectedCert);
                  if (!cert) return null;
                  
                  return (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <h3 className="text-2xl font-bold gradient-text">{cert.title}</h3>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => setSelectedCert(null)}
                          className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
                        >
                          ✕
                        </motion.button>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                          <Building className="text-cyan-400" size={20} />
                          <div>
                            <span className="text-slate-400 text-sm">Penerbit</span>
                            <p className="text-white font-medium">{cert.issuer}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-3">
                          <Calendar className="text-cyan-400" size={20} />
                          <div>
                            <span className="text-slate-400 text-sm">Tanggal Sertifikasi</span>
                            <p className="text-white font-medium">{cert.date}</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                        <p className="text-slate-300 text-sm leading-relaxed">
                          Sertifikat ini membuktikan kompetensi dan keahlian dalam bidang yang relevan. 
                          Dikeluarkan oleh institusi terpercaya dan dapat diverifikasi secara online.
                        </p>
                      </div>
                      
                      {cert.credentialUrl && (
                        <motion.a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 rounded-lg text-white font-medium transition-all duration-200"
                        >
                          <ExternalLink size={20} />
                          <span>Verifikasi Sertifikat</span>
                        </motion.a>
                      )}
                    </div>
                  );
                })()}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Certifications Summary */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <div className="card p-10 max-w-4xl mx-auto relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-blue-600/5 to-purple-600/5"></div>
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600"></div>
            
            <div className="relative z-10">
              <motion.h3 
                className="text-3xl font-bold mb-6 gradient-text"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                Komitmen Terhadap Pengembangan Diri
              </motion.h3>
              <p className="text-slate-400 mb-8 text-lg leading-relaxed">
                Sertifikasi ini mencerminkan dedikasi saya untuk terus belajar dan mengembangkan keahlian. 
                Setiap kredensial yang diperoleh melalui proses pembelajaran yang ketat dan standar industri yang tinggi.
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-400 mb-2">
                    {certifications.length}
                  </div>
                  <div className="text-slate-400 text-sm">Sertifikat Diperoleh</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400 mb-2">4</div>
                  <div className="text-slate-400 text-sm">Institusi Terpercaya</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-400 mb-2">100%</div>
                  <div className="text-slate-400 text-sm">Terverifikasi</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;

