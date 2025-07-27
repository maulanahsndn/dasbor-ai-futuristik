import React, { useRef, useEffect } from 'react';
import { useTheme } from './ThemeProvider';

interface Particle {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  color: string;
}

const themeColors: Record<string, string[]> = {
    black: ['#34d399', '#22d3ee', '#f43f5e', '#a78bfa'],
    red: ['#f87171', '#fb923c', '#f43f5e', '#fca5a5'],
    emerald: ['#34d399', '#4ade80', '#86efac', '#10b981'],
    yellow: ['#facc15', '#fbbf24', '#f59e0b', '#d97706'],
    orange: ['#fb923c', '#f97316', '#ea580c', '#ffedd5'],
};


const ParticleBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    const particles: Particle[] = [];
    const particleCount = 70;
    const colors = themeColors[theme] || themeColors.black;

    const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };

    const createParticles = () => {
        particles.length = 0; // Clear existing particles
        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 1.5 + 0.5,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                color: colors[Math.floor(Math.random() * colors.length)],
            });
        }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        const particleColor = p.color;
        ctx.fillStyle = particleColor;
        ctx.fill();
        
        ctx.shadowBlur = 8;
        ctx.shadowColor = particleColor;
      });
      ctx.shadowBlur = 0; // Reset shadow blur

      animationFrameId = requestAnimationFrame(animate);
    };
    
    window.addEventListener('resize', () => {
        resizeCanvas();
        createParticles();
    });

    resizeCanvas();
    createParticles();
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]); // Rerun effect when theme changes

  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full z-0 pointer-events-none" />;
};

export default ParticleBackground;