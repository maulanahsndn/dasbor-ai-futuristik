// ============================================
// LANDING PAGE
// ============================================

import { HeroSection } from '../components/landing/HeroSection';
import { FeaturesSection } from '../components/landing/FeaturesSection';

export const LandingPage = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <FeaturesSection />
      
      {/* Footer */}
      <footer className="relative py-12 px-6 bg-black border-t border-emerald-500/20">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400 mb-2">
            © 2025 Fashion Sales Admin System. All rights reserved.
          </p>
          <p className="text-sm text-gray-500">
            Built with React, TypeScript, Framer Motion, GSAP & Recharts
          </p>
        </div>
      </footer>
    </div>
  );
};
