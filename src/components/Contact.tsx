'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Instagram, Send, CheckCircle } from 'lucide-react';
import { contactInfo } from '@/lib/data';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    }, 3000);
  };

  const contactMethods = [
    {
      icon: <Phone size={24} />,
      title: 'Telepon',
      value: contactInfo.phone,
      href: `tel:${contactInfo.phone}`,
      color: 'text-green-400'
    },
    {
      icon: <Mail size={24} />,
      title: 'Email',
      value: contactInfo.email,
      href: `mailto:${contactInfo.email}`,
      color: 'text-blue-400'
    },
    {
      icon: <MapPin size={24} />,
      title: 'Lokasi',
      value: contactInfo.location,
      href: '#',
      color: 'text-red-400'
    }
  ];

  const socialLinks = [
    {
      icon: <Github size={24} />,
      title: 'GitHub',
      href: contactInfo.github,
      color: 'text-slate-400 hover:text-white'
    },
    {
      icon: <Instagram size={24} />,
      title: 'Instagram',
      href: contactInfo.instagram,
      color: 'text-slate-400 hover:text-pink-400'
    }
  ];

  return (
    <section id="contact" className="section bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Hubungi Saya</h2>
          <p className="section-subtitle">
            Mari diskusikan proyek Anda atau sekadar menyapa
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="card p-8">
              <h3 className="text-2xl font-bold mb-6 gradient-text">Informasi Kontak</h3>
              <div className="space-y-6">
                {contactMethods.map((method, index) => (
                  <motion.a
                    key={method.title}
                    href={method.href}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-4 p-4 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors duration-200 group"
                  >
                    <div className={`${method.color} group-hover:scale-110 transition-transform duration-200`}>
                      {method.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">{method.title}</h4>
                      <p className="text-slate-400">{method.value}</p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="card p-8">
              <h3 className="text-2xl font-bold mb-6 gradient-text">Ikuti Saya</h3>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.title}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className={`p-4 rounded-lg bg-slate-800 hover:bg-slate-700 transition-all duration-200 ${social.color}`}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Availability Status */}
            <div className="card p-8">
              <h3 className="text-2xl font-bold mb-6 gradient-text">Ketersediaan</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-slate-300">Tersedia untuk proyek baru</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                  <span className="text-slate-300">Kesempatan freelance</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
                  <span className="text-slate-300">Terbuka untuk kolaborasi</span>
                </div>
              </div>
            </div>

            {/* Location & Google Maps */}
            <div className="card p-8">
              <h3 className="text-2xl font-bold mb-6 gradient-text">Lokasi Saya</h3>
              <div className="space-y-6">
                <div className="space-y-3">
                  <h4 className="text-lg font-semibold text-white">Alamat Lengkap</h4>
                  <p className="text-slate-300 leading-relaxed">
                    Jl. Panji Tilar Negara No.210, Kekalik Jaya<br />
                    Kecamatan Sekarbela, Kota Mataram<br />
                    Nusa Tenggara Barat 83115
                  </p>
                  <p className="text-slate-400 text-sm">
                    📍 Berada di pusat kota Mataram, mudah dijangkau dari berbagai arah. 
                    Lokasi strategis dengan akses transportasi yang memadai.
                  </p>
                </div>
                
                <div className="space-y-3">
                  <h4 className="text-lg font-semibold text-white">Peta Lokasi</h4>
                  <div className="relative w-full h-64 rounded-lg overflow-hidden border border-slate-700">
                    <iframe 
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3944.9793471819994!2d116.08073177801973!3d-8.597980769394207!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dcdbf832a43d473%3A0x9f2e94968b62c0f3!2sJl.%20Panji%20Tilar%20Negara%20No.210%2C%20Kekalik%20Jaya%2C%20Kec.%20Sekarbela%2C%20Kota%20Mataram%2C%20Nusa%20Tenggara%20Bar.%2083115!5e0!3m2!1sid!2sid!4v1758850689912!5m2!1sid!2sid" 
                      width="100%" 
                      height="100%" 
                      style={{border: 0}} 
                      allowFullScreen 
                      loading="lazy" 
                      referrerPolicy="no-referrer-when-downgrade"
                      className="rounded-lg"
                    />
                  </div>
                  <p className="text-slate-400 text-xs">
                    💡 Klik pada peta untuk melihat detail lokasi di Google Maps
                  </p>
                </div>

                {/* <div className="space-y-3">
                  <h4 className="text-lg font-semibold text-white">Akses & Transportasi</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center space-x-2">
                      <span className="text-cyan-400">🚗</span>
                      <span className="text-slate-300">Akses kendaraan pribadi</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-cyan-400">🏍️</span>
                      <span className="text-slate-300">Akses sepeda motor</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-cyan-400">🚌</span>
                      <span className="text-slate-300">Angkutan umum tersedia</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-cyan-400">🚶</span>
                      <span className="text-slate-300">Jalan kaki dari pusat kota</span>
                    </div>
                  </div>
                </div> */}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="card p-8"
          >
            <h3 className="text-2xl font-bold mb-6 gradient-text">Kirim Pesan</h3>
            
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
                <h4 className="text-xl font-semibold text-white mb-2">Pesan Terkirim!</h4>
                <p className="text-slate-400">Terima kasih telah menghubungi. Saya akan segera membalas pesan Anda!</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
                    Nama
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400 transition-colors duration-200"
                    placeholder="Nama Anda"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400 transition-colors duration-200"
                    placeholder="youremail@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-slate-300 mb-2">
                    Subjek
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400 transition-colors duration-200"
                    placeholder="Apa yang ingin Anda diskusikan?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
                    Pesan
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400 transition-colors duration-200 resize-none"
                    placeholder="Ceritakan tentang proyek Anda atau sekadar menyapa..."
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg text-white font-medium transition-all duration-200"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Mengirim...</span>
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      <span>Kirim Pesan</span>
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact; 