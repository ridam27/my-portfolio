'use client';

import { useEffect } from 'react';
import CustomCursor from '@/components/motion/CustomCursor';
import FloatingNav from '@/components/layout/FloatingNav';
import Footer from '@/components/layout/Footer';
import AboutHero from './AboutHero';
import Standards from './Standards';
import AboutCta from './AboutCta';

export default function AboutShell() {
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <CustomCursor />
      <FloatingNav isReady basePath="/" />

      <main>
        <AboutHero />
        <Standards />
        <AboutCta />
      </main>

      <Footer isReady basePath="/" />
    </>
  );
}
