'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ArrowDownIcon } from '@/components/ui/Icons';
import { isCoarseInput, subscribeGyro } from '@/lib/gyro';
import { toggleMobileMenu, useMobileMenuOpen } from '@/lib/mobileMenu';
import { PROJECT_CATEGORIES, PROJECTS } from '@/data/projects';
import styles from './WorkHero.module.scss';

const AVATAR_SRC = '/images/ridam-avatar.webp';

const DISCIPLINE_COUNT = PROJECT_CATEGORIES.length - 1;
const pad2 = (n) => (n < 10 ? `0${n}` : String(n));

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/#services', label: 'Services' },
  { href: '/contact', label: 'Contact' },
];

export default function WorkHero() {
  const heroRef = useRef(null);
  const surfaceRef = useRef(null);
  const xrayRef = useRef(null);

  const [avatarOk, setAvatarOk] = useState(true);
  const menuOpen = useMobileMenuOpen();

  // Crisp mount choreography
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power4.out', force3D: true },
      });

      tl.from('[data-wh-top]', {
        y: -16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
      })
        .from(
          '[data-wh-word]',
          {
            y: 66,
            opacity: 0,
            duration: 0.92,
            stagger: 0.1,
            clearProps: 'transform',
          },
          0.08
        )
        .from(
          '[data-wh-rule]',
          {
            scaleX: 0,
            duration: 0.85,
            ease: 'power4.inOut',
          },
          0.26
        )
        .from(
          '[data-wh-meta]',
          {
            y: 22,
            opacity: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
          },
          0.32
        );
    }, hero);

    return () => ctx.revert();
  }, []);

  // Full-canvas Signal Orange polarity-inversion X-Ray lens
  // Cursor on desktop, shared gyroscope on mobile/tablet, plus 1-tap full toggle
  useEffect(() => {
    const surface = surfaceRef.current;
    const xray = xrayRef.current;
    if (!surface || !xray) return undefined;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion) return undefined;

    const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

    const pos = { x: surface.offsetWidth * 0.5, y: surface.offsetHeight * 0.48, r: 0 };
    const syncClip = () => {
      xray.style.clipPath = `circle(${pos.r}px at ${pos.x}px ${pos.y}px)`;
    };

    const xTo = gsap.quickTo(pos, 'x', {
      duration: 0.28,
      ease: 'power3.out',
      onUpdate: syncClip,
    });
    const yTo = gsap.quickTo(pos, 'y', {
      duration: 0.28,
      ease: 'power3.out',
      onUpdate: syncClip,
    });
    const rTo = gsap.quickTo(pos, 'r', {
      duration: 0.46,
      ease: 'power3.out',
      onUpdate: syncClip,
    });

    const finePointer = window.matchMedia('(pointer: fine)').matches;

    const getHoverRadius = () =>
      finePointer
        ? Math.min(280, Math.max(135, surface.offsetWidth * 0.19))
        : Math.min(76, Math.max(54, surface.offsetWidth * 0.17));

    const cleanups = [];

    if (finePointer) {
      const local = (e) => {
        const r = surface.getBoundingClientRect();
        return { x: e.clientX - r.left, y: e.clientY - r.top };
      };

      const onEnter = (e) => {
        const p = local(e);
        pos.x = p.x;
        pos.y = p.y;
        syncClip();
        rTo(getHoverRadius());
      };

      const onMove = (e) => {
        const p = local(e);
        xTo(p.x);
        yTo(p.y);
        if (pos.r < 5) rTo(getHoverRadius());
      };

      const onLeave = () => rTo(0);

      surface.addEventListener('pointerenter', onEnter);
      surface.addEventListener('pointermove', onMove, { passive: true });
      surface.addEventListener('pointerleave', onLeave);

      cleanups.push(() => {
        surface.removeEventListener('pointerenter', onEnter);
        surface.removeEventListener('pointermove', onMove);
        surface.removeEventListener('pointerleave', onLeave);
      });
    }

    if (isCoarseInput()) {
      let inView = true;
      let baseGamma = null;
      let baseBeta = null;

      // Lock the resting orange dot directly onto the center of the actual title
      const titleEl = surface.querySelector('h1');
      const getRestCenter = () => {
        if (!titleEl) {
          return { x: surface.offsetWidth * 0.5, y: surface.offsetHeight * 0.34 };
        }
        const sRect = surface.getBoundingClientRect();
        const tRect = titleEl.getBoundingClientRect();
        return {
          x: tRect.left - sRect.left + tRect.width * 0.5,
          y: tRect.top - sRect.top + tRect.height * 0.5,
        };
      };

      const rest = getRestCenter();
      pos.x = rest.x;
      pos.y = rest.y;
      pos.r = getHoverRadius();
      syncClip();

      const resetCal = () => {
        baseGamma = null;
        baseBeta = null;
      };

      const unsubscribe = subscribeGyro((e) => {
        if (!inView || surface.offsetWidth === 0) return;
        if (typeof e.gamma !== 'number' || typeof e.beta !== 'number') return;

        if (baseGamma === null || baseBeta === null) {
          baseGamma = e.gamma;
          baseBeta = e.beta;
        }

        const nx = clamp(e.gamma - baseGamma, -18, 18) / 36;
        const ny = clamp(e.beta - baseBeta, -14, 14) / 28;
        const c = getRestCenter();
        const lx = c.x + nx * surface.offsetWidth * 0.8;
        const ly = c.y + ny * surface.offsetHeight * (window.innerWidth < 768 ? 0.16 : 0.45);

        xTo(lx);
        yTo(ly);
        rTo(getHoverRadius());
      });

      const viewObserver =
        typeof IntersectionObserver !== 'undefined'
          ? new IntersectionObserver(
              ([entry]) => {
                inView = entry.isIntersecting;
                if (!inView) {
                  resetCal();
                  rTo(0);
                }
              },
              { threshold: 0.1 }
            )
          : null;

      if (viewObserver) viewObserver.observe(surface);
      window.addEventListener('orientationchange', resetCal);

      cleanups.push(() => {
        if (viewObserver) viewObserver.disconnect();
        unsubscribe();
        window.removeEventListener('orientationchange', resetCal);
      });
    }

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <section
      id="top"
      ref={heroRef}
      className={styles.hero}
      data-cursor-theme="accent"
    >
      <div
        ref={surfaceRef}
        className={styles.surface}
        data-cursor-label="INVERT"
      >
        {/* ── BASE LAYER: Matte Carbon Poster ── */}
        <div className={styles.stageBase}>
          <div className={styles.typeCenter}>
            <h1 className={styles.bigTitle}>
              <span data-wh-word className={styles.wordLine}>
                BUILT TO LAST<span className={styles.dot}>.</span>
              </span>
            </h1>
          </div>
        </div>

        {/* ── X-RAY LAYER: High-Contrast Signal Orange Poster Inversion ── */}
        <div ref={xrayRef} className={styles.xrayLayer} aria-hidden="true">
          <div className={styles.xrayInner}>
            <div className={styles.stampRow}>
              <span>DESIGNED</span>
              <span className={styles.stampDot} />
              <span>ENGINEERED</span>
              <span className={styles.stampDot} />
              <span>SHIPPED</span>
            </div>

            <div className={styles.typeCenter}>
              <div className={styles.bigTitleInvert}>
                <span className={styles.wordLine}>
                  BUILT TO LAST<span className={styles.invertDot}>.</span>
                </span>
              </div>
            </div>

            <div className={styles.stampRow}>
              <span>ZERO TEMPLATES</span>
              <span className={styles.stampDot} />
              <span>END TO END</span>
              <span className={styles.stampDot} />
              <span>CUSTOM CODE</span>
            </div>
          </div>
        </div>

        {/* ── PERSISTENT FOREGROUND CHROME ── */}
        <div className={styles.inner}>
          <div className={styles.topBar}>
            <Link href="/" data-wh-top className={styles.brandMark}>
              <span className={styles.avatar}>
                {avatarOk ? (
                  <img
                    src={AVATAR_SRC}
                    alt="Ridam Satkar"
                    className={styles.avatarImg}
                    decoding="async"
                    onError={() => setAvatarOk(false)}
                  />
                ) : (
                  'RS'
                )}
              </span>
              <span className={styles.brandName}>Ridam Satkar</span>
            </Link>

            <nav
              data-wh-top
              className={styles.navPill}
              aria-label="Work navigation"
            >
              {NAV_LINKS.map((link) => (
                <Link key={link.href} href={link.href} className={styles.navLink}>
                  {link.label}
                </Link>
              ))}
            </nav>

            <button
              type="button"
              onClick={(e) => toggleMobileMenu(e.currentTarget)}
              data-wh-top
              className={`${styles.menuToggle} ${menuOpen ? styles.isHidden : ''}`}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="global-mobile-menu"
            >
              <span className={styles.menuLine} aria-hidden="true" />
              <span className={styles.menuLine} aria-hidden="true" />
            </button>
          </div>

          <div className={styles.bottomBar}>
            <span data-wh-rule className={styles.rule} aria-hidden="true" />

            <p data-wh-meta className={styles.lead}>
              Full-stack builds, visual systems, and interactive interfaces
              shipped end to end.
            </p>

            <div data-wh-meta className={styles.actions}>
              <dl className={styles.stats}>
                <div className={styles.stat}>
                  <dt>Builds</dt>
                  <dd>{pad2(PROJECTS.length)}</dd>
                </div>
                <div className={styles.stat}>
                  <dt>Disciplines</dt>
                  <dd>{pad2(DISCIPLINE_COUNT)}</dd>
                </div>
              </dl>

              <a
                href="#archive"
                className={styles.exploreBtn}
                data-cursor-label="SCROLL"
              >
                <span>Explore archive</span>
                <span className={styles.exploreArrow} aria-hidden="true">
                  <span>
                    <ArrowDownIcon size={14} />
                  </span>
                  <span>
                    <ArrowDownIcon size={14} />
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
