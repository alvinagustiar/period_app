'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Github, Instagram, ArrowUp, Heart } from 'lucide-react';
import { contactInfo } from '@/lib/data';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Beranda', href: '#home' },
    { name: 'Tentang', href: '#about' },
    { name: 'Keahlian', href: '#skills' },
    { name: 'Proyek', href: '#projects' },
    { name: 'Sertifikasi', href: '#certifications' },
    { name: 'Pengalaman', href: '#work' },
    { name: 'Kontak', href: '#contact' },
  ];

  const socialLinks = [
    {
      icon: <Github size={20} />,
      href: contactInfo.github,
      label: 'GitHub',
      color: 'hover:text-white'
    },
    {
      icon: <Instagram size={20} />,
      href: contactInfo.instagram,
      label: 'Instagram',
      color: 'hover:text-pink-400'
    }
  ];

  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Brand Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <div className="flex items-center space-x-3">
                <Image src="/logo.png" alt="Alvin Agustiar Logo" width={32} height={32} className="rounded-md object-contain" />
                <span className="text-xl font-bold gradient-text">ALVIN AGUSTIAR</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                Frontend Developer & Freelancer yang passionate dalam menciptakan pengalaman digital yang luar biasa.
              </p>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className={`text-slate-400 transition-all duration-200 ${social.color}`}
                    aria-label={social.label}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h3 className="text-lg font-semibold text-white">Tautan Cepat</h3>
              <ul className="space-y-2">
                {quickLinks.map((link, index) => (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.05, duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <a
                      href={link.href}
                      className="text-slate-400 hover:text-cyan-400 transition-colors duration-200 text-sm"
                    >
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h3 className="text-lg font-semibold text-white">Informasi Kontak</h3>
              <div className="space-y-2 text-sm">
                <p className="text-slate-400">
                  <span className="text-cyan-400">Telepon:</span> {contactInfo.phone}
                </p>
                <p className="text-slate-400">
                  <span className="text-cyan-400">Email:</span> {contactInfo.email}
                </p>
                <p className="text-slate-400">
                  <span className="text-cyan-400">Lokasi:</span> {contactInfo.location}
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="flex items-center space-x-2 text-slate-400 text-sm"
            >
              <span>© {currentYear} Alvin Agustiar. All rights reserved.</span>
              <span className="hidden sm:inline">•</span>
            </motion.div>

            <motion.button
              onClick={scrollToTop}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
              className="flex items-center space-x-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-cyan-400/50 rounded-lg text-slate-400 hover:text-cyan-400 transition-all duration-200"
            >
              <ArrowUp size={16} />
              <span className="text-sm">Back to Top</span>
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 