'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LeetCodeIcon,
  LinkedInIcon,
} from '@/components/ui/Icons';
import styles from './Contact.module.scss';

gsap.registerPlugin(ScrollTrigger);

const EMAIL = 'ridamsatkar1@gmail.com';

// Replace with your exact profile URLs
const PROFILES = [
  { name: 'GitHub', href: 'https://github.com/', Icon: GitHubIcon },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/', Icon: LinkedInIcon },
  { name: 'LeetCode', href: 'https://leetcode.com/', Icon: LeetCodeIcon },
];

function getNagpurClock() {
  const now = new Date();
  const timeParts = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).formatToParts(now);

  const hour = timeParts.find((p) => p.type === 'hour')?.value || '--';
  const minute = timeParts.find((p) => p.type === 'minute')?.value || '--';
  const dayPeriod = (
    timeParts.find((p) => p.type === 'dayPeriod')?.value || ''
  ).toUpperCase();

  const dateLabel = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    day: '2-digit',
    month: 'short',
  })
    .format(now)
    .toUpperCase();

  const hour24 = Number(
    new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      hour12: false,
    }).format(now)
  );

  let vibe = 'Available now';
  if (hour24 >= 6 && hour24 < 12) vibe = 'Morning in Nagpur';
  else if (hour24 >= 12 && hour24 < 17) vibe = 'Afternoon in Nagpur';
  else if (hour24 >= 17 && hour24 < 21) vibe = 'Evening in Nagpur';
  else vibe = 'Late night in Nagpur';

  return { hour, minute, dayPeriod, dateLabel, vibe };
}

export default function Contact({ isReady = true }) {
  const sectionRef = useRef(null);
  const copyTimerRef = useRef(null);

  const [clock, setClock] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isReady) return undefined;
    ScrollTrigger.refresh();
    return undefined;
  }, [isReady]);

  // Live Nagpur (IST) studio clock rendered client-side to avoid hydration mismatch
  useEffect(() => {
    setClock(getNagpurClock());
    const id = window.setInterval(() => {
      setClock(getNagpurClock());
    }, 15000);

    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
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
      gsap.from('[data-contact-card]', {
        y: 32,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 82%',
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
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2200);
  };

  return (
    <section id="contact" ref={sectionRef} className={styles.contact}>
      <div className={styles.inner}>
        <div className={styles.bento}>
          {/* Main Left Card (65%): Big two-tone invitation */}
          <div
            data-contact-card
            data-cursor-theme="accent"
            className={`${styles.card} ${styles.mainCard}`}
          >
            <div className={styles.mainCopy}>
              <h2 className={styles.headline}>
                Got an idea on your mind? Let&rsquo;s bring it into{' '}
                <span className={styles.headlineDark}>my corner.</span>
              </h2>
              <p className={styles.subcopy}>
                No formal brief or polished deck needed. Send over a rough
                sketch, a half-written note, or just say hello&mdash;I read and
                reply to every message myself.
              </p>
            </div>

            <div className={styles.mainFooter}>
              <a
                href={`mailto:${EMAIL}`}
                className={styles.ctaPrimary}
                data-cursor-label="MAIL"
              >
                <span>Start a conversation</span>
                <span className={styles.ctaArrow} aria-hidden="true">
                  <span>
                    <ArrowRightIcon size={15} />
                  </span>
                  <span>
                    <ArrowRightIcon size={15} />
                  </span>
                </span>
              </a>

              <span className={styles.signoff}>&mdash; Ridam Satkar</span>
            </div>
          </div>

          {/* Top-Right Card (35%): Live Studio Dispatch Card */}
          <div
            data-contact-card
            data-cursor-theme="accent"
            className={`${styles.card} ${styles.statusCard}`}
          >
            <div className={styles.statusHeader}>
              <span className={styles.statusPill}>
                <span className={styles.statusDot} aria-hidden="true" />
                <span>Open for work</span>
              </span>
              <span className={styles.clockMeta}>
                {clock ? clock.dateLabel : 'IST'}
              </span>
            </div>

            <div className={styles.clockHero}>
              <div className={styles.clockDigits} aria-live="off">
                <span>{clock ? clock.hour : '--'}</span>
                <span className={styles.clockColon}>:</span>
                <span>{clock ? clock.minute : '--'}</span>
                <span className={styles.clockPeriod}>
                  {clock ? clock.dayPeriod : 'IST'}
                </span>
              </div>
              <span className={styles.clockVibe}>
                {clock ? clock.vibe : 'Nagpur, India'} &middot; Working worldwide
              </span>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              className={`${styles.emailBtn} ${
                copied ? styles.isCopied : ''
              }`}
              aria-label="Copy email address"
              data-cursor-label={copied ? 'DONE' : 'COPY'}
            >
              <span className={styles.emailText}>{EMAIL}</span>
              <span className={styles.copyBadge}>
                {copied ? (
                  <>
                    <CheckIcon size={13} />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <CopyIcon size={13} />
                    <span>Copy</span>
                  </>
                )}
              </span>
            </button>
          </div>

          {/* Bottom-Right Card (35%): 3-Tile Social Icon Dock */}
          <div data-contact-card className={styles.socialDock}>
            {PROFILES.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialTile}
                aria-label={name}
                data-cursor-label="OPEN"
              >
                <div className={styles.tileTop}>
                  <span className={styles.tileIconWrap} aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <span className={styles.tileArrow} aria-hidden="true">
                    <ArrowUpRightIcon size={14} />
                  </span>
                </div>
                <span className={styles.tileName}>{name}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
