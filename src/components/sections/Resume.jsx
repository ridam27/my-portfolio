'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRightIcon } from '@/components/ui/Icons';
import styles from './Resume.module.scss';

gsap.registerPlugin(ScrollTrigger);

const RESUME_SRC = '/images/ridam-resume.pdf';

const TIMELINE = [
  {
    category: 'Experience',
    period: '8 Jun 2026 – 25 Dec 2026',
    title: 'Software Developer Intern',
    org: 'Cojag Smart Tech Pvt. Ltd., Nagpur',
    copy: 'Built and maintained full-stack MERN web applications and real-time 3D WebGIS platforms across IoT, AI/ML, and drone systems.',
  },
  {
    category: 'Education',
    period: '2023 – 2027',
    title: 'B.Tech in Computer Science & Engineering',
    org: 'G H Raisoni University, Amravati',
    metrics: ['CGPA: 8.92'],
  },
  {
    category: 'Schooling',
    period: '2019 – 2022',
    title: 'Jawahar Navodaya Vidyalaya, Wardha (CBSE)',
    metrics: ['Class XII: 86%', 'Class X: 93%'],
  },
];

export default function Resume({ isReady = true }) {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);
  const spineRef = useRef(null);

  useEffect(() => {
    if (!isReady) return undefined;
    ScrollTrigger.refresh();
    return undefined;
  }, [isReady]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      if (spineRef.current) {
        gsap.set(spineRef.current, { scaleY: 1 });
      }
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-resume-head]', {
        y: 38,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from('[data-resume-card]', {
        y: 44,
        opacity: 0,
        duration: 0.9,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '[data-resume-card]',
          start: 'top 84%',
          once: true,
        },
      });

      // Scroll-scrubbed vertical Signal Orange spine down the timeline
      gsap.to(spineRef.current, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: timelineRef.current,
          start: 'top 76%',
          end: 'bottom 68%',
          scrub: 0.45,
        },
      });

      gsap.from('[data-resume-entry]', {
        x: 24,
        opacity: 0,
        duration: 0.72,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: timelineRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="resume" ref={sectionRef} className={styles.resume}>
      <div className={styles.inner}>
        {/* Section Header */}
        <div className={styles.headerGrid}>
          <div data-resume-head>
            <h2 className={styles.title}>
              My r&eacute;sum&eacute;<span className={styles.titleAccent}>.</span>
            </h2>
          </div>

          <p data-resume-head className={styles.subcopy}>
            The short version: my current role, engineering foundation, and the
            tools I build with.
          </p>
        </div>

        {/* Main Asymmetric Layout */}
        <div className={styles.layout}>
          {/* Left Sticky Dark Dossier Card */}
          <div className={styles.cardWrap}>
            <div
              data-resume-card
              data-cursor-theme="accent"
              className={styles.card}
            >
              <span className={styles.cardMark} aria-hidden="true">
                RS<span>.</span>
              </span>

              <div className={styles.cardTop}>
                <span className={styles.cardName}>Ridam Satkar</span>
                <span className={styles.location}>
                  <span className={styles.locationDot} aria-hidden="true" />
                  <span>Nagpur, India</span>
                </span>
              </div>

              <p className={styles.cardStatement}>
                Designer and software engineer crafting{' '}
                <span className={styles.cardStatementAccent}>
                  thoughtful interfaces
                </span>{' '}
                and resilient full-stack applications end to end.
              </p>

              <div className={styles.cardActions}>
                <a
                  href={RESUME_SRC}
                  download="Ridam-Satkar-Resume.pdf"
                  className={styles.btnPrimary}
                  data-cursor-label="CV"
                >
                  <span>Download CV</span>
                  <span className={styles.btnArrow} aria-hidden="true">
                    <span>
                      <ArrowRightIcon size={14} />
                    </span>
                    <span>
                      <ArrowRightIcon size={14} />
                    </span>
                  </span>
                </a>

                <a
                  href={RESUME_SRC}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.btnSecondary}
                >
                  View in browser
                </a>
              </div>
            </div>
          </div>

          {/* Right Timeline Spine */}
          <div className={styles.rightCol}>
            <div ref={timelineRef} className={styles.timelineWrap}>
              <div className={styles.spineTrack} aria-hidden="true">
                <span ref={spineRef} className={styles.spineFill} />
              </div>

              <ol className={styles.timeline}>
                {TIMELINE.map((item) => (
                  <li
                    key={item.category}
                    data-resume-entry
                    className={styles.entry}
                  >
                    <span className={styles.nodeDot} aria-hidden="true" />

                    <div className={styles.entryMeta}>
                      <span className={styles.entryCategory}>
                        {item.category}
                      </span>
                      <span className={styles.entryPeriod}>{item.period}</span>
                    </div>

                    <h3 className={styles.entryTitle}>{item.title}</h3>

                    {item.org && <p className={styles.entryOrg}>{item.org}</p>}

                    {item.copy && (
                      <p className={styles.entryCopy}>{item.copy}</p>
                    )}

                    {item.metrics && (
                      <div className={styles.metricRow}>
                        {item.metrics.map((metric) => (
                          <span key={metric} className={styles.metricPill}>
                            {metric}
                          </span>
                        ))}
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
