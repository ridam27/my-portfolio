'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDownIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
} from '@/components/ui/Icons';
import styles from './AboutCta.module.scss';

gsap.registerPlugin(ScrollTrigger);

const EMAIL = 'ridamsatkar1@gmail.com';
const RESUME_SRC = '/images/ridam-resume.pdf';

const STACK_NOTES = ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'B.Tech ’27'];

export default function AboutCta() {
  const sectionRef = useRef(null);
  const timerRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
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
      gsap.from('[data-dual-card]', {
        y: 38,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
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

  const handleCopy = async () => {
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
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="work-together" ref={sectionRef} className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.dualGrid}>
          {/* Part 01: Freelance & Client Builds (Signal Orange) */}
          <article
            data-dual-card
            data-cursor-theme="accent"
            className={`${styles.card} ${styles.freelanceCard}`}
          >
            <span className={styles.watermarkDark} aria-hidden="true">
              BUILD.
            </span>

            <div className={styles.cardBody}>
              <h2 className={styles.headline}>
                Have a product to shape? Let&rsquo;s ship your{' '}
                <span className={styles.accentCarbon}>next build.</span>
              </h2>

              <p className={styles.copyLight}>
                For founders, startups, and teams looking for end-to-end design
                and production engineering on a freelance basis.
              </p>
            </div>

            <div className={styles.cardFooter}>
              <span className={styles.ruleLight} aria-hidden="true" />

              <div className={styles.actions}>
                <a
                  href={`mailto:${EMAIL}?subject=Freelance%20Project%20Inquiry`}
                  className={styles.btnCarbon}
                  data-cursor-label="MAIL"
                >
                  <span>Start a project</span>
                  <span className={styles.arrowOrange} aria-hidden="true">
                    <span>
                      <ArrowRightIcon size={14} />
                    </span>
                    <span>
                      <ArrowRightIcon size={14} />
                    </span>
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className={`${styles.copyBtn} ${copied ? styles.isCopied : ''}`}
                  aria-label="Copy email address"
                  data-cursor-label={copied ? 'DONE' : 'COPY'}
                >
                  {copied ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
                  <span>{copied ? 'Copied' : 'Copy email'}</span>
                </button>
              </div>
            </div>
          </article>

          {/* Part 02: Full-Time Full-Stack Role (Matte Carbon Dot-Grid) */}
          <article
            data-dual-card
            data-cursor-theme="accent"
            className={`${styles.card} ${styles.roleCard}`}
          >
            <span className={styles.watermarkLight} aria-hidden="true">
              HIRE.
            </span>

            <div className={styles.cardBody}>
              <h2 className={styles.headline}>
                Hiring engineers? I&rsquo;m open to a{' '}
                <span className={styles.accentOrange}>full-time role.</span>
              </h2>

              <p className={styles.copyMuted}>
                Seeking full-stack development opportunities to build fast,
                reliable web platforms from database schema to polished UI.
              </p>

              <ul className={styles.stackList} aria-label="Core stack">
                {STACK_NOTES.map((item) => (
                  <li key={item} className={styles.stackItem}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.cardFooter}>
              <span className={styles.ruleDark} aria-hidden="true" />

              <div className={styles.actions}>
                <a
                  href={RESUME_SRC}
                  download="Ridam-Satkar-Resume.pdf"
                  className={styles.btnOrange}
                  data-cursor-label="CV"
                >
                  <span>Download resume</span>
                  <span className={styles.arrowPaper} aria-hidden="true">
                    <span>
                      <ArrowDownIcon size={14} />
                    </span>
                    <span>
                      <ArrowDownIcon size={14} />
                    </span>
                  </span>
                </a>

                <a
                  href={RESUME_SRC}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.viewLink}
                  data-cursor-label="VIEW"
                >
                  <span>View in browser</span>
                  <ArrowUpRightIcon size={13} />
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
