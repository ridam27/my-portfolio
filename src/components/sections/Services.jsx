'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRightIcon, ArrowUpRightIcon } from '@/components/ui/Icons';
import styles from './Services.module.scss';

gsap.registerPlugin(ScrollTrigger);

// Drop real images into public/images/ using these filenames and they replace the placeholders automatically
const SERVICES = [
  {
    num: '01',
    title: 'Web design',
    copy: 'Custom websites designed from a blank canvas for visual clarity, structure, and intent.',
    image: '/images/service-web-design.webp',
    bg: 'linear-gradient(135deg, #242424 0%, #171717 65%, #3d1d11 100%)',
  },
  {
    num: '02',
    title: 'Development',
    copy: 'Clean, responsive builds engineered from scratch to load fast and scale effortlessly.',
    image: '/images/service-development.webp',
    bg: 'linear-gradient(135deg, #1b1b1b 0%, #2a2a2a 55%, #171717 100%)',
  },
  {
    num: '03',
    title: 'Brand identity',
    copy: 'Logos, typography, and cohesive visual systems crafted to give your product a distinct voice.',
    image: '/images/service-brand-identity.webp',
    bg: 'linear-gradient(135deg, #e04a14 0%, #ff5a1f 55%, #241914 100%)',
  },
  {
    num: '04',
    title: 'E-commerce',
    copy: 'High-converting online stores built for speed, from product discovery to seamless checkout.',
    image: '/images/service-ecommerce.webp',
    bg: 'linear-gradient(135deg, #262320 0%, #171717 60%, #4d2211 100%)',
  },
  {
    num: '05',
    title: 'Care & support',
    copy: 'Ongoing updates, speed tuning, and technical maintenance long after launch day.',
    image: '/images/service-care-support.webp',
    bg: 'linear-gradient(135deg, #202020 0%, #2f2924 60%, #171717 100%)',
  },
];

export default function Services({ isReady = true }) {
  const sectionRef = useRef(null);
  const listRef = useRef(null);
  const previewRef = useRef(null);
  const imgRefs = useRef([]);

  const [activeIdx, setActiveIdx] = useState(null);
  const [loadedMap, setLoadedMap] = useState({});

  useEffect(() => {
    if (!isReady) return undefined;
    ScrollTrigger.refresh();
    return undefined;
  }, [isReady]);

  // Detect any already-cached service images
  useEffect(() => {
    const initial = {};
    imgRefs.current.forEach((img, idx) => {
      if (img && img.complete && img.naturalWidth > 0) {
        initial[idx] = true;
      }
    });
    if (Object.keys(initial).length > 0) {
      setLoadedMap((prev) => ({ ...prev, ...initial }));
    }
  }, []);

  // Scroll-triggered entrance choreography
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('[data-services-head]', {
        y: 42,
        opacity: 0,
        duration: 0.88,
        stagger: 0.1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from('[data-services-row]', {
        y: 30,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: listRef.current,
          start: 'top 84%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  // Cursor-following floating preview card (desktop fine pointer only)
  useEffect(() => {
    const list = listRef.current;
    const preview = previewRef.current;
    if (!list || !preview) return undefined;

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!finePointer) return undefined;

    const xTo = gsap.quickTo(preview, 'x', { duration: 0.42, ease: 'power3.out' });
    const yTo = gsap.quickTo(preview, 'y', { duration: 0.42, ease: 'power3.out' });
    const rTo = gsap.quickTo(preview, 'rotation', {
      duration: 0.55,
      ease: 'power3.out',
    });

    let visible = false;
    let lastX = 0;

    const clampRot = (v) => Math.min(7, Math.max(-7, v));

    const handleMove = (e) => {
      const pw = preview.offsetWidth || 280;
      const ph = preview.offsetHeight || 210;
      let targetX = e.clientX + 28;
      if (targetX + pw > window.innerWidth - 16) {
        targetX = e.clientX - pw - 24;
      }
      const targetY = Math.min(
        window.innerHeight - ph - 16,
        Math.max(16, e.clientY - ph / 2)
      );
      const vx = lastX ? (e.clientX - lastX) * 0.18 : 0;
      lastX = e.clientX;

      if (!visible) {
        visible = true;
        gsap.set(preview, { x: targetX, y: targetY });
        gsap.to(preview, {
          opacity: 1,
          scale: 1,
          duration: reducedMotion ? 0.15 : 0.35,
          ease: 'power3.out',
        });
      } else if (reducedMotion) {
        gsap.set(preview, { x: targetX, y: targetY });
      } else {
        xTo(targetX);
        yTo(targetY);
        rTo(clampRot(vx));
      }
    };

    const handleLeave = () => {
      visible = false;
      lastX = 0;
      setActiveIdx(null);
      gsap.to(preview, {
        opacity: 0,
        scale: 0.84,
        rotation: 0,
        duration: reducedMotion ? 0.15 : 0.28,
        ease: 'power3.in',
      });
    };

    list.addEventListener('pointermove', handleMove, { passive: true });
    list.addEventListener('pointerleave', handleLeave);

    return () => {
      list.removeEventListener('pointermove', handleMove);
      list.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return (
    <section id="services" ref={sectionRef} className={styles.services}>
      <div className={styles.inner}>
        <div className={styles.metaRow}>
          <span className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            <span>Services</span>
          </span>
        </div>

        <div className={styles.headerGrid}>
          <h2 data-services-head className={styles.headline}>
            What I bring to{' '}
            <span className={styles.headlineAccent}>your corner</span>
          </h2>

          <div data-services-head className={styles.headerAside}>
            <p className={styles.subcopy}>
              Great ideas start fragile. I&rsquo;m here to design with heart and
              engineer to last.
            </p>
            <a href="#contact" className={styles.ctaLink}>
              <span>Tell me what you&rsquo;re building</span>
              <span className={styles.ctaArrow} aria-hidden="true">
                <ArrowRightIcon size={14} />
              </span>
            </a>
          </div>
        </div>

        <ul ref={listRef} className={styles.list}>
          {SERVICES.map((service, idx) => (
            <li
              key={service.num}
              data-services-row
              data-cursor="pointer"
              className={styles.row}
              onPointerEnter={() => setActiveIdx(idx)}
            >
              <div className={styles.rowContent}>
                <div className={styles.rowTitleWrap}>
                  <span className={styles.rowNum}>{service.num}</span>
                  <h3 className={styles.rowTitle}>{service.title}</h3>
                </div>
                <p className={styles.rowCopy}>{service.copy}</p>
                <span className={styles.rowIcon} aria-hidden="true">
                  <ArrowUpRightIcon size={20} />
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Floating hover preview card (shows real image automatically once placed in public/images/) */}
      <div ref={previewRef} className={styles.preview} aria-hidden="true">
        {SERVICES.map((service, idx) => {
          const isLoaded = Boolean(loadedMap[idx]);
          return (
            <div
              key={service.num}
              className={`${styles.previewSlide} ${
                activeIdx === idx ? styles.isActive : ''
              }`}
            >
              <div
                className={styles.previewPlaceholder}
                style={{ background: service.bg }}
              >
                <div className={styles.previewTop}>
                  <span className={styles.previewNum}>{service.num}</span>
                  <span className={styles.previewTag}>Preview</span>
                </div>
                <div>
                  <div className={styles.previewTitle}>{service.title}</div>
                  <div className={styles.previewHint}>{service.image}</div>
                </div>
              </div>

              <img
                ref={(el) => {
                  imgRefs.current[idx] = el;
                }}
                src={service.image}
                alt=""
                decoding="async"
                className={`${styles.previewImg} ${
                  isLoaded ? styles.isLoaded : ''
                }`}
                onLoad={() =>
                  setLoadedMap((prev) => ({ ...prev, [idx]: true }))
                }
                onError={() =>
                  setLoadedMap((prev) => ({ ...prev, [idx]: false }))
                }
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
