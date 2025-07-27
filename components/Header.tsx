import React, { useState, useRef, useEffect } from "react";
import { Bot, BarChart3, Settings, Github, Paintbrush, X } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import type { Theme } from "../types";

const Header: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const settingsRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { icon: <Bot className="w-5 h-5" />, label: "Alat AI", href: "#ai-tools" },
    { icon: <BarChart3 className="w-5 h-5" />, label: "Dasbor", href: "#dashboard" },
    {
      icon: <Settings className="w-5 h-5" />,
      label: "Pengaturan",
      action: () => setIsSettingsOpen((prev) => !prev),
    },
    {
      icon: <Github className="w-5 h-5" />,
      label: "Sumber",
      href: "https://github.com/google/genai-js",
      target: "_blank",
    },
  ];

  const themes: { name: Theme; color: string }[] = [
    { name: "black", color: "bg-cyan-400" },
    { name: "red", color: "bg-red-500" },
    { name: "emerald", color: "bg-emerald-400" },
    { name: "yellow", color: "bg-yellow-500" },
    { name: "orange", color: "bg-orange-500" },
    { name: "black-neon-emerald", color: "bg-emerald-500" },
    { name: "dark-orange-cinematic", color: "bg-orange-600" },
    { name: "dark-red-cinematic", color: "bg-red-700" },
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (settingsRef.current && !settingsRef.current.contains(event.target as Node)) {
        setIsSettingsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4">
      <nav className="relative w-full max-w-md bg-slate-900/50 backdrop-blur-lg border border-slate-700/50 rounded-full shadow-lg shadow-black/20">
        <ul className="flex justify-around items-center p-2">
          {navItems.map((item, index) => (
            <li key={index} className="relative">
              <a
                href={item.href || "#"}
                onClick={
                  item.action
                    ? (e) => {
                        e.preventDefault();
                        item.action!();
                      }
                    : undefined
                }
                target={item.target}
                rel={item.target === "_blank" ? "noopener noreferrer" : undefined}
                title={item.label}
                className="flex flex-col items-center text-slate-400 hover:text-white transition-all duration-300 group"
              >
                <div
                  className={`p-2 rounded-full group-hover:bg-slate-700/50 transition-colors ${
                    isSettingsOpen && item.label === "Pengaturan" ? "bg-slate-700" : ""
                  }`}
                >
                  {item.icon}
                </div>
                <span className="text-xs mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {item.label}
                </span>
              </a>
            </li>
          ))}
        </ul>

        {isSettingsOpen && (
          <div
            ref={settingsRef}
            className="absolute bottom-full mb-4 w-64 left-1/2 -translate-x-1/2 bg-slate-800/80 backdrop-blur-xl border border-slate-600 rounded-2xl p-4 shadow-2xl shadow-black/30"
          >
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center gap-2">
                <Paintbrush className="w-5 h-5 text-slate-300" />
                <h4 className="font-bold text-white">Tema Visual</h4>
              </div>
              <button
                onClick={() => setIsSettingsOpen(false)}
                className="p-1 rounded-full text-slate-400 hover:bg-slate-700 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-400 font-mono mb-4">Pilih warna aksen</p>
            <div className="grid grid-cols-5 gap-3">
              {themes.map((t) => (
                <button
                  key={t.name}
                  onClick={() => {
                    setTheme(t.name);
                    setIsSettingsOpen(false);
                  }}
                  title={t.name}
                  className={`w-full h-8 rounded-full ${t.color} border-2 transition-all ${
                    theme === t.name
                      ? "border-white scale-110"
                      : "border-transparent hover:border-white/50"
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
