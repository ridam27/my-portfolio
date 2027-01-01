'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDownIcon,
  ArrowRightIcon,
  CheckIcon,
  CopyIcon,
} from '@/components/ui/Icons';
import styles from './WorkCta.module.scss';

gsap.registerPlugin(ScrollTrigger);

const EMAIL = 'ridamsatkar1@gmail.com';
const RESUME_SRC = '/images/ridam-resume.pdf';

const MODES = {
  freelance: {
    id: 'freelance',
    tab: 'Freelance project',
    watermark: 'SHIP.',
    headlineLead: 'Seen something that clicked? Let’s build yours ',
    headlineAccent: 'next.',
    copy: 'Custom websites, full-stack web apps, and visual systems built end to end without agency bloat or handoff friction.',
    points: ['Direct collaboration', 'Clear scope upfront', 'On-time delivery'],
    switchPrompt: 'Hiring for a team instead?',
    switchAction: 'Switch to full-time role',
    target: 'hire',
  },
  hire: {
    id: 'hire',
    tab: 'Full-time role',
    watermark: 'TEAM.',
    headlineLead: 'Building an ambitious team? I’m ready to ',
    headlineAccent: 'ship day one.',
    copy: 'Computer science engineer combining React, Next.js, Node.js, and PostgreSQL engineering with sharp interface craft.',
    points: ['B.Tech CSE · 8.92 CGPA', 'MERN & Next.js', 'PAN-INDIA / Remote'],
    switchPrompt: 'Have a project to build?',
    switchAction: 'Switch to freelance',
    target: 'freelance',
  },
};

export default function WorkCta() {
  const sectionRef = useRef(null);
  const copyTimerRef = useRef(null);

  const [mode, setMode] = useState('freelance');
  const [copied, setCopied] = useState(false);

  const current = MODES[mode];
  const isHire = mode === 'hire';

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('[data-wcta-stage]', {
        y: 44,
        opacity: 0,
        duration: 0.85,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 84%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      const input = document.createElement('textarea');
      input.value = EMAIL;
      input.setAttribute('readonly', '');
      input.style.position = 'fixed';
      input.style.opacity = '0';
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }

    setCopied(true);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="collaborate" ref={sectionRef} className={styles.section}>
      <div className={styles.inner}>
        <div
          data-wcta-stage
          data-cursor-theme="accent"
          className={`${styles.stage} ${isHire ? styles.isHire : ''}`}
        >
          {/* Giant shifting background watermark */}
          <span key={current.watermark} className={styles.watermark} aria-hidden="true">
            {current.watermark}
          </span>

          {/* Top Track Switcher */}
          <div className={styles.topRow}>
            <div className={styles.switcher} role="tablist" aria-label="Inquiry mode">
              <span
                className={`${styles.switchThumb} ${isHire ? styles.isRight : ''}`}
                aria-hidden="true"
              />
              <button
                type="button"
                role="tab"
                aria-selected={!isHire}
                onClick={() => setMode('freelance')}
                className={`${styles.switchBtn} ${!isHire ? styles.isActive : ''}`}
              >
                <span className={styles.switchNum}>01</span>
                <span>Freelance</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={isHire}
                onClick={() => setMode('hire')}
                className={`${styles.switchBtn} ${isHire ? styles.isActive : ''}`}
              >
                <span className={styles.switchNum}>02</span>
                <span>Full-time</span>
              </button>
            </div>

            <ul className={styles.pointRow} aria-label="Highlights">
              {current.points.map((pt) => (
                <li key={pt} className={styles.point}>
                  <span className={styles.pointDot} aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Center Morphing Statement + Actions */}
          <div key={mode} className={styles.body}>
            <h2 className={styles.headline}>
              {current.headlineLead}
              <span className={styles.headlineAccent}>
                {current.headlineAccent}
              </span>
            </h2>

            <p className={styles.copy}>{current.copy}</p>

            <div className={styles.actions}>
              {!isHire ? (
                <Link
                  href="/contact"
                  className={styles.primaryBtn}
                  data-cursor-label="TALK"
                >
                  <span>Start a project</span>
                  <span className={styles.primaryArrow} aria-hidden="true">
                    <span>
                      <ArrowRightIcon size={14} />
                    </span>
                    <span>
                      <ArrowRightIcon size={14} />
                    </span>
                  </span>
                </Link>
              ) : (
                <a
                  href={RESUME_SRC}
                  download="Ridam-Satkar-Resume.pdf"
                  className={styles.primaryBtn}
                  data-cursor-label="CV"
                >
                  <span>Download CV</span>
                  <span className={styles.primaryArrow} aria-hidden="true">
                    <span>
                      <ArrowDownIcon size={14} />
                    </span>
                    <span>
                      <ArrowDownIcon size={14} />
                    </span>
                  </span>
                </a>
              )}

              <button
                type="button"
                onClick={handleCopyEmail}
                className={`${styles.secondaryBtn} ${
                  copied ? styles.isCopied : ''
                }`}
                aria-label="Copy email address"
                data-cursor-label={copied ? 'DONE' : 'COPY'}
              >
                {copied ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
                <span>{copied ? 'Copied' : 'Copy email'}</span>
              </button>
            </div>
          </div>

          {/* Bottom Cross-Switch Prompt Bar */}
          <div className={styles.footerBar}>
            <span className={styles.footerPrompt}>{current.switchPrompt}</span>
            <button
              type="button"
              onClick={() => setMode(current.target)}
              className={styles.footerLink}
            >
              <span>{current.switchAction}</span>
              <ArrowRightIcon size={13} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
