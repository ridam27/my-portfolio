'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDownIcon, ArrowUpRightIcon } from '@/components/ui/Icons';
import styles from './Hero.module.scss';

// Optimized WebP assets generated from public/images/ridam-portrait.png
const PORTRAIT_SRC = '/images/ridam-portrait.webp';
const AVATAR_SRC = '/images/ridam-avatar.webp';

// Resume PDF located in public/images/ridam-resume.pdf
const RESUME_SRC = '/images/ridam-resume.pdf';

const GRID_LINES = Array.from({ length: 8 }, (_, i) => i);

const NAV_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
];

export default function Hero({ isRevealed }) {
  const heroRef = useRef(null);
  const stageRef = useRef(null);
  const portraitRigRef = useRef(null);
  const wordmarkRef = useRef(null);
  const glowRef = useRef(null);
  const stageGlowRef = useRef(null);
  const portraitImgRef = useRef(null);
  const canTiltRef = useRef(false);

  const [portraitLoaded, setPortraitLoaded] = useState(false);
  const [avatarLoaded, setAvatarLoaded] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  // Close mobile menu on Escape or desktop resize, and lock body scroll while open
  useEffect(() => {
    if (!menuOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const desktopMq = window.matchMedia('(min-width: 1024px)');
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const handleMediaChange = (e) => {
      if (e.matches) setMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    desktopMq.addEventListener('change', handleMediaChange);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      desktopMq.removeEventListener('change', handleMediaChange);
    };
  }, [menuOpen]);

  // Handle cached portrait image if it finished loading before hydration
  useEffect(() => {
    const img = portraitImgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setPortraitLoaded(true);
    }
  }, []);

  // Reveal choreography synced with Preloader exit
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const ctx = gsap.context(() => {
      const stageUi = '[data-hero-stage-ui]';
      const railPanel = '[data-hero-rail]';
      const railItems = '[data-hero-rail-item]';

      if (!isRevealed) {
        canTiltRef.current = false;
        gsap.set('[data-hero-word]', { yPercent: 115, opacity: 0 });
        gsap.set('[data-hero-portrait]', { y: 95, opacity: 0, scale: 0.96 });
        gsap.set(stageUi, { y: 26, opacity: 0 });
        gsap.set(railPanel, { xPercent: 108, opacity: 0 });
        gsap.set(railItems, { x: 96, opacity: 0 });
        return;
      }

      if (prefersReducedMotion) {
        canTiltRef.current = true;
        gsap.set(
          ['[data-hero-word]', '[data-hero-portrait]', stageUi, railPanel, railItems],
          {
            yPercent: 0,
            xPercent: 0,
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
          }
        );
        return;
      }

      const tl = gsap.timeline({
        defaults: { ease: 'power4.out', force3D: true },
      });

      // Use explicit fromTo so ctx.revert() on the isRevealed=false effect
      // never resets starting positions to 0 and skips the animation.
      tl.fromTo(
        '[data-hero-portrait]',
        { y: 130, scale: 0.95, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 1.05,
          immediateRender: true,
          onComplete: () => {
            canTiltRef.current = true;
          },
        },
        0
      )
        .fromTo(
          '[data-hero-word]',
          { yPercent: 115, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.95,
            immediateRender: true,
          },
          0.08
        )
        .fromTo(
          stageUi,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.08,
            ease: 'power3.out',
            immediateRender: true,
          },
          0.22
        )
        // Curved white sidebar drags in from the right edge inward
        .fromTo(
          railPanel,
          { xPercent: 108, opacity: 0 },
          {
            xPercent: 0,
            opacity: 1,
            duration: 0.92,
            immediateRender: true,
          },
          0.32
        )
        // Elements inside the sidebar trail in from the right edge after it
        .fromTo(
          railItems,
          { x: 96, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.12,
            immediateRender: true,
          },
          0.54
        );
    }, hero);

    return () => ctx.revert();
  }, [isRevealed]);

  // Smooth depth parallax + 3D tilt: cursor on desktop, gyroscope on mobile/tablet
  useEffect(() => {
    const stage = stageRef.current;
    const rig = portraitRigRef.current;
    const wordmark = wordmarkRef.current;
    const glow = glowRef.current;
    const stageGlow = stageGlowRef.current;

    if (!stage || !rig || !wordmark) return undefined;

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reducedMotion) return undefined;

    const rigX = gsap.quickTo(rig, 'x', { duration: 0.55, ease: 'power3.out' });
    const rigY = gsap.quickTo(rig, 'y', { duration: 0.55, ease: 'power3.out' });
    const rigRotY = gsap.quickTo(rig, 'rotationY', {
      duration: 0.6,
      ease: 'power3.out',
    });
    const rigRotX = gsap.quickTo(rig, 'rotationX', {
      duration: 0.6,
      ease: 'power3.out',
    });

    const wordX = gsap.quickTo(wordmark, 'x', {
      duration: 0.85,
      ease: 'power3.out',
    });
    const wordY = gsap.quickTo(wordmark, 'y', {
      duration: 0.85,
      ease: 'power3.out',
    });

    const clamp = (val, min, max) => Math.min(max, Math.max(min, val));

    const applyDepth = (nx, ny, strength = 1) => {
      rigX(nx * 30 * strength);
      rigY(ny * 16 * strength);
      rigRotY(nx * 10 * strength);
      rigRotX(ny * -7 * strength);

      // Giant display wordmark glides subtly opposite for layered depth
      wordX(nx * -26 * strength);
      wordY(ny * -14 * strength);
    };

    // ── Desktop: Cursor-following tilt + rim glow ──
    if (finePointer) {
      const handleMove = (e) => {
        if (!canTiltRef.current) return;

        const rect = stage.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;

        applyDepth(nx, ny, 1);

        if (glow) {
          const rigRect = rig.getBoundingClientRect();
          const gx = ((e.clientX - rigRect.left) / rigRect.width) * 100;
          const gy = ((e.clientY - rigRect.top) / rigRect.height) * 100;
          glow.style.setProperty('--glow-x', `${gx}%`);
          glow.style.setProperty('--glow-y', `${gy}%`);
          glow.style.setProperty('--glow-opacity', '1');
        }

        if (stageGlow) {
          stageGlow.style.setProperty('--glow-x', `${(nx + 0.5) * 100}%`);
          stageGlow.style.setProperty('--glow-y', `${(ny + 0.5) * 100}%`);
          stageGlow.style.setProperty('--stage-glow-opacity', '1');
        }
      };

      const handleLeave = () => {
        applyDepth(0, 0, 1);
        if (glow) {
          glow.style.setProperty('--glow-opacity', '0');
        }
        if (stageGlow) {
          stageGlow.style.setProperty('--stage-glow-opacity', '0');
        }
      };

      const handleEnter = () => {
        if (!canTiltRef.current) return;
        if (glow) {
          glow.style.setProperty('--glow-opacity', '1');
        }
        if (stageGlow) {
          stageGlow.style.setProperty('--stage-glow-opacity', '1');
        }
      };

      stage.addEventListener('pointerenter', handleEnter);
      stage.addEventListener('pointermove', handleMove, { passive: true });
      stage.addEventListener('pointerleave', handleLeave);

      return () => {
        stage.removeEventListener('pointerenter', handleEnter);
        stage.removeEventListener('pointermove', handleMove);
        stage.removeEventListener('pointerleave', handleLeave);
      };
    }

    // ── Mobile / Tablet: Gyroscope (DeviceOrientation) depth parallax ──
    if (typeof window.DeviceOrientationEvent === 'undefined') {
      return undefined;
    }

    let baseGamma = null;
    let baseBeta = null;
    let gyroListening = false;

    const handleOrientation = (e) => {
      if (!canTiltRef.current) return;
      if (typeof e.gamma !== 'number' || typeof e.beta !== 'number') return;

      // Auto-calibrate to the user's natural resting hold angle
      if (baseGamma === null || baseBeta === null) {
        baseGamma = e.gamma;
        baseBeta = e.beta;
      }

      const deltaGamma = clamp(e.gamma - baseGamma, -22, 22);
      const deltaBeta = clamp(e.beta - baseBeta, -18, 18);

      // Normalize to roughly -0.5..0.5 matching the cursor math
      const nx = deltaGamma / 44;
      const ny = deltaBeta / 36;

      applyDepth(nx, ny, 0.85);

      if (glow) {
        glow.style.setProperty('--glow-x', `${(nx + 0.5) * 100}%`);
        glow.style.setProperty('--glow-y', `${(ny + 0.5) * 100}%`);
        glow.style.setProperty('--glow-opacity', '0.85');
      }

      if (stageGlow) {
        stageGlow.style.setProperty('--glow-x', `${(nx + 0.5) * 100}%`);
        stageGlow.style.setProperty('--glow-y', `${(ny + 0.5) * 100}%`);
        stageGlow.style.setProperty('--stage-glow-opacity', '0.8');
      }
    };

    const resetCalibration = () => {
      baseGamma = null;
      baseBeta = null;
    };

    const startGyro = () => {
      if (gyroListening) return;
      gyroListening = true;
      window.addEventListener('deviceorientation', handleOrientation, {
        passive: true,
      });
      window.addEventListener('orientationchange', resetCalibration);
    };

    const needsPermission =
      typeof window.DeviceOrientationEvent.requestPermission === 'function';

    const handleFirstTap = async () => {
      try {
        const result = await window.DeviceOrientationEvent.requestPermission();
        if (result === 'granted') {
          startGyro();
        }
      } catch {
        // Silently ignore if dismissed or unsupported on this origin
      }
    };

    if (needsPermission) {
      // iOS Safari 13+ requires permission inside a user gesture
      stage.addEventListener('pointerdown', handleFirstTap, { once: true });
    } else {
      startGyro();
    }

    return () => {
      stage.removeEventListener('pointerdown', handleFirstTap);
      if (gyroListening) {
        window.removeEventListener('deviceorientation', handleOrientation);
        window.removeEventListener('orientationchange', resetCalibration);
      }
    };
  }, []);

  return (
    <section id="top" ref={heroRef} className={styles.hero}>
      {/* ── LEFT / MAIN SIGNAL ORANGE STAGE ── */}
      <div
        ref={stageRef}
        className={styles.stage}
        data-cursor-theme="accent"
      >
        <div className={styles.stageGrid} aria-hidden="true">
          {GRID_LINES.map((idx) => (
            <span key={idx} className={styles.stageGridLine} />
          ))}
        </div>

        <div className={styles.grain} aria-hidden="true" />

        {/* Top Bar inside Orange Stage */}
        <div data-hero-stage-ui className={styles.stageTop}>
          <a href="#top" className={styles.brandMark}>
            <span className={styles.brandAvatar}>
              {avatarLoaded ? (
                <img
                  src={AVATAR_SRC}
                  alt="Ridam Satkar avatar"
                  className={styles.brandAvatarImg}
                  decoding="async"
                  onError={() => setAvatarLoaded(false)}
                />
              ) : (
                'RS'
              )}
            </span>
            <span className={styles.brandText}>
              <span className={styles.brandName}>Ridam Satkar</span>
            </span>
          </a>

          <span className={styles.stageTopMeta}>
            <span className={styles.stageTopDot} aria-hidden="true" />
            <span>ENG · DEV · GFX · FRL</span>
          </span>

          {/* 2-line hamburger menu toggle for mobile & tablet */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`${styles.menuToggle} ${
              menuOpen ? styles.isOpen : ''
            }`}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
          >
            <span className={styles.menuLine} aria-hidden="true" />
            <span className={styles.menuLine} aria-hidden="true" />
          </button>
        </div>

        {/* Soft warm yellow ambient circular glow behind RIDAM & portrait */}
        <div className={styles.bgLight} aria-hidden="true" />

        {/* Unclipped cursor-following glow across the full orange stage */}
        <div ref={stageGlowRef} className={styles.stageGlow} aria-hidden="true" />

        {/* Giant Counter-Parallax Wordmark behind Portrait */}
        <div
          ref={wordmarkRef}
          className={styles.wordmarkLayer}
          aria-hidden="true"
        >
          <div className={styles.bigWordMask}>
            <span data-hero-word className={styles.bigWord}>
              RIDAM
            </span>
          </div>
        </div>

        {/* Foreground Interactive Portrait (Cursor Follow + 3D Tilt) */}
        <div className={styles.portraitPerspective}>
          <div
            ref={portraitRigRef}
            data-hero-portrait
            data-cursor-label="MOVE"
            className={styles.portraitRig}
          >
            {/* Real portrait image — optimized WebP for crisp 60fps rendering */}
            <img
              ref={portraitImgRef}
              src={PORTRAIT_SRC}
              alt="Ridam Satkar — Engineer, Developer, Graphic Designer"
              decoding="async"
              fetchPriority="high"
              className={`${styles.portraitImg} ${
                portraitLoaded ? styles.isLoaded : ''
              }`}
              onLoad={() => setPortraitLoaded(true)}
              onError={() => setPortraitLoaded(false)}
            />

            <div
              ref={glowRef}
              className={`${styles.portraitGlow} ${
                portraitLoaded ? styles.isMasked : ''
              }`}
              style={
                portraitLoaded
                  ? {
                      maskImage: `url(${PORTRAIT_SRC})`,
                      WebkitMaskImage: `url(${PORTRAIT_SRC})`,
                    }
                  : undefined
              }
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Bottom-left Role & CTAs */}
        <div data-hero-stage-ui className={styles.stageBottom}>
          <span className={styles.roleLine}>
            <span className={styles.roleDash} aria-hidden="true" />
            <span>Engineer · Developer · Designer</span>
          </span>

          <div className={styles.stageActions}>
            <a
              href="#work"
              data-cursor-label="VIEW"
              className={styles.ctaPrimary}
            >
              <span>View my work</span>
              <span className={styles.ctaArrow} aria-hidden="true">
                <span>
                  <ArrowUpRightIcon size={15} />
                </span>
                <span>
                  <ArrowUpRightIcon size={15} />
                </span>
              </span>
            </a>

            <a href="#contact" className={styles.ctaGhost}>
              Get in touch
            </a>
          </div>
        </div>
      </div>

      {/* ── RIGHT WARM WHITE EDITORIAL RAIL ── */}
      <aside data-hero-rail className={styles.rail}>
        <nav data-hero-rail-item className={styles.railNav} aria-label="Primary">
          <div className={styles.navLinks}>
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className={styles.navLink}>
                {link.label}
              </a>
            ))}
          </div>
        </nav>

        <div data-hero-rail-item className={styles.intro}>
          <h1 className={styles.introHeading}>
            Hi, I&apos;m <span className={styles.introAccent}>Ridam</span>.
            <br className={styles.mobileBreak} /> I engineer{' '}
            <span className={styles.introAccent}>sharp softwares</span>,
            <br className={styles.mobileBreak} /> build fast web experiences,
            <br className={styles.mobileBreak} /> and design bold visuals.
          </h1>
        </div>

        <div data-hero-rail-item className={styles.dossier}>
          <span className={styles.dossierLabel}>Résumé</span>

          <div className={styles.dossierInfo}>
            <span className={styles.dossierName}>Ridam Satkar</span>
            <span className={styles.dossierRole}>
              Engineer · Developer · Graphic Designer
            </span>
          </div>

          <a
            href={RESUME_SRC}
            download="Ridam-Satkar-Resume.pdf"
            className={styles.cvButton}
            data-cursor-label="CV"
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

          <div className={styles.availability}>
            <span className={styles.availStatus}>
              <span className={styles.availDot} aria-hidden="true" />
              <span>Available for work</span>
            </span>
          </div>
        </div>
      </aside>

      {/* ── MOBILE & TABLET NAVIGATION DRAWER ── */}
      <div
        id="mobile-nav-drawer"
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
            <a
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
            </a>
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
