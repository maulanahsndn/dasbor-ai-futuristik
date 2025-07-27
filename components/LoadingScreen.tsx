import React from "react";

const LoadingScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-purple-950 via-indigo-950 to-black z-50 overflow-hidden">
      {/* Efek animasi latar bokeh */}
      <div className="absolute w-full h-full">
        <div className="absolute w-72 h-72 bg-purple-700/20 rounded-full blur-3xl top-10 left-20 animate-pulse"></div>
        <div className="absolute w-60 h-60 bg-indigo-600/20 rounded-full blur-3xl bottom-16 right-16 animate-ping"></div>
      </div>

      {/* Tulisan Arjuna.Outgear */}
      <h1 className="text-5xl sm:text-7xl font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 animate-text-glow drop-shadow-[0_0_15px_rgba(168,85,247,0.8)]">
        Arjuna.<span className="text-indigo-300">Outgear</span>
      </h1>

      {/* Progress bar cinematic */}
      <div className="mt-8 w-48 h-2 bg-purple-900 rounded-full overflow-hidden shadow-lg">
        <div className="h-full bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 animate-loading-bar"></div>
      </div>
    </div>
  );
};

export default LoadingScreen;
