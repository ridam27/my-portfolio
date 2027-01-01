'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import gsap from 'gsap';
import styles from './PageTransition.module.scss';

const PANELS = Array.from({ length: 5 }, (_, i) => i);

const ROUTE_LABELS = {
  '/': 'HOME',
  '/about': 'ABOUT',
  '/work': 'WORK',
  '/services': 'SERVICES',
  '/contact': 'CONTACT',
  '/privacy': 'PRIVACY',
  '/terms': 'TERMS',
  '/work/vanodhan-herbs': 'VANODHAN HERBS',
  '/work/all-in-cards': 'ALL IN CARDS',
  '/work/homeoville': 'HOMEOVILLE',
  '/work/gis-digital-twin': '3D GIS & DIGITAL TWIN',
  '/work/gym-management-portal': 'GYM MANAGEMENT PORTAL',
  '/work/event-management-portal': 'EVENT MANAGEMENT PORTAL',
};

function getTransitionLabel(pathname, hash) {
  if (pathname === '/' && hash) {
    const clean = hash.replace(/^#/, '').trim();
    if (clean) return clean.replace(/-/g, ' ').toUpperCase();
  }
  if (ROUTE_LABELS[pathname]) return ROUTE_LABELS[pathname];
  const segment = pathname.split('/').filter(Boolean).pop();
  if (!segment) return 'HOME';
  return segment.replace(/-/g, ' ').toUpperCase();
}

export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();

  const rootRef = useRef(null);
  const paperPanelRefs = useRef([]);
  const orangePanelRefs = useRef([]);
  const wordRef = useRef(null);
  const busyRef = useRef(false);
  const waitingRef = useRef(null);
  const holdTimerRef = useRef(null);
  const revealFnRef = useRef(null);

  const [label, setLabel] = useState('HOME');
  const [active, setActive] = useState(false);

  // Wait for both destination route paint AND minimum readable wordmark hold
  useEffect(() => {
    const pending = waitingRef.current;
    if (!pending) return undefined;
    if (pathname !== pending.pathname) return undefined;

    waitingRef.current = null;
    if (pending.fallbackId) window.clearTimeout(pending.fallbackId);

    const remaining = Math.max(0, pending.holdUntil - performance.now());

    holdTimerRef.current = window.setTimeout(() => {
      holdTimerRef.current = null;
      if (pending.hash) {
        const targetEl = document.getElementById(pending.hash.slice(1));
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'auto', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      revealFnRef.current?.();
    }, remaining);

    return () => {
      if (holdTimerRef.current) {
        window.clearTimeout(holdTimerRef.current);
        holdTimerRef.current = null;
      }
    };
  }, [pathname]);

  useEffect(() => {
    const paperPanels = paperPanelRefs.current.filter(Boolean);
    const orangePanels = orangePanelRefs.current.filter(Boolean);
    const word = wordRef.current;
    if (!paperPanels.length || !orangePanels.length || !word) return undefined;

    gsap.set([paperPanels, orangePanels], {
      scaleY: 0,
      transformOrigin: 'top center',
    });
    gsap.set(word, { y: 0, yPercent: 110, opacity: 0 });

    // Phase 2: Orange curtain wipes away the Warm White + wordmark, then unveils new page
    const reveal = () => {
      const tl = gsap.timeline({
        onComplete: () => {
          busyRef.current = false;
          setActive(false);
          document.body.classList.remove('is-transitioning');
        },
      });

      tl.set(orangePanels, { transformOrigin: 'bottom center', scaleY: 0 })
        .to(orangePanels, {
          scaleY: 1,
          duration: 0.44,
          stagger: { each: 0.04, from: 'center' },
          ease: 'power4.inOut',
          force3D: true,
        })
        .to(
          word,
          {
            yPercent: -28,
            opacity: 0,
            duration: 0.3,
            ease: 'power3.in',
            force3D: true,
          },
          0.1
        )
        .set(paperPanels, { scaleY: 0 })
        .set(orangePanels, { transformOrigin: 'top center' })
        .to(orangePanels, {
          scaleY: 0,
          duration: 0.52,
          stagger: { each: 0.045, from: 'center' },
          ease: 'power4.inOut',
          force3D: true,
        });
    };

    revealFnRef.current = reveal;

    const handleClick = (e) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const anchor = e.target.closest?.('a[href]');
      if (!anchor) return;
      if (anchor.hasAttribute('download')) return;
      if (anchor.target && anchor.target !== '_self') return;

      const rawHref = anchor.getAttribute('href');
      if (!rawHref) return;
      if (
        rawHref.startsWith('#') ||
        rawHref.startsWith('mailto:') ||
        rawHref.startsWith('tel:')
      ) {
        return;
      }

      let url;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      if (prefersReducedMotion) return;

      e.preventDefault();
      if (busyRef.current) return;

      busyRef.current = true;
      setLabel(getTransitionLabel(url.pathname, url.hash));
      setActive(true);
      document.body.classList.add('is-transitioning');

      const destHref = `${url.pathname}${url.search}${url.hash}`;

      // Phase 1: Warm White curtain sweeps in and presents the destination name
      const tl = gsap.timeline({
        onComplete: () => {
          const fallbackId = window.setTimeout(() => {
            if (waitingRef.current) {
              waitingRef.current = null;
              reveal();
            }
          }, 2600);

          waitingRef.current = {
            pathname: url.pathname,
            hash: url.hash,
            holdUntil: performance.now() + 650,
            fallbackId,
          };

          if (url.pathname === '/') {
            window.__rsSkipIntro = true;
          }

          router.push(destHref, { scroll: false });
        },
      });

      tl.set(paperPanels, { transformOrigin: 'bottom center', scaleY: 0 })
        .set(orangePanels, { transformOrigin: 'bottom center', scaleY: 0 })
        .to(paperPanels, {
          scaleY: 1,
          duration: 0.48,
          stagger: { each: 0.04, from: 'center' },
          ease: 'power4.inOut',
          force3D: true,
        })
        .fromTo(
          word,
          { y: 0, yPercent: 110, opacity: 0 },
          {
            y: 0,
            yPercent: 0,
            opacity: 1,
            duration: 0.44,
            ease: 'power4.out',
            force3D: true,
          },
          0.26
        );
    };

    document.addEventListener('click', handleClick, true);
    return () => {
      document.removeEventListener('click', handleClick, true);
      if (waitingRef.current?.fallbackId) {
        window.clearTimeout(waitingRef.current.fallbackId);
      }
      if (holdTimerRef.current) {
        window.clearTimeout(holdTimerRef.current);
      }
      document.body.classList.remove('is-transitioning');
    };
  }, [router]);

  return (
    <div
      ref={rootRef}
      className={`${styles.root} ${active ? styles.isActive : ''}`}
      aria-hidden="true"
    >
      {/* Layer 1: Warm White curtain presenting the destination name */}
      <div className={`${styles.shutterLayer} ${styles.paperLayer}`}>
        {PANELS.map((panel, idx) => (
          <div
            key={`p-${panel}`}
            ref={(el) => {
              paperPanelRefs.current[idx] = el;
            }}
            className={styles.paperPanel}
          />
        ))}
      </div>

      {/* Layer 2: Destination wordmark on Warm White */}
      <div className={styles.wordLayer}>
        <div className={styles.wordMask}>
          <span
            ref={wordRef}
            className={`${styles.word} ${
              label.length > 14
                ? styles.isLong
                : label.length > 8
                  ? styles.isMedium
                  : ''
            }`}
          >
            {label}
            <span className={styles.dot}>.</span>
          </span>
        </div>
      </div>

      {/* Layer 3: Signal Orange wipe sweeping over the name and revealing the page */}
      <div className={`${styles.shutterLayer} ${styles.orangeLayer}`}>
        {PANELS.map((panel, idx) => (
          <div
            key={`o-${panel}`}
            ref={(el) => {
              orangePanelRefs.current[idx] = el;
            }}
            className={styles.orangePanel}
          />
        ))}
      </div>
    </div>
  );
}
