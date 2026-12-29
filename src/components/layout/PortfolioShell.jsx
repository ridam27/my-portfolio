'use client';

import { useCallback, useEffect, useState } from 'react';
import CustomCursor from '@/components/motion/CustomCursor';
import Preloader from '@/components/motion/Preloader';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Services from '@/components/sections/Services';

export default function PortfolioShell() {
  const [showPreloader, setShowPreloader] = useState(true);
  const [heroRevealed, setHeroRevealed] = useState(false);

  // Always start fresh at the top on reload (especially on mobile browsers)
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  const handleRevealStart = useCallback(() => {
    setHeroRevealed(true);
  }, []);

  const handleComplete = useCallback(() => {
    setShowPreloader(false);
  }, []);

  return (
    <>
      <CustomCursor />

      {showPreloader && (
        <Preloader
          onRevealStart={handleRevealStart}
          onComplete={handleComplete}
        />
      )}

      <main>
        <Hero isRevealed={heroRevealed} />
        <About isReady={!showPreloader} />
        <Services isReady={!showPreloader} />
      </main>
    </>
  );
}
