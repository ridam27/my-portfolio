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

// Module-level flag: only play the full intro preloader on a fresh page load,
// not when returning to Home via the orange page-transition shutter.
let hasPlayedIntro = false;

export default function PortfolioShell() {
  const shouldSkipIntro = () =>
    hasPlayedIntro || (typeof window !== 'undefined' && Boolean(window.__rsSkipIntro));

  const [showPreloader, setShowPreloader] = useState(() => !shouldSkipIntro());
  const [heroRevealed, setHeroRevealed] = useState(() => shouldSkipIntro());

  // Always start fresh at the top on reload (unless navigating to a section hash)
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, []);

  const handleRevealStart = useCallback(() => {
    setHeroRevealed(true);
  }, []);

  const handleComplete = useCallback(() => {
    hasPlayedIntro = true;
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
