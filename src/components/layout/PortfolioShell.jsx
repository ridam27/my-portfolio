'use client';

import { useCallback, useEffect, useState } from 'react';
import CustomCursor from '@/components/motion/CustomCursor';
import Preloader from '@/components/motion/Preloader';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Services from '@/components/sections/Services';
import Resume from '@/components/sections/Resume';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import FloatingNav from '@/components/layout/FloatingNav';
import Footer from '@/components/layout/Footer';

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

      <FloatingNav isReady={!showPreloader} />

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
        <Resume isReady={!showPreloader} />
        <Faq isReady={!showPreloader} />
        <Contact isReady={!showPreloader} />
      </main>

      <Footer isReady={!showPreloader} />
    </>
  );
}
