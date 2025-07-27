import React from "react";

interface Props {
  src?: string;
}

const CinematicBackground: React.FC<Props> = ({ src }) => {
  return (
    <div className="fixed inset-0 -z-10">
      {/* Background gradient utama */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-950 via-indigo-950 to-black animate-gradient-move"></div>

      {/* Efek bokeh neon */}
      <div className="absolute w-96 h-96 bg-purple-700/20 rounded-full blur-3xl top-24 left-16 animate-pulse"></div>
      <div className="absolute w-80 h-80 bg-pink-600/20 rounded-full blur-3xl bottom-24 right-20 animate-ping"></div>
      <div className="absolute w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl top-2/3 left-1/2 animate-spin-slow"></div>

      {/* Opsional: gambar latar belakang (kalau mau kombinasi foto) */}
      {src && (
        <img
          src={src}
          alt="Background Cinematic"
          className="w-full h-full object-cover opacity-20 mix-blend-overlay"
        />
      )}

      {/* Overlay neon glow */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/60"></div>
    </div>
  );
};

export default CinematicBackground;
