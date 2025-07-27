import React, { useState, useEffect } from 'react';

const ScrollProgress: React.FC = () => {
  const [scroll, setScroll] = useState(0);

  const onScroll = () => {
    const Scrolled = document.documentElement.scrollTop;
    const MaxHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;
    const ScrollPercent = (Scrolled / MaxHeight) * 100;
    setScroll(ScrollPercent);
  };

  useEffect(() => {
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-1 z-50 pointer-events-none">
      <div
        style={{ width: `${scroll}%` }}
        className="h-full bg-gradient-to-r from-[rgb(var(--color-accent))] via-[rgb(var(--color-accent-secondary))] to-[rgb(var(--color-accent-tertiary))] transition-all duration-100 ease-linear"
      ></div>
    </div>
  );
};

export default ScrollProgress;