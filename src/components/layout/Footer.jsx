'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpIcon,
  ArrowUpRightIcon,
  GitHubIcon,
  LinkedInIcon,
  LeetCodeIcon,
} from '@/components/ui/Icons';
import styles from './Footer.module.scss';

gsap.registerPlugin(ScrollTrigger);

const EMAIL = 'ridamsatkar1@gmail.com';
const WORDMARK = 'RIDAM.';
const CHARS = WORDMARK.split('');

const ROLES = ['Engineer', 'Developer', 'Graphic Designer', 'Freelancer'];

const NAV_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
];

// Replace with your exact profile URLs
const SOCIALS = [
  { name: 'GitHub', href: 'https://github.com/', Icon: GitHubIcon },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/', Icon: LinkedInIcon },
  { name: 'LeetCode', href: 'https://leetcode.com/', Icon: LeetCodeIcon },
];

function MarqueeGroup({ hidden = false }) {
  return (
    <div className={styles.marqueeGroup} aria-hidden={hidden || undefined}>
      {[...ROLES, ...ROLES].map((role, idx) => (
        <div key={`${role}-${idx}`} className={styles.marqueeEntry}>
          <span className={styles.marqueeItem}>{role}</span>
          <span className={styles.marqueeSep} aria-hidden="true" />
        </div>
      ))}
    </div>
  );
}

export default function Footer({ isReady = true }) {
  const footerRef = useRef(null);
  const stageRef = useRef(null);
  const barRef = useRef(null);
  const spotRef = useRef(null);
  const baseCharRefs = useRef([]);
  const spotCharRefs = useRef([]);
  const physCharRefs = useRef([]);

  const [physicsOn, setPhysicsOn] = useState(false);

  useEffect(() => {
    if (!isReady) return undefined;
    ScrollTrigger.refresh();
    return undefined;
  }, [isReady]);

  // Choreographed entrance for the entire footer
  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power4.out' },
        scrollTrigger: {
          trigger: footer,
          start: 'top 90%',
          once: true,
        },
      });

      tl.from('[data-footer-surface]', {
        y: 68,
        opacity: 0,
        duration: 0.85,
        force3D: true,
      })
        .from(
          '[data-footer-top]',
          {
            y: 26,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
          },
          0.16
        )
        .from(
          '[data-footer-nav]',
          {
            y: 18,
            opacity: 0,
            duration: 0.55,
            stagger: 0.05,
            ease: 'power3.out',
          },
          0.22
        )
        .from(
          '[data-footer-top-btn]',
          {
            scale: 0.6,
            opacity: 0,
            duration: 0.6,
            ease: 'back.out(1.8)',
          },
          0.28
        )
        .from(
          '[data-footer-rule]',
          {
            scaleX: 0,
            duration: 0.8,
            ease: 'power4.inOut',
          },
          0.24
        )
        .from(
          '[data-footer-word]',
          {
            y: 44,
            opacity: 0,
            duration: 0.8,
            clearProps: 'transform',
          },
          0.26
        )
        .from(
          '[data-footer-marquee]',
          {
            y: 24,
            opacity: 0,
            duration: 0.65,
            ease: 'power3.out',
          },
          0.42
        )
        .from(
          '[data-footer-bottom]',
          {
            y: 16,
            opacity: 0,
            duration: 0.55,
            stagger: 0.06,
            ease: 'power3.out',
          },
          0.52
        );
    }, footer);

    return () => ctx.revert();
  }, []);

  // Normal mode: Solid White + Orange Spotlight Lens + Elastic Accordion + Live Weight Change
  // Driven by cursor on desktop, gyroscope (DeviceOrientation) on mobile/tablet
  useEffect(() => {
    if (physicsOn) return undefined;

    const footer = footerRef.current;
    const stage = stageRef.current;
    const spot = spotRef.current;
    if (!footer || !stage || !spot) return undefined;

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reducedMotion) return undefined;

    const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

    const pos = { x: 0, y: 0, r: 0 };
    const syncClip = () => {
      spot.style.clipPath = `circle(${pos.r}px at ${pos.x}px ${pos.y}px)`;
    };

    const xSpot = gsap.quickTo(pos, 'x', {
      duration: finePointer ? 0.3 : 0.4,
      ease: 'power3.out',
      onUpdate: syncClip,
    });
    const ySpot = gsap.quickTo(pos, 'y', {
      duration: finePointer ? 0.3 : 0.4,
      ease: 'power3.out',
      onUpdate: syncClip,
    });
    const rSpot = gsap.quickTo(pos, 'r', {
      duration: 0.42,
      ease: 'power3.out',
      onUpdate: syncClip,
    });

    const pairs = CHARS.map((_, i) => {
      const baseEl = baseCharRefs.current[i];
      const spotEl = spotCharRefs.current[i];
      if (!baseEl || !spotEl) return null;
      return {
        baseEl,
        spotEl,
        bSx: gsap.quickTo(baseEl, 'scaleX', { duration: 0.4, ease: 'power3.out' }),
        bSy: gsap.quickTo(baseEl, 'scaleY', { duration: 0.4, ease: 'power3.out' }),
        bX: gsap.quickTo(baseEl, 'x', { duration: 0.4, ease: 'power3.out' }),
        sSx: gsap.quickTo(spotEl, 'scaleX', { duration: 0.4, ease: 'power3.out' }),
        sSy: gsap.quickTo(spotEl, 'scaleY', { duration: 0.4, ease: 'power3.out' }),
        sX: gsap.quickTo(spotEl, 'x', { duration: 0.4, ease: 'power3.out' }),
      };
    }).filter(Boolean);

    const getRadius = () =>
      finePointer
        ? Math.min(185, Math.max(110, spot.offsetWidth * 0.2))
        : Math.min(130, Math.max(72, spot.offsetWidth * 0.22));

    const applyRipple = (clientX) => {
      const radius = finePointer
        ? Math.max(190, stage.offsetWidth * 0.24)
        : Math.max(115, stage.offsetWidth * 0.3);
      const maxPush = finePointer ? 18 : 8;
      const maxStroke = finePointer ? 4.5 : 2.5;

      pairs.forEach(({ baseEl, spotEl, bSx, bSy, bX, sSx, sSy, sX }) => {
        const rect = baseEl.getBoundingClientRect();
        const dx = rect.left + rect.width / 2 - clientX;
        const dist = Math.abs(dx);

        if (dist < radius) {
          const power = (1 - dist / radius) ** 2;
          const sx = 1 + power * (finePointer ? 0.26 : 0.18);
          const sy = 1 - power * (finePointer ? 0.08 : 0.06);
          const ox = dx === 0 ? 0 : Math.sign(dx) * power * maxPush;
          const stroke = `${(power * maxStroke).toFixed(2)}px`;
          bSx(sx);
          bSy(sy);
          bX(ox);
          sSx(sx);
          sSy(sy);
          sX(ox);
          baseEl.style.webkitTextStrokeWidth = stroke;
          spotEl.style.webkitTextStrokeWidth = stroke;
        } else {
          bSx(1);
          bSy(1);
          bX(0);
          sSx(1);
          sSy(1);
          sX(0);
          baseEl.style.webkitTextStrokeWidth = '0px';
          spotEl.style.webkitTextStrokeWidth = '0px';
        }
      });
    };

    const resetEffect = () => {
      rSpot(0);
      pairs.forEach(({ baseEl, spotEl, bSx, bSy, bX, sSx, sSy, sX }) => {
        bSx(1);
        bSy(1);
        bX(0);
        sSx(1);
        sSy(1);
        sX(0);
        baseEl.style.webkitTextStrokeWidth = '0px';
        spotEl.style.webkitTextStrokeWidth = '0px';
      });
    };

    const cleanupVisuals = () => {
      pairs.forEach(({ baseEl, spotEl }) => {
        gsap.set([baseEl, spotEl], { scaleX: 1, scaleY: 1, x: 0 });
        baseEl.style.webkitTextStrokeWidth = '0px';
        spotEl.style.webkitTextStrokeWidth = '0px';
      });
      spot.style.clipPath = 'circle(0px at 50% 50%)';
    };

    // ── Desktop: Cursor spotlight + elastic ripple ──
    if (finePointer) {
      const localSpot = (e) => {
        const r = spot.getBoundingClientRect();
        return { x: e.clientX - r.left, y: e.clientY - r.top };
      };

      const handleEnter = (e) => {
        const p = localSpot(e);
        pos.x = p.x;
        pos.y = p.y;
        syncClip();
        rSpot(getRadius());
      };

      const handleMove = (e) => {
        const p = localSpot(e);
        xSpot(p.x);
        ySpot(p.y);
        if (pos.r < 5) rSpot(getRadius());
        applyRipple(e.clientX);
      };

      stage.addEventListener('pointerenter', handleEnter);
      stage.addEventListener('pointermove', handleMove, { passive: true });
      stage.addEventListener('pointerleave', resetEffect);

      return () => {
        stage.removeEventListener('pointerenter', handleEnter);
        stage.removeEventListener('pointermove', handleMove);
        stage.removeEventListener('pointerleave', resetEffect);
        cleanupVisuals();
      };
    }

    // ── Mobile / Tablet: Gyroscope spotlight + elastic ripple ──
    if (typeof window.DeviceOrientationEvent === 'undefined') {
      return undefined;
    }

    let inView = false;
    let baseGamma = null;
    let baseBeta = null;
    let gyroListening = false;

    const handleOrientation = (e) => {
      if (!inView || spot.offsetWidth === 0) return;
      if (typeof e.gamma !== 'number' || typeof e.beta !== 'number') return;

      if (baseGamma === null || baseBeta === null) {
        baseGamma = e.gamma;
        baseBeta = e.beta;
      }

      const nx = clamp(e.gamma - baseGamma, -20, 20) / 40;
      const ny = clamp(e.beta - baseBeta, -16, 16) / 32;
      const localX = (nx + 0.5) * spot.offsetWidth;
      const localY = (ny + 0.5) * spot.offsetHeight;

      if (pos.r < 5) {
        pos.x = localX;
        pos.y = localY;
        syncClip();
      } else {
        xSpot(localX);
        ySpot(localY);
      }
      rSpot(getRadius());

      const spotRect = spot.getBoundingClientRect();
      applyRipple(spotRect.left + localX);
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

    const viewObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              inView = entry.isIntersecting;
              if (!inView) {
                resetCalibration();
                resetEffect();
              }
            },
            { threshold: 0.1 }
          )
        : null;

    if (viewObserver) {
      viewObserver.observe(stage);
    } else {
      inView = true;
    }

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
      footer.addEventListener('pointerdown', handleFirstTap, { once: true });
    } else {
      startGyro();
    }

    return () => {
      if (viewObserver) viewObserver.disconnect();
      footer.removeEventListener('pointerdown', handleFirstTap);
      if (gyroListening) {
        window.removeEventListener('deviceorientation', handleOrientation);
        window.removeEventListener('orientationchange', resetCalibration);
      }
      cleanupVisuals();
    };
  }, [physicsOn]);

  // Physics playground mode: gravity + bounce + elastic collisions + grab & throw
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    const els = physCharRefs.current.filter(Boolean);
    if (!physicsOn) {
      els.forEach((el) => {
        gsap.to(el, {
          x: 0,
          y: 0,
          rotation: 0,
          scale: 1,
          duration: 0.62,
          ease: 'elastic.out(1, 0.6)',
        });
      });
      return undefined;
    }

    const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
    const GRAVITY = 0.72;
    const BOUNCE = 0.58;
    const RESTITUTION = 0.68;
    const FLOOR_FRICTION = 0.88;
    const AIR_DRAG = 0.994;

    const bodies = els.map((el, i) => ({
      el,
      x: 0,
      y: 0,
      vx: (i - 2.5) * 1.4 + (Math.random() - 0.5) * 2.5,
      vy: -3 - Math.random() * 4,
      rot: 0,
      vRot: (Math.random() - 0.5) * 6,
      hw: 0,
      hh: 0,
      baseX: 0,
      baseY: 0,
      minX: 0,
      maxX: 0,
      minY: 0,
      maxY: 0,
      dragging: false,
      startX: 0,
      startY: 0,
      originX: 0,
      originY: 0,
      lastX: 0,
      lastY: 0,
      lastMoveTime: 0,
    }));

    const measure = () => {
      const stageW = stage.clientWidth;
      const stageH = stage.clientHeight;
      const barEl = barRef.current;
      const barBottom = barEl ? barEl.offsetTop + barEl.offsetHeight + 8 : 46;
      const stageRect = stage.getBoundingClientRect();

      bodies.forEach((b) => {
        const parent = b.el.offsetParent || stage;
        const parentRect = parent.getBoundingClientRect();
        // Tight glyph collision box for crisp visual bounces
        b.hw = b.el.offsetWidth * 0.44;
        b.hh = b.el.offsetHeight * 0.42;
        b.baseX =
          b.el.offsetLeft + b.el.offsetWidth / 2 + (parentRect.left - stageRect.left);
        b.baseY =
          b.el.offsetTop + b.el.offsetHeight / 2 + (parentRect.top - stageRect.top);
        const rawMinX = b.hw - b.baseX + 8;
        const rawMaxX = stageW - b.hw - b.baseX - 8;
        const rawMinY = barBottom + b.hh - b.baseY;
        const rawMaxY = stageH - b.hh - b.baseY - 8;
        b.minX = Math.min(rawMinX, rawMaxX);
        b.maxX = Math.max(rawMinX, rawMaxX);
        b.minY = Math.min(rawMinY, rawMaxY);
        b.maxY = Math.max(rawMinY, rawMaxY);
      });
    };

    const renderBody = (b) => {
      gsap.set(b.el, { x: b.x, y: b.y, rotation: b.rot });
    };

    let rafId = null;
    let lastTime = 0;

    const step = (now) => {
      const dt = Math.min(lastTime ? (now - lastTime) / 16.6667 : 1, 2);
      lastTime = now;

      bodies.forEach((b) => {
        if (b.dragging) return;

        b.vy += GRAVITY * dt;
        b.vx *= Math.pow(AIR_DRAG, dt);
        b.vy *= Math.pow(AIR_DRAG, dt);
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.rot += b.vRot * dt;
        b.vRot *= Math.pow(0.96, dt);

        if (b.y > b.maxY) {
          b.y = b.maxY;
          if (Math.abs(b.vy) > 1.2) {
            b.vy = -Math.abs(b.vy) * BOUNCE;
            b.vRot += b.vx * 0.25;
          } else {
            b.vy = 0;
            b.vx *= Math.pow(FLOOR_FRICTION, dt);
            b.vRot *= Math.pow(0.8, dt);
          }
        } else if (b.y < b.minY) {
          b.y = b.minY;
          b.vy = Math.abs(b.vy) * BOUNCE;
        }

        if (b.x < b.minX) {
          b.x = b.minX;
          b.vx = Math.abs(b.vx) * BOUNCE;
          b.vRot *= 0.85;
        } else if (b.x > b.maxX) {
          b.x = b.maxX;
          b.vx = -Math.abs(b.vx) * BOUNCE;
          b.vRot *= 0.85;
        }
      });

      for (let i = 0; i < bodies.length; i += 1) {
        for (let j = i + 1; j < bodies.length; j += 1) {
          const a = bodies[i];
          const b = bodies[j];
          const ax = a.baseX + a.x;
          const ay = a.baseY + a.y;
          const bx = b.baseX + b.x;
          const by = b.baseY + b.y;
          const dx = bx - ax;
          const dy = by - ay;
          const ox = a.hw + b.hw - Math.abs(dx);
          const oy = a.hh + b.hh - Math.abs(dy);

          if (ox > 0 && oy > 0) {
            let nx = 0;
            let ny = 0;
            let pen = 0;
            if (ox < oy) {
              nx = dx < 0 ? -1 : 1;
              pen = ox;
            } else {
              ny = dy < 0 ? -1 : 1;
              pen = oy;
            }

            if (a.dragging && !b.dragging) {
              b.x += nx * pen;
              b.y += ny * pen;
              const push = Math.max((a.vx - b.vx) * nx + (a.vy - b.vy) * ny, 2.5);
              b.vx += nx * push * 0.9 + a.vx * 0.3;
              b.vy += ny * push * 0.9 + a.vy * 0.3;
              b.vRot += clamp(a.vx * 0.35 + nx * 2.5, -9, 9);
            } else if (b.dragging && !a.dragging) {
              a.x -= nx * pen;
              a.y -= ny * pen;
              const push = Math.max((b.vx - a.vx) * -nx + (b.vy - a.vy) * -ny, 2.5);
              a.vx -= nx * push * 0.9 - b.vx * 0.3;
              a.vy -= ny * push * 0.9 - b.vy * 0.3;
              a.vRot += clamp(b.vx * 0.35 - nx * 2.5, -9, 9);
            } else if (!a.dragging && !b.dragging) {
              a.x -= nx * pen * 0.5;
              a.y -= ny * pen * 0.5;
              b.x += nx * pen * 0.5;
              b.y += ny * pen * 0.5;
              const rvx = b.vx - a.vx;
              const rvy = b.vy - a.vy;
              const vn = rvx * nx + rvy * ny;
              if (vn < 0) {
                const imp = (-(1 + RESTITUTION) * vn) / 2;
                a.vx -= imp * nx;
                a.vy -= imp * ny;
                b.vx += imp * nx;
                b.vy += imp * ny;
                const spin = clamp(imp * 0.4, -6, 6);
                a.vRot -= spin;
                b.vRot += spin;
              }
            }
          }
        }
      }

      bodies.forEach(renderBody);
      rafId = requestAnimationFrame(step);
    };

    const startRaf = requestAnimationFrame(() => {
      measure();
      rafId = requestAnimationFrame(step);
    });

    const cleanups = [];
    bodies.forEach((b) => {
      const onDown = (e) => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        e.preventDefault();
        measure();
        b.dragging = true;
        b.vx = 0;
        b.vy = 0;
        b.vRot = 0;
        b.startX = e.clientX;
        b.startY = e.clientY;
        b.lastX = e.clientX;
        b.lastY = e.clientY;
        b.lastMoveTime = performance.now();
        b.originX = b.x;
        b.originY = b.y;
        b.el.setPointerCapture(e.pointerId);
        b.el.classList.add(styles.isDragging);
        gsap.to(b.el, { scale: 1.06, duration: 0.14 });
      };

      const onMove = (e) => {
        if (!b.dragging) return;
        const ivx = clamp(e.clientX - b.lastX, -32, 32);
        const ivy = clamp(e.clientY - b.lastY, -32, 32);
        b.lastX = e.clientX;
        b.lastY = e.clientY;
        b.lastMoveTime = performance.now();
        b.vx = ivx;
        b.vy = ivy;
        b.x = clamp(b.originX + (e.clientX - b.startX), b.minX, b.maxX);
        b.y = clamp(b.originY + (e.clientY - b.startY), b.minY, b.maxY);
        b.rot += clamp(ivx * 0.28, -5, 5);
      };

      const onUp = (e) => {
        if (!b.dragging) return;
        b.dragging = false;
        if (b.el.hasPointerCapture(e.pointerId)) {
          b.el.releasePointerCapture(e.pointerId);
        }
        b.el.classList.remove(styles.isDragging);
        if (performance.now() - b.lastMoveTime > 80) {
          b.vx = 0;
          b.vy = 0;
        }
        gsap.to(b.el, { scale: 1, duration: 0.22 });
      };

      b.el.addEventListener('pointerdown', onDown);
      b.el.addEventListener('pointermove', onMove);
      b.el.addEventListener('pointerup', onUp);
      b.el.addEventListener('pointercancel', onUp);
      cleanups.push(() => {
        b.el.removeEventListener('pointerdown', onDown);
        b.el.removeEventListener('pointermove', onMove);
        b.el.removeEventListener('pointerup', onUp);
        b.el.removeEventListener('pointercancel', onUp);
      });
    });

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => measure())
        : null;
    if (resizeObserver) resizeObserver.observe(stage);

    window.addEventListener('resize', measure, { passive: true });

    return () => {
      cancelAnimationFrame(startRaf);
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener('resize', measure);
      cleanups.forEach((fn) => fn());
    };
  }, [physicsOn]);

  const handleBackToTop = () => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer
      ref={footerRef}
      className={styles.footer}
      data-cursor-theme="accent"
    >
      <div data-footer-surface className={styles.surface}>
        <div className={styles.inner}>
          {/* Top Editorial Strip */}
          <div className={styles.topRow}>
            <div className={styles.pitchBlock}>
              <p data-footer-top className={styles.pitch}>
                Designed with <span className={styles.pitchAccent}>heart</span>.
                Engineered to <span className={styles.pitchAccent}>last</span>.
              </p>
              <a
                data-footer-top
                href={`mailto:${EMAIL}`}
                className={styles.emailLink}
              >
                {EMAIL}
              </a>
            </div>

            <nav className={styles.navWrap} aria-label="Footer navigation">
              <ul className={styles.navList}>
                {NAV_LINKS.map((link) => (
                  <li key={link.href} data-footer-nav>
                    <a href={link.href} className={styles.navLink}>
                      <span className={styles.navDot} aria-hidden="true" />
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <button
              data-footer-top-btn
              type="button"
              onClick={handleBackToTop}
              className={styles.topBtn}
              aria-label="Back to top"
              data-cursor-label="TOP"
            >
              <span className={styles.topArrow} aria-hidden="true">
                <span>
                  <ArrowUpIcon size={17} />
                </span>
                <span>
                  <ArrowUpIcon size={17} />
                </span>
              </span>
            </button>

            <span
              data-footer-rule
              className={`${styles.rule} ${styles.topRule}`}
              aria-hidden="true"
            />
          </div>

          {/* Interactive RIDAM. Wordmark & Physics Playground */}
          <div
            ref={stageRef}
            data-footer-word
            className={`${styles.playground} ${
              physicsOn ? styles.isPhysics : ''
            }`}
          >
            <div ref={barRef} className={styles.playgroundBar}>
              <span className={styles.physicsHint}>
                Grab, throw &amp; smash the letters
              </span>
              <button
                type="button"
                onClick={() => setPhysicsOn((prev) => !prev)}
                className={`${styles.physicsToggle} ${
                  physicsOn ? styles.isOn : ''
                }`}
                aria-pressed={physicsOn}
                data-cursor-label={physicsOn ? 'RESET' : 'PLAY'}
              >
                <span className={styles.toggleDot} aria-hidden="true" />
                <span>Physics {physicsOn ? 'ON' : 'OFF'}</span>
              </button>
            </div>

            <div className={styles.wordmarkStack}>
              {/* Base hollow outline + liquid flood fill */}
              <div
                className={`${styles.wordmarkBase} ${
                  physicsOn ? styles.isHidden : ''
                }`}
                aria-hidden="true"
              >
                {CHARS.map((char, idx) => (
                  <span key={`b-${idx}`} className={styles.charMask}>
                    <span
                      ref={(el) => {
                        baseCharRefs.current[idx] = el;
                      }}
                      className={`${styles.hoverChar} ${
                        char === '.' ? styles.charDot : ''
                      }`}
                    >
                      {char}
                    </span>
                  </span>
                ))}
              </div>

              {/* Solid orange spotlight lens synced to Elastic Accordion */}
              <div
                ref={spotRef}
                className={`${styles.wordmarkSpot} ${
                  physicsOn ? styles.isHidden : ''
                }`}
                aria-hidden="true"
              >
                {CHARS.map((char, idx) => (
                  <span key={`s-${idx}`} className={styles.charMask}>
                    <span
                      ref={(el) => {
                        spotCharRefs.current[idx] = el;
                      }}
                      className={styles.hoverChar}
                    >
                      {char}
                    </span>
                  </span>
                ))}
              </div>

              {/* Real 2D Physics Playground letters */}
              <div
                className={`${styles.wordmarkPhysics} ${
                  physicsOn ? styles.isVisible : ''
                }`}
                aria-hidden="true"
              >
                {CHARS.map((char, idx) => (
                  <span
                    key={`p-${idx}`}
                    ref={(el) => {
                      physCharRefs.current[idx] = el;
                    }}
                    data-cursor="pointer"
                    data-cursor-label="GRAB"
                    className={`${styles.physChar} ${
                      char === '.' ? styles.physDot : ''
                    }`}
                  >
                    {char}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Seamless Looping Disciplines Marquee */}
          <div
            data-footer-marquee
            className={styles.marqueeBand}
            aria-label="Disciplines"
          >
            <div className={styles.marqueeTrack}>
              <MarqueeGroup />
              <MarqueeGroup hidden />
            </div>
          </div>

          {/* Bottom Colophon */}
          <div className={styles.bottomRow}>
            <div data-footer-bottom className={styles.metaLeft}>
              <span>Nagpur, India</span>
            </div>

            <ul className={styles.socialRow} aria-label="Footer social links">
              {SOCIALS.map(({ name, href, Icon }) => (
                <li key={name} data-footer-bottom>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className={styles.socialLink}
                  >
                    <Icon size={16} className={styles.socialIcon} />
                    <span className={styles.socialText}>{name}</span>
                    <ArrowUpRightIcon size={12} className={styles.socialArrow} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
