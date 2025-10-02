'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { name: 'Beranda', href: '#home' },
    { name: 'Layanan', href: '#services' },
    { name: 'Pengalaman', href: '#work' },
    { name: 'Proyek', href: '#projects' },
    { name: 'Sertifikasi', href: '#certifications' },
    { name: 'Testimoni', href: '#testimonials' },
    { name: 'Kontak', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header className={`fixed top-3 left-0 right-0 z-50 ${scrolled ? '' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand small left */}
          <div className="hidden md:flex items-center gap-3">
            <Image src="/logo.png" alt="Alvin Agustiar Logo" width={60} height={60} className="rounded-md object-contain" />
            <span className="text-sm tracking-wide pill">ALVIN AGUSTIAR</span>
          </div>

          {/* Center nav pill */}
          <nav className="hidden md:flex items-center justify-center">
            <div className="pill-outline bg-[#0f1012]/60 backdrop-blur supports-[backdrop-filter]:backdrop-blur border border-white/10">
              {navItems.map((n) => (
                <button
                  key={n.name}
                  onClick={() => scrollToSection(n.href)}
                  className="px-3 py-1.5 text-sm rounded-full hover:text-white"
                >
                  {n.name}
                </button>
              ))}
            </div>
          </nav>

          {/* Right actions */}
          <div className="md:hidden">
            <button className="pill-outline" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
              Menu
            </button>
          </div>

          <div className="hidden md:block">
            <a href="#contact" className="pill">Diskusi Proyek</a>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="md:hidden mt-3 panel-dark p-3"
            >
              <div className="grid gap-2">
                {navItems.map((n) => (
                  <button
                    key={n.name}
                    onClick={() => scrollToSection(n.href)}
                    className="w-full text-left pill-outline"
                  >
                    {n.name}
                  </button>
                ))}
                <a className="pill" href="#contact">Diskusi Proyek</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Header; 