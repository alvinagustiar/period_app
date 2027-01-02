'use client';

import { motion } from 'framer-motion';
import { Brush, Check, Globe, MessageCircle, MonitorSmartphone } from 'lucide-react';
import { contactInfo } from '@/lib/data';

const services = [
  {
    title: 'UI/UX Design',
    icon: Brush,
    desc: 'Desain antarmuka modern, fokus pada usability dan conversion.',
  },
  {
    title: 'Web Design',
    icon: Globe,
    desc: 'Website cepat, responsif, SEO-friendly dengan performa optimal.',
  },
  {
    title: 'Landing Page',
    icon: MonitorSmartphone,
    desc: 'Landing page yang persuasif untuk meningkatkan konversi.',
  },
];

// Paket freelance final (keputusan owner 2027-01-02).
// CTA WhatsApp diturunkan dari nomor kontak yang sudah ada di src/lib/data.ts,
// supaya nomor tidak diduplikasi di komponen ini.
const waNumber = contactInfo.phone.replace(/\D/g, '');
const waLink = (paket: string) =>
  `https://wa.me/${waNumber}?text=${encodeURIComponent(
    `Halo Alvin, saya tertarik dengan paket ${paket}. Boleh info lebih lanjut?`
  )}`;

const packages = [
  {
    name: 'Landing 1 Halaman',
    price: 'Rp750 rb–1,5 jt',
    desc: 'Satu halaman promosi yang fokus mengarahkan pengunjung untuk menghubungi lewat WhatsApp.',
    features: ['1 halaman landing', 'Desain responsif (HP & desktop)', 'Tombol CTA WhatsApp'],
  },
  {
    name: 'Website Profil',
    price: 'Rp2–4,5 jt',
    desc: 'Website profil untuk sekolah, UKM, atau usaha yang butuh tampil profesional.',
    features: ['5–7 halaman profil', 'Desain responsif (HP & desktop)', 'SEO dasar & CTA WhatsApp'],
  },
  {
    name: 'Aplikasi MVP',
    price: 'Rp5–12 jt',
    desc: 'Versi awal aplikasi web/mobile dengan fitur inti untuk validasi kebutuhan.',
    features: [
      'Fitur inti terkunci di brief tertulis',
      'Antarmuka web/mobile',
      'Pengembangan bertahap berikutnya di luar paket ini, bukan termasuk pengembangan lanjutan gratis',
    ],
  },
];

const Services = () => {
  return (
    <section id="services" className="section bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white">Layanan Saya</h2>
          <p className="text-slate-400 mt-2">Solusi yang saya tawarkan untuk membantu bisnismu berkembang</p>
        </div>

        {/* Cards - behave like slider on small screens */}
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 -mx-4 px-4 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:mx-0 sm:px-0">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="min-w-[80%] sm:min-w-0 snap-center card p-6 group hover:border-orange-400/40"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white">
                  <s.icon size={22} />
                </div>
                <span className="text-xs text-orange-400 font-semibold">0{i + 1}</span>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{s.title}</h3>
              <p className="text-slate-400 text-sm">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Paket harga freelance */}
        <div className="mt-14 mb-8">
          <h3 className="text-2xl font-bold text-white">Paket Freelance</h3>
          <p className="text-slate-400 mt-2">
            Harga final per proyek disepakati di proposal tertulis di dalam rentang paket.
            Semua paket DP 50% sebelum mulai, pelunasan 50% sebelum serah terima penuh.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {packages.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card p-6 flex flex-col hover:border-orange-400/40"
            >
              <h4 className="text-lg font-semibold text-white">{p.name}</h4>
              <p className="mt-2 text-2xl font-bold text-orange-400">{p.price}</p>
              <p className="mt-2 text-sm text-slate-400">{p.desc}</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check size={16} className="mt-0.5 shrink-0 text-orange-400" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
                <li className="flex items-start gap-2">
                  <Check size={16} className="mt-0.5 shrink-0 text-orange-400" aria-hidden="true" />
                  <span>DP 50% sebelum mulai</span>
                </li>
              </ul>
              <a
                href={waLink(p.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-300"
                aria-label={`Chat WhatsApp untuk paket ${p.name}`}
              >
                <MessageCircle size={18} aria-hidden="true" />
                Chat WhatsApp
              </a>
            </motion.div>
          ))}
        </div>

        <p className="mt-6 text-sm text-slate-400">
          Catatan: harga paket belum termasuk domain/hosting dan materi/konten dari klien.
          Ketentuan revisi, durasi pengerjaan, dan garansi mengikuti proposal tertulis.
        </p>
      </div>
    </section>
  );
};

export default Services;
