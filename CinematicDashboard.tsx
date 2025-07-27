import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Bot, BarChart3, Sparkles } from "lucide-react";

/**
 * Komponen CinematicDashboard
 * UI immersive, glassmorphism, neon dark orange + purple
 */
const CinematicDashboard: React.FC = () => {
  useEffect(() => {
    // GSAP alternatif: Framer Motion sudah handle animasi
    // Bisa tambahkan efek parallax manual dengan onScroll jika dibutuhkan
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black text-white font-sora">
      {/* Background Video Cinematic */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover brightness-50"
        autoPlay
        muted
        loop
        playsInline
        src="https://storage.googleapis.com/coverr-main/mp4/Mt_Baker.mp4"
      ></video>

      {/* Overlay Glassmorphism */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-xl"></div>

      {/* Neon Glow Layer */}
      <div className="absolute inset-0 bg-gradient-to-b from-orange-500/10 via-purple-600/10 to-transparent mix-blend-screen"></div>

      {/* Konten Cinematic */}
      <main className="relative z-10 flex flex-col items-center justify-center h-full p-6 text-center space-y-8">
        {/* Judul utama */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight text-orange-400 drop-shadow-[0_0_25px_rgba(255,140,0,0.7)]"
        >
          Futuristic AI Dashboard 2025+
        </motion.h1>

        {/* Subjudul cinematic */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
          className="text-lg md:text-2xl max-w-2xl text-slate-300 font-light leading-relaxed"
        >
          Immersive, hyper-cinematic experience with neon vibes and smooth
          transitions for next-gen AI analytics.
        </motion.p>

        {/* Tombol aksi */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.6 }}
          className="flex space-x-6"
        >
          <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-purple-600 hover:opacity-90 transition-all font-bold text-white shadow-lg shadow-orange-500/30 hover:scale-105">
            Get Started
          </button>
          <button className="px-6 py-3 rounded-xl bg-white/10 border border-white/20 hover:bg-white/20 transition-all font-bold text-white backdrop-blur-md hover:scale-105">
            Learn More
          </button>
        </motion.div>

        {/* Card Fitur */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 max-w-5xl">
          {[
            { icon: <Bot className="w-8 h-8 text-orange-400" />, title: "AI Tools", desc: "Advanced tools powered by next-gen AI." },
            { icon: <BarChart3 className="w-8 h-8 text-purple-400" />, title: "Analytics", desc: "Cinematic data visualizations & insights." },
            { icon: <Sparkles className="w-8 h-8 text-pink-400" />, title: "Creative AI", desc: "Generate futuristic designs effortlessly." },
          ].map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.2 * i }}
              className="glass-card p-6 rounded-2xl border border-white/10 hover:border-orange-400/30 transition-all hover:shadow-[0_0_30px_rgba(255,140,0,0.3)]"
            >
              <div className="flex justify-center mb-4">{card.icon}</div>
              <h3 className="text-xl font-bold mb-2">{card.title}</h3>
              <p className="text-slate-400 text-sm">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default CinematicDashboard;
