'use client';

import { useCallback, useState } from 'react';
import CustomCursor from '@/components/motion/CustomCursor';
import Preloader from '@/components/motion/Preloader';
import Hero from '@/components/sections/Hero';

export default function PortfolioShell() {
  const [showPreloader, setShowPreloader] = useState(true);
  const [heroRevealed, setHeroRevealed] = useState(false);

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
      </main>
    </>
  );
}
