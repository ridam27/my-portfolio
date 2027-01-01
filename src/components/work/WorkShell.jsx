'use client';

import { useEffect } from 'react';
import CustomCursor from '@/components/motion/CustomCursor';
import FloatingNav from '@/components/layout/FloatingNav';
import Footer from '@/components/layout/Footer';
import WorkHero from './WorkHero';
import ProjectArchive from './ProjectArchive';
import WorkCta from './WorkCta';

export default function WorkShell() {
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
        <WorkHero />
        <ProjectArchive />
        <WorkCta />
      </main>

      <Footer isReady basePath="/" />
    </>
  );
}
