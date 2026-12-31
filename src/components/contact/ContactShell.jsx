'use client';

import { useEffect } from 'react';
import CustomCursor from '@/components/motion/CustomCursor';
import FloatingNav from '@/components/layout/FloatingNav';
import Footer from '@/components/layout/Footer';
import ContactHero from './ContactHero';
import WhatsNext from './WhatsNext';

export default function ContactShell() {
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
        <ContactHero />
        <WhatsNext />
      </main>

      <Footer isReady basePath="/" />
    </>
  );
}
