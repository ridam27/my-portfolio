'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ClarityIcon,
  PrecisionIcon,
  ResilienceIcon,
  SpeedIcon,
} from '@/components/ui/Icons';
import styles from './Standards.module.scss';

gsap.registerPlugin(ScrollTrigger);

const STANDARDS = [
  {
    num: '01',
    lead: 'Clarity.',
    rest: 'Every screen earns its place.',
    proof:
      'Visual hierarchy, calm spacing, and clear copy that guide visitors without making them guess.',
    Icon: ClarityIcon,
  },
  {
    num: '02',
    lead: 'Precision.',
    rest: 'Nothing lost between design and code.',
    proof:
      'Typography, motion, and responsive breakpoints built to honor the original vision on every screen.',
    Icon: PrecisionIcon,
  },
  {
    num: '03',
    lead: 'Resilience.',
    rest: 'Built to hold up when it counts.',
    proof:
      'Clean architecture, protected data, and dependable logic engineered to stay rock-solid as you grow.',
    Icon: ResilienceIcon,
  },
  {
    num: '04',
    lead: 'Speed.',
    rest: 'Fast enough to feel invisible.',
    proof:
      'A design is only finished when it loads in a blink and responds the instant you touch it.',
    Icon: SpeedIcon,
  },
];

export default function Standards() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('[data-std-head]', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.utils.toArray('[data-std-row]').forEach((row) => {
        const line = row.querySelector('[data-std-line]');
        const content = row.querySelectorAll('[data-std-reveal]');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: 'top 86%',
            once: true,
          },
        });

        if (line) {
          tl.from(line, {
            scaleX: 0,
            duration: 0.8,
            ease: 'power4.inOut',
          });
        }

        tl.from(
          content,
          {
            y: 26,
            opacity: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
          },
          0.12
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="standards" ref={sectionRef} className={styles.standards}>
      <div className={styles.inner}>
        {/* Section Header */}
        <div className={styles.headerGrid}>
          <h2 data-std-head className={styles.title}>
            Standards I never skip<span className={styles.titleDot}>.</span>
          </h2>

          <p data-std-head className={styles.subcopy}>
            Four promises every build has to earn before I put my name on it.
          </p>
        </div>

        {/* Numbered Principle Bands (01 / 04 – 04 / 04) */}
        <ol className={styles.list}>
          {STANDARDS.map(({ num, lead, rest, proof, Icon }) => (
            <li key={num} data-std-row className={styles.row}>
              <span data-std-line className={styles.rowRule} aria-hidden="true" />
              <span className={styles.rowAccentRule} aria-hidden="true" />

              <div className={styles.rowInner}>
                <div data-std-reveal className={styles.indexCol}>
                  <span className={styles.indexNum}>{num}</span>
                  <span className={styles.indexTotal}>/ 04</span>
                </div>

                <h3 data-std-reveal className={styles.principle}>
                  <span className={styles.principleLead}>{lead}</span> {rest}
                </h3>

                <p data-std-reveal className={styles.proof}>{proof}</p>

                <span className={styles.ghostIcon} aria-hidden="true">
                  <Icon className={styles.ghostSvg} />
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
