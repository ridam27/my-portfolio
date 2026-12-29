'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './About.module.scss';

gsap.registerPlugin(ScrollTrigger);

// Organic scattered layout (deterministic to avoid hydration mismatches)
const CAPABILITIES = [
  { label: 'Full-Stack Web', x: '2%', y: '10%', rot: -7, depth: 0.8 },
  { label: 'UI/UX & Branding', x: '43%', y: '4%', rot: 6, depth: 1.05 },
  { label: 'Next.js / React', x: '16%', y: '37%', rot: 3.5, depth: 0.65 },
  { label: 'Figma & Illustrator', x: '40%', y: '58%', rot: -6, depth: 0.9 },
  { label: 'Mobile & Desktop', x: '0%', y: '68%', rot: 4.5, depth: 0.75 },
  { label: 'Cloud & APIs', x: '49%', y: '81%', rot: -4, depth: 1.0 },
];

const COLUMNS = [
  {
    num: '01',
    title: 'What I do',
    copy: 'I bridge visual craft and systems engineering—designing custom brand identities and user interfaces, then writing the production code that powers them across web, mobile, and desktop.',
  },
  {
    num: '02',
    title: "Who it's for",
    copy: 'Product teams, startups, and founders who want a hybrid builder capable of taking an idea from a blank canvas to a deployed, scalable product.',
  },
  {
    num: '03',
    title: 'What you get',
    copy: 'Zero handoff friction, cohesive design systems, and fast, reliable software built with both aesthetic precision and clean architecture.',
  },
];

export default function About({ isReady = true }) {
  const sectionRef = useRef(null);
  const clusterRef = useRef(null);
  const badgeRefs = useRef([]);
  const zIndexRef = useRef(10);

  useEffect(() => {
    if (!isReady) return undefined;
    ScrollTrigger.refresh();
    return undefined;
  }, [isReady]);

  // Scroll-triggered entrance choreography
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('[data-about-headline]', {
        y: 44,
        opacity: 0,
        duration: 0.9,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from('[data-about-badge]', {
        y: 26,
        opacity: 0,
        scale: 0.9,
        duration: 0.72,
        stagger: 0.06,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: clusterRef.current,
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('[data-about-rule]', {
        scaleX: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '[data-about-columns]',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('[data-about-column]', {
        y: 34,
        opacity: 0,
        duration: 0.8,
        stagger: 0.11,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-about-columns]',
          start: 'top 82%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  // Hover micro-interaction + draggable chips with real 2D collision & bounce physics
  useEffect(() => {
    const cluster = clusterRef.current;
    if (!cluster) return undefined;

    const desktopMq = window.matchMedia('(min-width: 1024px)');
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const clamp = (val, min, max) => Math.min(max, Math.max(min, val));

    const items = badgeRefs.current
      .map((el, i) => {
        if (!el) return null;
        const { rot, depth } = CAPABILITIES[i];
        gsap.set(el, { rotation: desktopMq.matches ? rot : 0 });

        return {
          el,
          baseRot: rot,
          depth,
          x: 0,
          y: 0,
          vx: 0,
          vy: 0,
          rot: desktopMq.matches ? rot : 0,
          vRot: 0,
          dragging: false,
          hoverOffsetX: 0,
          hoverOffsetY: 0,
          targetHoverX: 0,
          targetHoverY: 0,
          hoverRot: 0,
          startX: 0,
          startY: 0,
          originX: 0,
          originY: 0,
          lastClientX: 0,
          lastClientY: 0,
          lastMoveTime: 0,
          baseCenterX: 0,
          baseCenterY: 0,
          hw: 0,
          hh: 0,
          minX: 0,
          maxX: 0,
          minY: 0,
          maxY: 0,
        };
      })
      .filter(Boolean);

    // Exact layout coordinates immune to active transforms or rotations
    const measure = () => {
      const stageW = cluster.clientWidth;
      const stageH = cluster.clientHeight;
      items.forEach((item) => {
        item.hw = item.el.offsetWidth / 2;
        item.hh = item.el.offsetHeight / 2;
        item.baseCenterX = item.el.offsetLeft + item.hw;
        item.baseCenterY = item.el.offsetTop + item.hh;
        item.minX = item.hw - item.baseCenterX;
        item.maxX = stageW - item.hw - item.baseCenterX;
        item.minY = item.hh - item.baseCenterY;
        item.maxY = stageH - item.hh - item.baseCenterY;
      });
    };

    const renderItem = (item) => {
      gsap.set(item.el, {
        x: item.x,
        y: item.y,
        rotation: item.rot,
      });
    };

    let rafId = null;
    let lastTime = 0;

    const RESTITUTION = 0.65;
    const WALL_BOUNCE = 0.52;
    const FRICTION = 0.9;
    const STOP_EPS = 0.12;

    const stepPhysics = (now) => {
      const rawDt = lastTime ? (now - lastTime) / 16.6667 : 1;
      const dt = Math.min(rawDt, 2);
      lastTime = now;

      let active = false;

      // Integrate free-moving chips & ease hover offset
      items.forEach((item) => {
        if (item.dragging) {
          active = true;
          return;
        }

        // Apply velocity + friction
        item.x += item.vx * dt;
        item.y += item.vy * dt;
        const damp = Math.pow(FRICTION, dt);
        item.vx *= damp;
        item.vy *= damp;

        // Smoothly ease hover offset toward target (glides cleanly back on leave)
        const hoverLerp = Math.min(1, 0.18 * dt);
        item.hoverOffsetX += (item.targetHoverX - item.hoverOffsetX) * hoverLerp;
        item.hoverOffsetY += (item.targetHoverY - item.hoverOffsetY) * hoverLerp;

        // Soft hover drift around resting position
        const targetRot =
          (desktopMq.matches ? item.baseRot : 0) + item.hoverRot;
        item.vRot += (targetRot - item.rot) * 0.14 * dt;
        item.vRot *= Math.pow(0.76, dt);
        item.rot += item.vRot * dt;

        // Gentle wall bounce so chips stay inside the stage
        if (item.x < item.minX) {
          item.x = item.minX;
          item.vx = Math.abs(item.vx) * WALL_BOUNCE;
        } else if (item.x > item.maxX) {
          item.x = item.maxX;
          item.vx = -Math.abs(item.vx) * WALL_BOUNCE;
        }

        if (item.y < item.minY) {
          item.y = item.minY;
          item.vy = Math.abs(item.vy) * WALL_BOUNCE;
        } else if (item.y > item.maxY) {
          item.y = item.maxY;
          item.vy = -Math.abs(item.vy) * WALL_BOUNCE;
        }

        if (
          Math.abs(item.vx) > STOP_EPS ||
          Math.abs(item.vy) > STOP_EPS ||
          Math.abs(item.vRot) > 0.05 ||
          Math.abs(targetRot - item.rot) > 0.1 ||
          Math.abs(item.targetHoverX - item.hoverOffsetX) > 0.15 ||
          Math.abs(item.targetHoverY - item.hoverOffsetY) > 0.15
        ) {
          active = true;
        } else {
          item.vx = 0;
          item.vy = 0;
          item.vRot = 0;
          item.rot = targetRot;
          item.hoverOffsetX = item.targetHoverX;
          item.hoverOffsetY = item.targetHoverY;
        }
      });

      // Pairwise chip-to-chip collision & bounce
      for (let i = 0; i < items.length; i += 1) {
        for (let j = i + 1; j < items.length; j += 1) {
          const a = items[i];
          const b = items[j];

          const ax = a.baseCenterX + a.x;
          const ay = a.baseCenterY + a.y;
          const bx = b.baseCenterX + b.x;
          const by = b.baseCenterY + b.y;

          const dx = bx - ax;
          const dy = by - ay;
          const overlapX = a.hw + b.hw + 4 - Math.abs(dx);
          const overlapY = a.hh + b.hh + 4 - Math.abs(dy);

          if (overlapX > 0 && overlapY > 0) {
            active = true;

            // Resolve along the shallowest axis for clean, jitter-free bounces
            let nx = 0;
            let ny = 0;
            let pen = 0;

            if (overlapX < overlapY) {
              nx = dx < 0 ? -1 : 1;
              pen = overlapX;
            } else {
              ny = dy < 0 ? -1 : 1;
              pen = overlapY;
            }

            if (a.dragging && !b.dragging) {
              b.x += nx * pen;
              b.y += ny * pen;
              const relVn = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
              const impulse = Math.max(relVn, 2.2) * (1 + RESTITUTION);
              b.vx += nx * impulse * 0.72 + a.vx * 0.35;
              b.vy += ny * impulse * 0.72 + a.vy * 0.35;
              b.vRot += clamp((nx !== 0 ? a.vy : a.vx) * 0.22 + nx * 2.4, -7, 7);
            } else if (b.dragging && !a.dragging) {
              a.x -= nx * pen;
              a.y -= ny * pen;
              const relVn = (b.vx - a.vx) * -nx + (b.vy - a.vy) * -ny;
              const impulse = Math.max(relVn, 2.2) * (1 + RESTITUTION);
              a.vx -= nx * impulse * 0.72 - b.vx * 0.35;
              a.vy -= ny * impulse * 0.72 - b.vy * 0.35;
              a.vRot += clamp((nx !== 0 ? b.vy : b.vx) * 0.22 - nx * 2.4, -7, 7);
            } else if (!a.dragging && !b.dragging) {
              // Both free: push each half-way apart and exchange elastic momentum
              a.x -= nx * pen * 0.5;
              a.y -= ny * pen * 0.5;
              b.x += nx * pen * 0.5;
              b.y += ny * pen * 0.5;

              const rvx = b.vx - a.vx;
              const rvy = b.vy - a.vy;
              const velAlongNormal = rvx * nx + rvy * ny;

              if (velAlongNormal < 0) {
                const jImpulse = (-(1 + RESTITUTION) * velAlongNormal) / 2;
                a.vx -= jImpulse * nx;
                a.vy -= jImpulse * ny;
                b.vx += jImpulse * nx;
                b.vy += jImpulse * ny;

                const spin = clamp(jImpulse * 0.35, -5, 5);
                a.vRot -= spin;
                b.vRot += spin;
              }
            }
          }
        }
      }

      // Apply transforms (add gentle hover offset visually without shifting physics anchor)
      items.forEach((item) => {
        if (item.dragging) {
          renderItem(item);
        } else {
          gsap.set(item.el, {
            x: clamp(item.x + item.hoverOffsetX, item.minX, item.maxX),
            y: clamp(item.y + item.hoverOffsetY, item.minY, item.maxY),
            rotation: item.rot,
          });
        }
      });

      if (active) {
        rafId = requestAnimationFrame(stepPhysics);
      } else {
        rafId = null;
        lastTime = 0;
      }
    };

    const wakePhysics = () => {
      if (rafId !== null) return;
      lastTime = 0;
      rafId = requestAnimationFrame(stepPhysics);
    };

    // Wait one frame for layout so offsetWidth/getBoundingClientRect are exact
    const initRaf = requestAnimationFrame(measure);

    const cleanups = [];

    // ── Drag handlers per chip (mouse & touch) ──
    items.forEach((item) => {
      const { el, baseRot } = item;

      const onPointerDown = (e) => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        e.preventDefault();

        measure();
        item.dragging = true;
        item.hoverOffsetX = 0;
        item.hoverOffsetY = 0;
        item.targetHoverX = 0;
        item.targetHoverY = 0;
        item.hoverRot = 0;
        item.vx = 0;
        item.vy = 0;
        item.vRot = 0;

        el.setPointerCapture(e.pointerId);
        el.classList.add(styles.isDragging);

        zIndexRef.current += 1;
        el.style.zIndex = String(zIndexRef.current);

        item.startX = e.clientX;
        item.startY = e.clientY;
        item.lastClientX = e.clientX;
        item.lastClientY = e.clientY;
        item.lastMoveTime = performance.now();
        item.originX = item.x;
        item.originY = item.y;

        gsap.to(el, { scale: 1.07, duration: 0.18, ease: 'power2.out' });
        wakePhysics();
      };

      const onPointerMove = (e) => {
        if (!item.dragging) return;

        const dx = e.clientX - item.startX;
        const dy = e.clientY - item.startY;
        const instVx = clamp(e.clientX - item.lastClientX, -28, 28);
        const instVy = clamp(e.clientY - item.lastClientY, -28, 28);
        item.lastClientX = e.clientX;
        item.lastClientY = e.clientY;
        item.lastMoveTime = performance.now();

        item.vx = instVx;
        item.vy = instVy;
        item.x = clamp(item.originX + dx, item.minX, item.maxX);
        item.y = clamp(item.originY + dy, item.minY, item.maxY);
        item.rot = (desktopMq.matches ? baseRot : 0) + clamp(instVx * 0.4, -10, 10);

        wakePhysics();
      };

      const endDrag = (e) => {
        if (!item.dragging) return;
        item.dragging = false;
        if (el.hasPointerCapture(e.pointerId)) {
          el.releasePointerCapture(e.pointerId);
        }
        el.classList.remove(styles.isDragging);

        // Only fling if released while actively moving (prevents phantom throw after pause)
        if (performance.now() - item.lastMoveTime > 80) {
          item.vx = 0;
          item.vy = 0;
        } else {
          item.vx = clamp(item.vx * 0.85, -22, 22);
          item.vy = clamp(item.vy * 0.85, -22, 22);
        }

        gsap.to(el, { scale: 1, duration: 0.34, ease: 'back.out(1.7)' });
        wakePhysics();
      };

      el.addEventListener('pointerdown', onPointerDown);
      el.addEventListener('pointermove', onPointerMove);
      el.addEventListener('pointerup', endDrag);
      el.addEventListener('pointercancel', endDrag);

      cleanups.push(() => {
        el.removeEventListener('pointerdown', onPointerDown);
        el.removeEventListener('pointermove', onPointerMove);
        el.removeEventListener('pointerup', endDrag);
        el.removeEventListener('pointercancel', endDrag);
      });
    });

    // ── Gentle hover push-away around each chip's current resting spot ──
    const onStageMove = (e) => {
      if (!finePointer || reducedMotion || !desktopMq.matches) return;

      const stageRect = cluster.getBoundingClientRect();
      const nx = (e.clientX - stageRect.left) / stageRect.width - 0.5;
      const ny = (e.clientY - stageRect.top) / stageRect.height - 0.5;

      items.forEach((item) => {
        if (item.dragging) return;

        const cx = stageRect.left + item.baseCenterX + item.x;
        const cy = stageRect.top + item.baseCenterY + item.y;
        const dx = cx - e.clientX;
        const dy = cy - e.clientY;
        const dist = Math.hypot(dx, dy);

        let ox = nx * 10 * item.depth;
        let oy = ny * 8 * item.depth;
        let oRot = nx * 4 * item.depth;

        const radius = 155;
        if (dist > 0 && dist < radius) {
          const force = (1 - dist / radius) * 14;
          ox += (dx / dist) * force;
          oy += (dy / dist) * force;
          oRot += (dx / dist) * force * 0.12;
        }

        item.targetHoverX = ox;
        item.targetHoverY = oy;
        item.hoverRot = oRot;
      });

      wakePhysics();
    };

    const onStageLeave = () => {
      items.forEach((item) => {
        item.targetHoverX = 0;
        item.targetHoverY = 0;
        item.hoverRot = 0;
      });
      wakePhysics();
    };

    const onResize = () => {
      measure();
      items.forEach((item) => {
        item.x = clamp(item.x, item.minX, item.maxX);
        item.y = clamp(item.y, item.minY, item.maxY);
        renderItem(item);
      });
    };

    const onMediaChange = () => {
      items.forEach((item) => {
        item.x = 0;
        item.y = 0;
        item.vx = 0;
        item.vy = 0;
        item.vRot = 0;
        item.hoverOffsetX = 0;
        item.hoverOffsetY = 0;
        item.targetHoverX = 0;
        item.targetHoverY = 0;
        item.hoverRot = 0;
        item.rot = desktopMq.matches ? item.baseRot : 0;
        renderItem(item);
      });
      requestAnimationFrame(measure);
    };

    cluster.addEventListener('pointermove', onStageMove, { passive: true });
    cluster.addEventListener('pointerleave', onStageLeave);
    window.addEventListener('resize', onResize, { passive: true });
    desktopMq.addEventListener('change', onMediaChange);

    return () => {
      cancelAnimationFrame(initRaf);
      if (rafId !== null) cancelAnimationFrame(rafId);
      cleanups.forEach((fn) => fn());
      cluster.removeEventListener('pointermove', onStageMove);
      cluster.removeEventListener('pointerleave', onStageLeave);
      window.removeEventListener('resize', onResize);
      desktopMq.removeEventListener('change', onMediaChange);
    };
  }, []);

  return (
    <section id="about" ref={sectionRef} className={styles.about}>
      <div className={styles.inner}>
        <div className={styles.metaRow}>
          <span className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            <span>About</span>
          </span>
        </div>

        {/* Top Split: Headline LEFT | Scattered Interactive + Colliding Draggable Tags RIGHT */}
        <div className={styles.topGrid}>
          <div className={styles.headlineWrap}>
            <h2 data-about-headline className={styles.headline}>
              Design gives your product a{' '}
              <span className={styles.headlineAccent}>voice</span>. Engineering
              gives it a <span className={styles.headlineAccent}>backbone</span>
              .
            </h2>
            <p data-about-headline className={styles.headlineClosing}>
              <span className={styles.closingRule} aria-hidden="true" />
              <span>I build both from the ground up.</span>
            </p>
          </div>

          <div
            ref={clusterRef}
            className={styles.badgeStage}
            aria-label="Interactive draggable capabilities and tools"
          >
            {CAPABILITIES.map((item, idx) => (
              <span
                key={item.label}
                ref={(el) => {
                  badgeRefs.current[idx] = el;
                }}
                data-about-badge
                data-cursor="pointer"
                data-cursor-label="DRAG"
                className={styles.badge}
                style={{
                  '--tag-x': item.x,
                  '--tag-y': item.y,
                }}
              >
                <span className={styles.badgeDot} aria-hidden="true" />
                <span>{item.label}</span>
              </span>
            ))}
          </div>
        </div>

        {/* 3-Column Editorial Breakdown */}
        <div data-about-columns className={styles.columns}>
          {COLUMNS.map((col) => (
            <article key={col.num} className={styles.column}>
              <div
                data-about-rule
                className={styles.columnRule}
                aria-hidden="true"
              />
              <div data-about-column className={styles.columnBody}>
                <div className={styles.columnHeader}>
                  <span className={styles.columnNum}>{col.num}</span>
                  <h3 className={styles.columnTitle}>{col.title}</h3>
                </div>
                <p className={styles.columnCopy}>{col.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
