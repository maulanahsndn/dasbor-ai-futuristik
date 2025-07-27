import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import LoadingScreen from "./components/LoadingScreen";
import CinematicBackground from "./components/CinematicBackground";
import AiInsightGenerator from "./components/AiInsightGenerator";
import Chart from "./components/Chart";
import Card from "./components/Card";
import SalesTracker from "./components/SalesTracker";
import ScrollProgress from "./components/ScrollProgress";
import ExportActions from "./components/ExportActions";
import { BarChartBig, Bot, CodeXml, Layers3 } from "lucide-react";
import { chartData, samplePrompts } from "./constants";

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  // Simulasi loading cinematic
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <div className="bg-slate-950 text-slate-200 min-h-screen font-sans overflow-x-hidden">
      {/* Background Cinematic */}
     <CinematicBackground src="/bg.jpg (2).png" />


      {/* Header */}
      <Header />

      {/* Scroll Progress */}
      <ScrollProgress />

      <main className="relative z-10 p-4 sm:p-6 md:p-8 lg:p-12">
        <div className="max-w-7xl mx-auto px-2 sm:px-4">
          {/* Spacer Hero */}
          <div className="h-32 md:h-48"></div>

          {/* BAGIAN YANG DI-EXPORT */}
          <div
            id="export-area"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {/* Sales Tracker */}
            <SalesTracker />

            {/* AI Insight Generator */}
            <div className="md:col-span-2 lg:col-span-3">
              <AiInsightGenerator />
            </div>

            {/* Chart */}
            <Card
              id="dashboard"
              className="scroll-mt-24"
              icon={
                <BarChartBig className="w-8 h-8 text-[rgb(var(--color-accent))]" />
              }
              title="Visualisasi Data Real-time"
              colSpan="lg:col-span-2"
            >
              <p className="text-slate-400 mb-4 font-mono text-sm">
                Metrik kinerja langsung yang dirender dengan Recharts.
              </p>
              <div className="h-72 w-full">
                <Chart data={chartData} />
              </div>
            </Card>

            {/* Prompt AI */}
            <Card
              icon={
                <Bot className="w-8 h-8 text-[rgb(var(--color-accent-secondary))]" />
              }
              title="Saran Berbasis AI"
            >
              <p className="text-slate-400 mb-4 font-mono text-sm">
                Contoh prompt untuk dicoba dengan Generator Wawasan AI di atas.
              </p>
              <div className="space-y-3">
                {samplePrompts.map((prompt, index) => (
                  <div
                    key={index}
                    className="p-3 bg-slate-800/50 rounded-lg border border-slate-700/50 hover:bg-slate-800 transition-colors"
                  >
                    <p className="text-slate-300 text-sm">{prompt.title}</p>
                    <p className="text-xs text-slate-500">
                      {prompt.description}
                    </p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Komponen Sinematik */}
            <Card
              icon={
                <CodeXml className="w-8 h-8 text-[rgb(var(--color-accent-tertiary))]" />
              }
              title="Komponen UI Sinematik"
            >
              <p className="text-slate-400 mb-4 font-mono text-sm">
                Dibangun dengan sistem desain futuristik terinspirasi glassmorphism & neon.
              </p>
              <div className="p-4 bg-slate-900 rounded-lg border border-slate-700">
                <h4 className="font-bold text-white">Kartu Glassmorphism</h4>
                <p className="text-sm text-slate-400 mt-1">
                  Contoh komponen bersarang dengan kedalaman visual modern.
                </p>
              </div>
            </Card>

            {/* Grid Modular */}
            <Card
              icon={<Layers3 className="w-8 h-8 text-indigo-400" />}
              title="Tata Letak Grid Modular"
              colSpan="lg:col-span-2"
            >
              <p className="text-slate-400 mb-4 font-mono text-sm">
                Struktur grid responsif dan futuristik untuk semua layar.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="h-24 bg-gradient-to-br from-[rgba(var(--color-accent),0.2)] to-transparent rounded-lg border border-[rgba(var(--color-accent),0.3)] flex items-center justify-center">
                  <p className="font-mono text-sm text-[rgb(var(--color-accent))]">
                    Modul A
                  </p>
                </div>
                <div className="h-24 bg-gradient-to-br from-[rgba(var(--color-accent-secondary),0.2)] to-transparent rounded-lg border border-[rgba(var(--color-accent-secondary),0.3)] flex items-center justify-center">
                  <p className="font-mono text-sm text-[rgb(var(--color-accent-secondary))]">
                    Modul B
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Floating ExportActions */}
          <ExportActions targetId="export-area" />

          {/* Footer */}
          <footer className="text-center mt-24 pb-8">
            <p className="text-slate-500 font-mono text-sm">
              © 2025. MaulanaHsndn
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default App;
