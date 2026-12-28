'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import styles from './Hero.module.scss';

const DISCIPLINES = [
  { num: '01', title: 'Engineer', desc: 'Architecture & scalable systems' },
  { num: '02', title: 'Developer', desc: 'Interactive web & creative code' },
  { num: '03', title: 'Graphic Designer', desc: 'Identity, type & visual direction' },
  { num: '04', title: 'Freelancer', desc: 'Partnering on bold digital products' },
];

const GRID_COLS = Array.from({ length: 12 }, (_, i) => i);

export default function Hero({ isRevealed, onReplayIntro }) {
  const heroRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const ctx = gsap.context(() => {
      if (!isRevealed) {
        gsap.set('[data-hero-line]', { yPercent: 108, opacity: 0 });
        gsap.set('[data-hero-fade]', { y: 20, opacity: 0 });
        return;
      }

      if (prefersReducedMotion) {
        gsap.set(['[data-hero-line]', '[data-hero-fade]'], {
          yPercent: 0,
          y: 0,
          opacity: 1,
        });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.to('[data-hero-line]', {
        yPercent: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.1,
      }).to(
        '[data-hero-fade]',
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.06,
          ease: 'power3.out',
        },
        0.22
      );
    }, hero);

    return () => ctx.revert();
  }, [isRevealed]);

  return (
    <section id="top" ref={heroRef} className={styles.hero}>
      <div className={styles.gridBackdrop} aria-hidden="true">
        {GRID_COLS.map((col) => (
          <span key={col} className={styles.gridColumn} />
        ))}
      </div>

      <div data-hero-fade className={styles.topMeta}>
        <span className={styles.badge}>
          <span className={styles.badgeDot} aria-hidden="true" />
          <span>Available for freelance projects</span>
        </span>
        <span className={styles.badge}>Portfolio — Edition 2026</span>
      </div>

      <div className={styles.main}>
        <div className={styles.titleBlock}>
          <div className={styles.titleMask}>
            <h1 data-hero-line className={styles.title}>
              Ridam
            </h1>
          </div>
          <div className={styles.titleMask}>
            <div data-hero-line className={styles.title}>
              Satkar<span className={styles.titleAccent}>.</span>
            </div>
          </div>
        </div>

        <div className={styles.aside}>
          <p data-hero-fade className={styles.lead}>
            <span className={styles.leadStrong}>
              Engineer, developer &amp; graphic designer
            </span>{' '}
            crafting sharp digital products, expressive interfaces, and
            purposeful brand visuals.
          </p>

          <div data-hero-fade className={styles.actions}>
            <a href="#work" className={styles.primaryCta}>
              <span>Explore Work</span>
              <span aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              onClick={onReplayIntro}
              className={styles.secondaryCta}
            >
              <span>Replay Intro</span>
            </button>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        {DISCIPLINES.map((item) => (
          <div key={item.num} data-hero-fade className={styles.roleCard}>
            <span className={styles.roleNumber}>{item.num}</span>
            <span className={styles.roleTitle}>{item.title}</span>
            <span className={styles.roleDesc}>{item.desc}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
