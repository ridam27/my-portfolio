'use client';

import { useCallback, useState } from 'react';
import Preloader from '@/components/motion/Preloader';
import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';

export default function PortfolioShell() {
  const [runId, setRunId] = useState(0);
  const [showPreloader, setShowPreloader] = useState(true);
  const [heroRevealed, setHeroRevealed] = useState(false);

  const handleRevealStart = useCallback(() => {
    setHeroRevealed(true);
  }, []);

  const handleComplete = useCallback(() => {
    setShowPreloader(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setHeroRevealed(false);
    setRunId((prev) => prev + 1);
    setShowPreloader(true);
  }, []);

  return (
    <>
      {showPreloader && (
        <Preloader
          key={runId}
          onRevealStart={handleRevealStart}
          onComplete={handleComplete}
        />
      )}

      <Navbar onReplayIntro={handleReplayIntro} />

      <main>
        <Hero
          isRevealed={heroRevealed}
          onReplayIntro={handleReplayIntro}
        />
      </main>
    </>
  );
}
