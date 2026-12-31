'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import {
  ArrowDownIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
} from '@/components/ui/Icons';
import { subscribeGyro } from '@/lib/gyro';
import styles from './AboutHero.module.scss';

const PORTRAIT_SRC = '/images/ridam-portrait.webp';
const AVATAR_SRC = '/images/ridam-avatar.webp';
const RESUME_SRC = '/images/ridam-resume.pdf';
const TITLE_CHARS = 'ABOUT.'.split('');

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/#work', label: 'Work' },
  { href: '/#services', label: 'Services' },
  { href: '/#contact', label: 'Contact' },
];

const FACTS = [
  { label: 'Location', value: 'Nagpur, IN' },
  { label: 'Degree', value: 'B.Tech CSE' },
  { label: 'CGPA', value: '8.92 / 10' },
];

export default function AboutHero() {
  const heroRef = useRef(null);
  const titleWrapRef = useRef(null);
  const charRefs = useRef([]);
  const slabRef = useRef(null);
  const portraitRigRef = useRef(null);
  const echoBackRef = useRef(null);
  const echoFrontRef = useRef(null);
  const portraitImgRef = useRef(null);

  const [avatarOk, setAvatarOk] = useState(true);
  const [portraitOk, setPortraitOk] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Lock body scroll while mobile drawer is open; auto-close on Escape or tablet/desktop resize
  useEffect(() => {
    if (!menuOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const tabletMq = window.matchMedia('(min-width: 768px)');
    const handleKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const handleResize = (e) => {
      if (e.matches) setMenuOpen(false);
    };

    window.addEventListener('keydown', handleKey);
    tabletMq.addEventListener('change', handleResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
      tabletMq.removeEventListener('change', handleResize);
    };
  }, [menuOpen]);

  useEffect(() => {
    const img = portraitImgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setPortraitOk(true);
    }
  }, []);

  // Crisp mount choreography (no clipping masks so hover lift never slices text)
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

      tl.from('[data-ah-top]', {
        y: -16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
      })
        .from(
          '[data-ah-slab]',
          {
            y: 44,
            opacity: 0,
            duration: 0.85,
            stagger: 0.1,
          },
          0.05
        )
        .from(
          '[data-ah-char]',
          {
            y: 54,
            opacity: 0,
            duration: 0.78,
            stagger: 0.045,
            clearProps: 'transform',
          },
          0.16
        )
        .from(
          '[data-ah-copy]',
          {
            y: 22,
            opacity: 0,
            duration: 0.65,
            stagger: 0.07,
            ease: 'power3.out',
          },
          0.32
        )
        .from(
          '[data-ah-portrait]',
          {
            y: 64,
            scale: 0.96,
            opacity: 0,
            duration: 0.95,
            clearProps: 'transform',
          },
          0.22
        );
    }, hero);

    return () => ctx.revert();
  }, []);

  // Kinetic elastic wave across ABOUT. letters on desktop cursor hover
  useEffect(() => {
    const wrap = titleWrapRef.current;
    if (!wrap) return undefined;

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (!finePointer || reducedMotion) return undefined;

    const items = charRefs.current
      .filter(Boolean)
      .map((el) => ({
        el,
        y: gsap.quickTo(el, 'y', { duration: 0.34, ease: 'power3.out' }),
        sy: gsap.quickTo(el, 'scaleY', { duration: 0.34, ease: 'power3.out' }),
        sx: gsap.quickTo(el, 'scaleX', { duration: 0.34, ease: 'power3.out' }),
      }));

    const handleMove = (e) => {
      const radius = Math.max(150, wrap.offsetWidth * 0.28);
      items.forEach(({ el, y, sy, sx }) => {
        const r = el.getBoundingClientRect();
        const dist = Math.abs(r.left + r.width / 2 - e.clientX);
        if (dist < radius) {
          const p = (1 - dist / radius) ** 2;
          y(-p * 18);
          sy(1 + p * 0.14);
          sx(1 - p * 0.05);
          el.classList.toggle(styles.isHot, p > 0.32);
        } else {
          y(0);
          sy(1);
          sx(1);
          el.classList.remove(styles.isHot);
        }
      });
    };

    const handleLeave = () => {
      items.forEach(({ el, y, sy, sx }) => {
        y(0);
        sy(1);
        sx(1);
        el.classList.remove(styles.isHot);
      });
    };

    wrap.addEventListener('pointermove', handleMove, { passive: true });
    wrap.addEventListener('pointerleave', handleLeave);

    return () => {
      wrap.removeEventListener('pointermove', handleMove);
      wrap.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  // 3D depth fan: full-color portrait + 2 masked silhouette echo layers
  // Cursor on desktop, gyroscope on mobile/tablet
  useEffect(() => {
    const hero = heroRef.current;
    const slab = slabRef.current;
    const rig = portraitRigRef.current;
    const echoBack = echoBackRef.current;
    const echoFront = echoFrontRef.current;
    if (!hero || !slab || !rig || !echoBack || !echoFront) return undefined;

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const coarsePointer =
      window.matchMedia('(pointer: coarse)').matches ||
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion) return undefined;

    const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

    const rigX = gsap.quickTo(rig, 'x', { duration: 0.45, ease: 'power3.out' });
    const rigY = gsap.quickTo(rig, 'y', { duration: 0.45, ease: 'power3.out' });
    const rigRotY = gsap.quickTo(rig, 'rotationY', {
      duration: 0.52,
      ease: 'power3.out',
    });
    const rigRotX = gsap.quickTo(rig, 'rotationX', {
      duration: 0.52,
      ease: 'power3.out',
    });

    const backX = gsap.quickTo(echoBack, 'x', {
      duration: 0.68,
      ease: 'power3.out',
    });
    const backY = gsap.quickTo(echoBack, 'y', {
      duration: 0.68,
      ease: 'power3.out',
    });

    const frontX = gsap.quickTo(echoFront, 'x', {
      duration: 0.58,
      ease: 'power3.out',
    });
    const frontY = gsap.quickTo(echoFront, 'y', {
      duration: 0.58,
      ease: 'power3.out',
    });

    const applyDepth = (nx, ny) => {
      rigX(nx * 24);
      rigY(ny * 14);
      rigRotY(nx * 13);
      rigRotX(ny * -9);
      // Masked echoes fan apart behind the portrait like a kinetic screenprint
      frontX(-18 + nx * -36);
      frontY(ny * -16);
      backX(18 + nx * -58);
      backY(ny * -24);
    };

    const resetDepth = () => {
      rigX(0);
      rigY(0);
      rigRotY(0);
      rigRotX(0);
      frontX(-18);
      frontY(0);
      backX(18);
      backY(0);
    };

    resetDepth();

    const cleanups = [];

    if (finePointer) {
      const handleMove = (e) => {
        const r = slab.getBoundingClientRect();
        const nx = clamp((e.clientX - r.left) / r.width - 0.5, -0.5, 0.5);
        const ny = clamp((e.clientY - r.top) / r.height - 0.5, -0.5, 0.5);
        applyDepth(nx, ny);
      };

      slab.addEventListener('pointermove', handleMove, { passive: true });
      slab.addEventListener('pointerleave', resetDepth);
      cleanups.push(() => {
        slab.removeEventListener('pointermove', handleMove);
        slab.removeEventListener('pointerleave', resetDepth);
      });
    }

    if (coarsePointer) {
      let inView = true;
      let baseGamma = null;
      let baseBeta = null;

      const resetCal = () => {
        baseGamma = null;
        baseBeta = null;
      };

      const unsubscribe = subscribeGyro((e) => {
        if (!inView) return;
        if (typeof e.gamma !== 'number' || typeof e.beta !== 'number') return;
        if (baseGamma === null || baseBeta === null) {
          baseGamma = e.gamma;
          baseBeta = e.beta;
        }
        const nx = clamp(e.gamma - baseGamma, -20, 20) / 40;
        const ny = clamp(e.beta - baseBeta, -16, 16) / 32;
        applyDepth(nx * 0.95, ny * 0.95);
      });

      const viewObserver =
        typeof IntersectionObserver !== 'undefined'
          ? new IntersectionObserver(
              ([entry]) => {
                inView = entry.isIntersecting;
                if (!inView) resetCal();
              },
              { threshold: 0.1 }
            )
          : null;

      if (viewObserver) viewObserver.observe(hero);
      window.addEventListener('orientationchange', resetCal);

      cleanups.push(() => {
        if (viewObserver) viewObserver.disconnect();
        unsubscribe();
        window.removeEventListener('orientationchange', resetCal);
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <section id="top" ref={heroRef} className={styles.hero}>
      <div className={styles.frame}>
        {/* Slim Top Navigation Bar inside 100svh */}
        <div className={styles.topBar}>
          <Link href="/" data-ah-top className={styles.brandMark}>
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
            data-ah-top
            className={styles.navPill}
            aria-label="About navigation"
          >
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className={styles.navLink}>
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            data-ah-top
            className={`${styles.menuToggle} ${menuOpen ? styles.isOpen : ''}`}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="about-mobile-drawer"
          >
            <span className={styles.menuLine} aria-hidden="true" />
            <span className={styles.menuLine} aria-hidden="true" />
          </button>
        </div>

        {/* Modular 2-Slab Poster locked inside remaining viewport height */}
        <div className={styles.grid}>
          {/* LEFT: Matte Carbon Typography Slab */}
          <div
            data-ah-slab
            className={styles.carbonSlab}
            data-cursor-theme="accent"
          >
            <div ref={titleWrapRef} className={styles.titleBlock}>
              <h1 className={styles.bigTitle}>
                {TITLE_CHARS.map((char, idx) => (
                  <span
                    key={`${char}-${idx}`}
                    ref={(el) => {
                      charRefs.current[idx] = el;
                    }}
                    data-ah-char
                    className={`${styles.char} ${
                      char === '.' ? styles.charDot : ''
                    }`}
                  >
                    {char}
                  </span>
                ))}
              </h1>

              <p data-ah-copy className={styles.tagline}>
                I turn raw ideas into{' '}
                <span className={styles.accent}>sharp interfaces</span> and
                dependable software &mdash; pixels and production code under one
                roof.
              </p>
            </div>

            <div className={styles.carbonBottom}>
              <div data-ah-copy className={styles.actions}>
                <a
                  href="#standards"
                  className={styles.ctaStandards}
                  data-cursor-label="READ"
                >
                  <span>My standards</span>
                  <span className={styles.ctaArrow} aria-hidden="true">
                    <span>
                      <ArrowDownIcon size={14} />
                    </span>
                    <span>
                      <ArrowDownIcon size={14} />
                    </span>
                  </span>
                </a>

                <Link
                  href="/#contact"
                  className={styles.ctaProject}
                  data-cursor-label="TALK"
                >
                  <span>Start a project</span>
                  <span className={styles.projectArrow} aria-hidden="true">
                    <span>
                      <ArrowRightIcon size={14} />
                    </span>
                    <span>
                      <ArrowRightIcon size={14} />
                    </span>
                  </span>
                </Link>
              </div>

              <dl data-ah-copy className={styles.facts}>
                {FACTS.map((fact) => (
                  <div key={fact.label} className={styles.factItem}>
                    <dt className={styles.factLabel}>{fact.label}</dt>
                    <dd className={styles.factValue}>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* RIGHT: Signal Orange Portrait Slab + Kinetic Screenprint Echo Stack */}
          <div
            ref={slabRef}
            data-ah-slab
            className={styles.portraitSlab}
            data-cursor-theme="accent"
            data-cursor-label="MOVE"
          >
            {/* Layered silhouette echoes masked to the exact portrait contour */}
            <div
              ref={echoBackRef}
              className={`${styles.echoLayer} ${styles.echoCarbon}`}
              style={
                portraitOk
                  ? {
                      maskImage: `url(${PORTRAIT_SRC})`,
                      WebkitMaskImage: `url(${PORTRAIT_SRC})`,
                    }
                  : undefined
              }
              aria-hidden="true"
            />
            <div
              ref={echoFrontRef}
              className={`${styles.echoLayer} ${styles.echoPaper}`}
              style={
                portraitOk
                  ? {
                      maskImage: `url(${PORTRAIT_SRC})`,
                      WebkitMaskImage: `url(${PORTRAIT_SRC})`,
                    }
                  : undefined
              }
              aria-hidden="true"
            />

            {/* Foreground 3D Tilting Full-Color Cutout Portrait */}
            <div className={styles.portraitPerspective}>
              <div
                ref={portraitRigRef}
                data-ah-portrait
                className={styles.portraitRig}
              >
                <img
                  ref={portraitImgRef}
                  src={PORTRAIT_SRC}
                  alt="Ridam Satkar"
                  decoding="async"
                  fetchPriority="high"
                  className={`${styles.portraitImg} ${
                    portraitOk ? styles.isLoaded : ''
                  }`}
                  onLoad={() => setPortraitOk(true)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Mobile Fullscreen Navigation Drawer */}
      <div
        id="about-mobile-drawer"
        className={`${styles.mobileMenu} ${menuOpen ? styles.isOpen : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className={styles.mobileMenuTop}>
          <span className={styles.mobileMenuBrand}>Ridam Satkar</span>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className={`${styles.menuToggle} ${styles.isOpen}`}
            aria-label="Close navigation menu"
          >
            <span className={styles.menuLine} aria-hidden="true" />
            <span className={styles.menuLine} aria-hidden="true" />
          </button>
        </div>

        <nav className={styles.mobileMenuLinks} aria-label="Mobile navigation">
          {NAV_LINKS.map((link, idx) => (
            <Link
              key={link.href}
              href={link.href}
              className={styles.mobileMenuLink}
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? 0 : -1}
            >
              <span className={styles.mobileMenuNum}>0{idx + 1}</span>
              <span>{link.label}</span>
              <span className={styles.mobileMenuArrow} aria-hidden="true">
                <ArrowUpRightIcon size={22} />
              </span>
            </Link>
          ))}
        </nav>

        <div className={styles.mobileMenuFooter}>
          <a
            href={RESUME_SRC}
            download="Ridam-Satkar-Resume.pdf"
            className={styles.mobileMenuCv}
            onClick={() => setMenuOpen(false)}
            tabIndex={menuOpen ? 0 : -1}
          >
            <span>Download CV</span>
            <span className={styles.cvArrow} aria-hidden="true">
              <span>
                <ArrowDownIcon size={14} />
              </span>
              <span>
                <ArrowDownIcon size={14} />
              </span>
            </span>
          </a>

          <span className={styles.mobileMenuAvail}>
            <span className={styles.availDot} aria-hidden="true" />
            <span>Available for work</span>
          </span>
        </div>
      </div>
    </section>
  );
}
