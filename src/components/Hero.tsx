'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, Eye, ChevronDown } from 'lucide-react';
import { personalInfo } from '@/lib/data';
import Image from 'next/image';

const Hero = () => {
  const [subtitle, setSubtitle] = useState('Product Designer');

  useEffect(() => {
    const titles = ['Product Designer', 'Frontend Developer', 'UI/UX Designer'];
    let i = 0;
    const t = setInterval(() => { i = (i + 1) % titles.length; setSubtitle(titles[i]); }, 2500);
    return () => clearInterval(t);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative pt-28 md:pt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top badges */}
        <div className="flex items-center justify-between text-xs"> 
          <div className="pill">⭐ Direkomendasikan Klien</div>
          <div className="pill-outline">10+ Tahun Pengalaman</div>
        </div>

        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-10 items-center mt-6">
          {/* Left text */}
          <div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white">
              Saya <span className="text-orange-400">Alvin</span>,<br className="hidden md:block" /> {subtitle}
            </h1>
            <p className="text-slate-400 mt-4 max-w-2xl">
              Saya membantu brand dan startup membangun pengalaman digital yang indah, cepat, dan berdampak.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={() => scrollTo('#projects')} className="pill bg-gradient-to-r from-orange-500 to-amber-500 text-black border-0">Portofolio <Eye size={16} /></button>
              <a className="pill-outline" href="#contact">Hire Me</a>
              <a className="pill-outline" href="/alvinagustiar-cv.pdf">CV <Download size={16} /></a>
            </div>
          </div>

          {/* Right image placeholder */}
          <div>
            <div className="relative mx-auto w-full max-w-sm flex items-center justify-center">
              {/* Orange glow behind photo (no box) */}
              <div className="absolute -z-10 w-[20%] h-[20%] rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,rgba(255,122,0,0.35)_0%,transparent_50%)] blur-3xl" />
              <Image
                src="/profile.png"
                alt="Foto Alvin Agustiar"
                width={620}
                height={620}
                className="object-contain drop-shadow-[0_20px_60px_rgba(255,122,0,0.35)]"
                priority
              />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center mt-8">
          <button onClick={() => scrollTo('#services')} className="arrow-btn">
            <ChevronDown size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero; 