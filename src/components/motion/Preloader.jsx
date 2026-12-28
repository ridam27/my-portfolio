'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './Preloader.module.scss';

const ROLES = [
  { index: '01', label: 'ENGINEER' },
  { index: '02', label: 'DEVELOPER' },
  { index: '03', label: 'GRAPHIC DESIGNER' },
  { index: '04', label: 'FREELANCER' },
];

const FIRST_NAME = 'RIDAM';
const LAST_NAME = 'SATKAR';

const GRID_COLUMNS = Array.from({ length: 12 }, (_, i) => i);
const SHUTTER_PANELS = Array.from({ length: 5 }, (_, i) => i);

export default function Preloader({ onRevealStart, onComplete }) {
  const rootRef = useRef(null);
  const counterRef = useRef(null);
  const [statusLabel, setStatusLabel] = useState('INITIALIZING');

  const onRevealStartRef = useRef(onRevealStart);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onRevealStartRef.current = onRevealStart;
    onCompleteRef.current = onComplete;
  }, [onRevealStart, onComplete]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    document.body.classList.add('is-loading');

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        onRevealStartRef.current?.();
        gsap.to(root, {
          opacity: 0,
          duration: 0.35,
          delay: 0.2,
          ease: 'power2.out',
          onComplete: () => {
            document.body.classList.remove('is-loading');
            onCompleteRef.current?.();
          },
        });
        return;
      }

      const progressObj = { value: 0 };
      const counterEl = counterRef.current;
      const roleItems = gsap.utils.toArray('[data-role-item]');
      const roleTickFills = gsap.utils.toArray('[data-role-tick]');
      const gridLines = gsap.utils.toArray('[data-grid-line]');
      const carbonPanels = gsap.utils.toArray('[data-carbon-panel]');
      const orangePanels = gsap.utils.toArray('[data-orange-panel]');
      const nameChars = gsap.utils.toArray('[data-name-char]');

      const updateCounter = () => {
        if (!counterEl) return;
        const val = Math.min(100, Math.round(progressObj.value));
        counterEl.textContent = val < 10 ? `0${val}` : String(val);
      };

      // Initial states
      gsap.set(gridLines, { scaleY: 0, opacity: 0.5 });
      gsap.set(roleItems, { yPercent: 115, y: 0, opacity: 0 });
      gsap.set(roleItems[0], { yPercent: 0, y: 0, opacity: 1 });
      gsap.set(roleTickFills, { scaleX: 0 });
      gsap.set(nameChars, { yPercent: 115, y: 0 });
      gsap.set('[data-name-dot]', { scale: 0 });

      // Continuous subtle reticle rotation
      gsap.to('[data-reticle-ring]', {
        rotation: 360,
        duration: 18,
        repeat: -1,
        ease: 'none',
        transformOrigin: '50% 50%',
      });

      gsap.to('[data-reticle-inner]', {
        rotation: -360,
        duration: 11,
        repeat: -1,
        ease: 'none',
        transformOrigin: '50% 50%',
      });

      const tl = gsap.timeline({
        defaults: { ease: 'power4.out' },
      });

      // Stage 0: Blueprint grid & atmosphere
      tl.to(
        gridLines,
        {
          scaleY: 1,
          opacity: 1,
          duration: 0.65,
          stagger: { amount: 0.22, from: 'center' },
          ease: 'power3.out',
        },
        0
      )
        .to(
          '[data-ember]',
          {
            opacity: 1,
            scale: 1,
            duration: 0.9,
            ease: 'power2.out',
          },
          0.05
        )
        .to(
          '[data-reticle-wrap]',
          {
            opacity: 0.22,
            scale: 1,
            duration: 0.75,
            ease: 'power3.out',
          },
          0.08
        )
        .from(
          '[data-hud-edge]',
          {
            y: 12,
            opacity: 0,
            duration: 0.5,
            stagger: 0.06,
            ease: 'power3.out',
          },
          0.05
        );

      // Stage 1: Precision counter + 4-role kinetic slot machine
      const stepDuration = 0.42;
      const counterStops = [25, 50, 75, 100];

      ROLES.forEach((_, idx) => {
        const startAt = 0.12 + idx * stepDuration;
        const targetVal = counterStops[idx];

        tl.to(
          progressObj,
          {
            value: targetVal,
            duration: stepDuration * 0.88,
            ease: 'power2.inOut',
            onUpdate: updateCounter,
          },
          startAt
        );

        tl.to(
          roleTickFills[idx],
          {
            scaleX: 1,
            duration: stepDuration * 0.85,
            ease: 'power3.out',
          },
          startAt
        );

        if (idx === 1) {
          tl.call(() => setStatusLabel('DISCIPLINES'), null, startAt);
        }

        if (idx > 0) {
          // Outgoing role slides up
          tl.to(
            roleItems[idx - 1],
            {
              yPercent: -115,
              opacity: 0,
              duration: 0.34,
              ease: 'power4.inOut',
            },
            startAt
          );
          // Incoming role snaps in
          tl.fromTo(
            roleItems[idx],
            { yPercent: 115, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.38,
              ease: 'power4.out',
            },
            startAt + 0.06
          );
        }
      });

      // Top hairline rail tracks total progress smoothly
      tl.to(
        '[data-top-rail]',
        {
          scaleX: 1,
          duration: stepDuration * 4,
          ease: 'power2.inOut',
        },
        0.12
      );

      // Stage 2: Lock to 100% -> Reveal giant RIDAM SATKAR wordmark
      const wordmarkAt = 0.12 + ROLES.length * stepDuration + 0.08;

      tl.call(() => setStatusLabel('READY // 100'), null, wordmarkAt - 0.06);

      tl.to(
        '[data-role-stage]',
        {
          y: -26,
          opacity: 0,
          duration: 0.32,
          ease: 'power3.in',
        },
        wordmarkAt - 0.08
      )
        .to(
          '[data-counter-wrap]',
          {
            y: 16,
            opacity: 0.25,
            duration: 0.38,
            ease: 'power3.out',
          },
          wordmarkAt
        )
        .to(
          '[data-reticle-wrap]',
          {
            opacity: 0.08,
            scale: 1.12,
            duration: 0.55,
            ease: 'power3.out',
          },
          wordmarkAt
        )
        .set('[data-wordmark-stage]', { opacity: 1 }, wordmarkAt + 0.14)
        .to(
          nameChars,
          {
            yPercent: 0,
            duration: 0.62,
            stagger: 0.028,
            ease: 'power4.out',
          },
          wordmarkAt + 0.14
        )
        .to(
          '[data-name-dot]',
          {
            scale: 1,
            duration: 0.42,
            ease: 'back.out(2.2)',
          },
          wordmarkAt + 0.48
        )
        .to(
          '[data-name-divider]',
          {
            scaleX: 1,
            duration: 0.52,
            ease: 'power4.inOut',
          },
          wordmarkAt + 0.42
        )
        .to(
          '[data-name-caption]',
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: 'power3.out',
          },
          wordmarkAt + 0.55
        );

      // Stage 3: Dual Shutter Wipe — Carbon reveals Signal Orange RS. flash, then opens Hero
      const exitAt = wordmarkAt + 1.02;

      tl.to(
        ['[data-hud]', '[data-atmosphere]', '[data-top-rail-wrap]'],
        {
          opacity: 0,
          y: -18,
          duration: 0.28,
          ease: 'power3.in',
        },
        exitAt
      )
        .to(
          carbonPanels,
          {
            scaleY: 0,
            duration: 0.52,
            stagger: { each: 0.045, from: 'center' },
            ease: 'power4.inOut',
          },
          exitAt + 0.08
        )
        .fromTo(
          '[data-monogram]',
          { scale: 1.12, opacity: 0.85 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.4,
            ease: 'power3.out',
          },
          exitAt + 0.14
        )
        .call(() => onRevealStartRef.current?.(), null, exitAt + 0.38)
        .to(
          '[data-monogram]',
          {
            yPercent: -35,
            opacity: 0,
            duration: 0.32,
            ease: 'power3.in',
          },
          exitAt + 0.42
        )
        .to(
          orangePanels,
          {
            scaleY: 0,
            duration: 0.56,
            stagger: { each: 0.045, from: 'center' },
            ease: 'power4.inOut',
          },
          exitAt + 0.46
        )
        .call(() => {
          document.body.classList.remove('is-loading');
          onCompleteRef.current?.();
        });
    }, root);

    return () => {
      document.body.classList.remove('is-loading');
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className={`preloader-root ${styles.root}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Ridam Satkar portfolio"
    >
      {/* Layer 1: Signal Orange blade revealed between curtains */}
      <div
        className={`${styles.shutterLayer} ${styles.orangeLayer}`}
        aria-hidden="true"
      >
        {SHUTTER_PANELS.map((panel) => (
          <div
            key={panel}
            data-orange-panel
            className={styles.orangePanel}
          />
        ))}
      </div>

      {/* Layer 2: Oversized RS. monogram flash on orange */}
      <div className={styles.monogramLayer} aria-hidden="true">
        <div data-monogram className={styles.monogram}>
          RS<span>.</span>
        </div>
      </div>

      {/* Layer 3: Primary Carbon vertical shutters */}
      <div
        className={`${styles.shutterLayer} ${styles.carbonLayer}`}
        aria-hidden="true"
      >
        {SHUTTER_PANELS.map((panel) => (
          <div
            key={panel}
            data-carbon-panel
            className={styles.carbonPanel}
          />
        ))}
      </div>

      {/* Layer 4: Editorial grid, ambient ember, grain & wireframe reticle */}
      <div data-atmosphere className={styles.atmosphere} aria-hidden="true">
        <div className={styles.gridOverlay}>
          {GRID_COLUMNS.map((col) => (
            <span key={col} data-grid-line className={styles.gridLine} />
          ))}
        </div>

        <div data-ember className={styles.ember} />
        <div className={styles.noise} />

        <div data-reticle-wrap className={styles.reticleWrap}>
          <svg
            viewBox="0 0 400 400"
            fill="none"
            className={styles.reticleSvg}
            aria-hidden="true"
          >
            <g data-reticle-ring>
              <circle
                cx="200"
                cy="200"
                r="176"
                stroke="currentColor"
                strokeWidth="0.75"
                strokeDasharray="6 10"
              />
              <circle
                cx="200"
                cy="200"
                r="138"
                stroke="currentColor"
                strokeWidth="0.5"
                strokeOpacity="0.6"
              />
              <line x1="200" y1="8" x2="200" y2="34" stroke="#FF5A1F" strokeWidth="1.5" />
              <line x1="200" y1="366" x2="200" y2="392" stroke="currentColor" strokeWidth="1" />
              <line x1="8" y1="200" x2="34" y2="200" stroke="currentColor" strokeWidth="1" />
              <line x1="366" y1="200" x2="392" y2="200" stroke="#FF5A1F" strokeWidth="1.5" />
            </g>
            <g data-reticle-inner>
              <circle
                cx="200"
                cy="200"
                r="78"
                stroke="#FF5A1F"
                strokeWidth="0.9"
                strokeDasharray="24 18"
              />
              <line x1="168" y1="200" x2="232" y2="200" stroke="currentColor" strokeWidth="0.75" />
              <line x1="200" y1="168" x2="200" y2="232" stroke="currentColor" strokeWidth="0.75" />
            </g>
            <circle cx="200" cy="200" r="3" fill="#FF5A1F" />
          </svg>
        </div>
      </div>

      {/* Top progress hairline */}
      <div data-top-rail-wrap className={styles.topRail} aria-hidden="true">
        <div data-top-rail className={styles.topRailFill} />
      </div>

      {/* Layer 5: Foreground HUD & typography */}
      <div data-hud className={styles.hud}>
        {/* Top Metadata Bar */}
        <div className={styles.topBar}>
          <span data-hud-edge className={styles.meta}>
            <span className={styles.statusDot} aria-hidden="true" />
            <span>RS</span>
            <span className={styles.metaAccent}>//</span>
            <span>001</span>
          </span>
          <span data-hud-edge className={styles.meta}>
            <span>{statusLabel}</span>
          </span>
        </div>

        {/* Center Stage */}
        <div className={styles.stage}>
          {/* Phase A: Kinetic Role Slot Machine */}
          <div data-role-stage className={styles.roleStage}>
            <div className={styles.roleEyebrow}>
              <span className={styles.roleEyebrowRule} aria-hidden="true" />
              <span>MULTI-DISCIPLINARY PRACTICE</span>
            </div>

            <div className={styles.roleMask}>
              {ROLES.map((role) => (
                <div
                  key={role.index}
                  data-role-item
                  className={styles.roleItem}
                >
                  <span className={styles.roleIndex}>{role.index}</span>
                  <span className={styles.roleText}>{role.label}</span>
                </div>
              ))}
            </div>

            <div className={styles.roleTicks} aria-hidden="true">
              {ROLES.map((role) => (
                <span key={role.index} className={styles.roleTick}>
                  <span data-role-tick className={styles.roleTickFill} />
                </span>
              ))}
            </div>
          </div>

          {/* Phase B: Wordmark Reveal */}
          <div
            data-wordmark-stage
            className={styles.wordmarkStage}
            aria-hidden="true"
          >
            <div className={styles.nameLineMask}>
              <div className={styles.nameLine}>
                {FIRST_NAME.split('').map((char, idx) => (
                  <span key={`f-${idx}`} className={styles.charWrap}>
                    <span data-name-char className={styles.char}>
                      {char}
                    </span>
                  </span>
                ))}
              </div>
            </div>

            <div className={styles.nameLineMask}>
              <div className={styles.nameLine}>
                {LAST_NAME.split('').map((char, idx) => (
                  <span key={`l-${idx}`} className={styles.charWrap}>
                    <span data-name-char className={styles.char}>
                      {char}
                    </span>
                  </span>
                ))}
                <span data-name-dot className={styles.nameDot}>
                  .
                </span>
              </div>
            </div>

            <div data-name-divider className={styles.nameDivider} />

            <div data-name-caption className={styles.nameCaption}>
              <span>ENGINEER</span>
              <span className={styles.captionSep}>/</span>
              <span>DEVELOPER</span>
              <span className={styles.captionSep}>/</span>
              <span>GRAPHIC DESIGNER</span>
              <span className={styles.captionSep}>/</span>
              <span>FREELANCER</span>
            </div>
          </div>
        </div>

        {/* Bottom Metadata & Counter */}
        <div className={styles.bottomBar}>
          <div data-hud-edge className={styles.bottomLeft}>
            <span className={styles.meta}>PORTFOLIO — ED. 2026</span>
            <span className={styles.bottomSub}>
              CODE · SYSTEMS · VISUAL CRAFT
            </span>
          </div>

          <div
            data-counter-wrap
            className={styles.counterWrap}
            aria-hidden="true"
          >
            <span ref={counterRef} className={styles.counterValue}>
              00
            </span>
            <span className={styles.counterUnit}>%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
