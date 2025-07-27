import React, { useState, useCallback, useEffect } from 'react';
import { Sparkles, LoaderCircle } from 'lucide-react';
import Card from './Card';
import { generateInsights } from '../services/geminiService';
import { gsap } from 'gsap';

const AiInsightGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [insight, setInsight] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // GSAP Animation on Mount
  useEffect(() => {
    gsap.fromTo(
      '.ai-card',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' }
    );
    gsap.to('.ai-icon', {
      repeat: -1,
      yoyo: true,
      duration: 2,
      scale: 1.2,
      filter: 'drop-shadow(0 0 8px #00ffaa)',
      ease: 'power1.inOut'
    });
  }, []);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!prompt.trim()) return;

      setIsLoading(true);
      setError('');
      setInsight('');

      try {
        const result = await generateInsights(prompt);
        setInsight(result);
      } catch (err) {
        setError('⚠️ Gagal menghasilkan wawasan. Periksa API key dan coba lagi.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    },
    [prompt]
  );

  return (
    <Card
      icon={<Sparkles className="w-8 h-8 text-amber-400 neon-text ai-icon" />}
      title="Generator Wawasan AI"
      colSpan="lg:col-span-3"
      className="fade-in-smooth ai-card glass-card"
    >
      <p className="text-slate-400 mb-4 font-mono text-sm">
        Masukkan topik untuk menghasilkan ringkasan dan wawasan utama menggunakan Gemini AI
      </p>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row gap-4"
      >
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="cth: 'Tren terbaru AI multimodal 2025'"
          className="flex-grow bg-slate-800/40 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-accent))] transition-all"
          disabled={isLoading}
        />
        <button
          type="submit"
          className="flex items-center justify-center gap-2 btn-holo disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <LoaderCircle className="w-5 h-5 animate-spin" />
              Menghasilkan...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Hasilkan
            </>
          )}
        </button>
      </form>

      {error && (
        <div className="mt-4 p-4 bg-rose-500/10 border border-rose-500/50 text-rose-400 rounded-lg animate-pulse">
          {error}
        </div>
      )}

      {insight && (
        <div className="mt-6 p-6 bg-slate-900/70 rounded-lg border border-slate-700/50 backdrop-blur-sm hover:shadow-[0_0_30px_#00ffaa80] transition-all">
          <h4 className="text-lg font-bold text-white mb-2 neon-text">
            Wawasan yang Dihasilkan
          </h4>
          <p className="text-slate-300 whitespace-pre-wrap leading-relaxed">
            {insight}
          </p>
        </div>
      )}
    </Card>
  );
};

export default AiInsightGenerator;
