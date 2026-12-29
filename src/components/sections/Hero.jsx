'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './Hero.module.scss';

// Optimized WebP assets generated from public/images/ridam-portrait.png
const PORTRAIT_SRC = '/images/ridam-portrait.webp';
const AVATAR_SRC = '/images/ridam-avatar.webp';

// Resume PDF located in public/images/ridam-resume.pdf
const RESUME_SRC = '/images/ridam-resume.pdf';

const GRID_LINES = Array.from({ length: 8 }, (_, i) => i);

export default function Hero({ isRevealed }) {
  const heroRef = useRef(null);
  const stageRef = useRef(null);
  const portraitRigRef = useRef(null);
  const wordmarkRef = useRef(null);
  const glowRef = useRef(null);
  const stageGlowRef = useRef(null);
  const portraitImgRef = useRef(null);

  const [portraitLoaded, setPortraitLoaded] = useState(false);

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
      if (!isRevealed) {
        gsap.set('[data-hero-word]', { yPercent: 105, opacity: 0 });
        gsap.set('[data-hero-portrait]', { y: 46, opacity: 0, scale: 0.96 });
        gsap.set('[data-hero-fade]', { y: 20, opacity: 0 });
        return;
      }

      if (prefersReducedMotion) {
        gsap.set(
          ['[data-hero-word]', '[data-hero-portrait]', '[data-hero-fade]'],
          {
            yPercent: 0,
            y: 0,
            scale: 1,
            opacity: 1,
          }
        );
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.to('[data-hero-word]', {
        yPercent: 0,
        opacity: 1,
        duration: 0.95,
        stagger: 0.08,
      })
        .to(
          '[data-hero-portrait]',
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
          },
          0.12
        )
        .to(
          '[data-hero-fade]',
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.045,
            ease: 'power3.out',
          },
          0.18
        );
    }, hero);

    return () => ctx.revert();
  }, [isRevealed]);

  // Smooth cursor-following parallax + 3D tilt on portrait & background type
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

    if (!finePointer || reducedMotion) return undefined;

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

    const handleMove = (e) => {
      const rect = stage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      // Portrait follows cursor & gently tilts in 3D
      rigX(nx * 30);
      rigY(ny * 16);
      rigRotY(nx * 10);
      rigRotX(ny * -7);

      // Giant display wordmark glides subtly opposite for depth
      wordX(nx * -26);
      wordY(ny * -14);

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
      rigX(0);
      rigY(0);
      rigRotY(0);
      rigRotX(0);
      wordX(0);
      wordY(0);
      if (glow) {
        glow.style.setProperty('--glow-opacity', '0');
      }
      if (stageGlow) {
        stageGlow.style.setProperty('--stage-glow-opacity', '0');
      }
    };

    const handleEnter = () => {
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
        <div data-hero-fade className={styles.stageTop}>
          <a href="#top" className={styles.brandMark}>
            <span className={styles.brandAvatar}>
              {portraitLoaded ? (
                <img
                  src={AVATAR_SRC}
                  alt="Ridam Satkar avatar"
                  className={styles.brandAvatarImg}
                  decoding="async"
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

            {/* Editorial geometric silhouette placeholder until user drops their image */}
            <div
              className={`${styles.portraitPlaceholder} ${
                portraitLoaded ? styles.isHidden : ''
              }`}
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 420 520"
                fill="none"
                className={styles.silhouetteSvg}
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient
                    id="rsBustGrad"
                    x1="210"
                    y1="70"
                    x2="210"
                    y2="520"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#2A2A2A" />
                    <stop offset="55%" stopColor="#171717" />
                    <stop offset="100%" stopColor="#111111" />
                  </linearGradient>
                  <linearGradient
                    id="rsRimGrad"
                    x1="120"
                    y1="90"
                    x2="310"
                    y2="380"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#FF8A3D" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#FF5A1F" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M210 74C164 74 134 106 134 156C134 196 150 226 170 242L166 286L254 286L250 242C270 226 286 196 286 156C286 106 256 74 210 74Z"
                  fill="url(#rsBustGrad)"
                />
                <path
                  d="M42 520C54 416 98 346 152 308L168 274H252L268 308C322 346 366 416 378 520H42Z"
                  fill="url(#rsBustGrad)"
                />
                <path
                  d="M150 308L210 398L270 308"
                  stroke="#FF5A1F"
                  strokeWidth="2.5"
                  strokeOpacity="0.8"
                />
                <line
                  x1="210"
                  y1="398"
                  x2="210"
                  y2="520"
                  stroke="#383838"
                  strokeWidth="2"
                />
                <path
                  d="M140 144C144 102 172 78 210 78C248 78 276 102 280 144"
                  stroke="url(#rsRimGrad)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle
                  cx="210"
                  cy="168"
                  r="48"
                  stroke="#F4F1EA"
                  strokeOpacity="0.12"
                  strokeDasharray="4 6"
                />
                <text
                  x="210"
                  y="178"
                  textAnchor="middle"
                  fill="#F4F1EA"
                  fillOpacity="0.22"
                  fontSize="28"
                  fontWeight="700"
                  letterSpacing="-1"
                  fontFamily="sans-serif"
                >
                  RS
                </text>
              </svg>

              <span className={styles.placeholderTag}>
                <span className={styles.placeholderDot} />
                <span>public/images/ridam-portrait.png</span>
              </span>
            </div>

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
        <div data-hero-fade className={styles.stageBottom}>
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
                ↗
              </span>
            </a>

            <a href="#contact" className={styles.ctaGhost}>
              Get in touch
            </a>
          </div>
        </div>
      </div>

      {/* ── RIGHT WARM WHITE EDITORIAL RAIL ── */}
      <aside className={styles.rail}>
        <nav data-hero-fade className={styles.railNav} aria-label="Primary">
          <div className={styles.navLinks}>
            <a href="#work" className={styles.navLink}>
              Work
            </a>
            <a href="#about" className={styles.navLink}>
              About
            </a>
            <a href="#services" className={styles.navLink}>
              Services
            </a>
            <a href="#contact" className={styles.navLink}>
              Contact
            </a>
          </div>
        </nav>

        <div data-hero-fade className={styles.intro}>
          <h1 className={styles.introHeading}>
            Hi, I&apos;m <span className={styles.introAccent}>Ridam</span>. I
            engineer <span className={styles.introAccent}>sharp softwares</span>,
            build fast web experiences, and design bold visuals.
          </h1>
        </div>

        <div data-hero-fade className={styles.dossier}>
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
              ↓
            </span>
          </a>

          <div className={styles.availability}>
            <span className={styles.availStatus}>
              <span className={styles.availDot} aria-hidden="true" />
              <span>Available for freelance</span>
            </span>
          </div>
        </div>
      </aside>
    </section>
  );
}
