// ============================================
// FEATURES SECTION WITH SCROLL ANIMATIONS
// ============================================

import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    title: 'Pencatatan Real-Time',
    description: 'Input penjualan harian dengan timestamp otomatis dan tracking shift',
    icon: '⚡',
    color: 'from-emerald-500 to-cyan-500',
  },
  {
    title: '6 Kategori Produk',
    description: 'Jaket Outdoor, Jaket Casual, Celana Outdoor, Jeans, Cargo, dan Polos',
    icon: '👕',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    title: 'Dashboard Cinematic',
    description: 'Visualisasi data dengan chart animasi dan UI hyper-modern',
    icon: '📊',
    color: 'from-blue-500 to-purple-500',
  },
  {
    title: 'TikTok Live Calculator',
    description: 'Hitung otomatis fee platform dan profit bersih dari live selling',
    icon: '🎥',
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Export Multi-Format',
    description: 'Export laporan ke PDF, Excel, dan CSV dengan satu klik',
    icon: '📄',
    color: 'from-pink-500 to-red-500',
  },
  {
    title: 'Inventory Tracking',
    description: 'Monitor stok real-time dengan notifikasi low stock otomatis',
    icon: '📦',
    color: 'from-red-500 to-orange-500',
  },
  {
    title: 'Multi-User System',
    description: 'Role-based access untuk Admin dan Kasir dengan Firebase Auth',
    icon: '👥',
    color: 'from-orange-500 to-yellow-500',
  },
  {
    title: 'Laporan Harian & Bulanan',
    description: 'Summary otomatis dengan breakdown per shift dan kategori',
    icon: '📈',
    color: 'from-yellow-500 to-emerald-500',
  },
  {
    title: 'Offline Mode',
    description: 'PWA support untuk akses tanpa internet dan installable app',
    icon: '🔌',
    color: 'from-emerald-500 to-teal-500',
  },
];

export const FeaturesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const cards = gsap.utils.toArray('.feature-card');

    cards.forEach((card: any, index) => {
      gsap.fromTo(
        card,
        {
          opacity: 0,
          y: 100,
          scale: 0.8,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            end: 'top 50%',
            toggleActions: 'play none none reverse',
          },
          delay: index * 0.1,
        }
      );
    });
  }, []);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="relative py-32 px-6 bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Fitur Terbaik
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Dilengkapi dengan teknologi terkini dan UI/UX hyper-cinematic untuk pengalaman
            terbaik
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card group relative glass-card p-8 hover:scale-105 transition-all duration-500 cursor-pointer"
            >
              {/* Icon */}
              <div
                className={`w-16 h-16 mb-6 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition-transform duration-300`}
              >
                {feature.icon}
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-emerald-400 transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">{feature.description}</p>

              {/* Hover Glow Effect */}
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none`}
              />
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="glass-card p-12 max-w-4xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Siap Meningkatkan Bisnis Fashion Anda?
            </h3>
            <p className="text-xl text-gray-400 mb-8">
              Mulai gunakan sistem admin penjualan paling canggih dan modern
            </p>
            <button className="px-10 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full font-bold text-lg text-black hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/50">
              Coba Gratis Sekarang
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
