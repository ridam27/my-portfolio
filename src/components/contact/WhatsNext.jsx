'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './WhatsNext.module.scss';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    num: '01',
    title: 'I read it myself',
    copy: 'No bots, no auto-replies, no handoff to an account manager. I read your note personally and write back directly.',
    meta: 'Within 24 hours',
  },
  {
    num: '02',
    title: 'Quick alignment',
    copy: 'We sort out scope, priorities, and what success looks like — over email or a short call, whichever feels easier.',
    meta: 'Email or call',
  },
  {
    num: '03',
    title: 'Clear plan & start',
    copy: 'You receive an honest roadmap, realistic timeline, and exact next step before a single line of code moves.',
    meta: 'Zero guesswork',
  },
];

export default function WhatsNext() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 82%',
          once: true,
        },
      });

      tl.from('[data-wn-head]', {
        y: 30,
        opacity: 0,
        duration: 0.78,
        stagger: 0.1,
        ease: 'power4.out',
      }).from(
        '[data-wn-step]',
        {
          y: 30,
          opacity: 0,
          duration: 0.72,
          stagger: 0.1,
          ease: 'power3.out',
        },
        0.2
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="next" ref={sectionRef} className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.headerGrid}>
          <h2 data-wn-head className={styles.title}>
            What happens next<span className={styles.titleDot}>.</span>
          </h2>

          <p data-wn-head className={styles.subcopy}>
            Three straightforward steps from your first message to work
            actually moving.
          </p>
        </div>

        <ol className={styles.grid}>
          {STEPS.map((step) => (
            <li key={step.num} data-wn-step className={styles.card}>
              <span className={styles.accentBar} aria-hidden="true" />

              <div className={styles.cardTop}>
                <span className={styles.num}>{step.num}</span>
                <span className={styles.meta}>{step.meta}</span>
              </div>

              <div className={styles.cardBody}>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepCopy}>{step.copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
