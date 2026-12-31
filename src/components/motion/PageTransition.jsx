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
  const panelRefs = useRef([]);
  const wordRef = useRef(null);
  const busyRef = useRef(false);
  const waitingRef = useRef(null);
  const revealFnRef = useRef(null);

  const [label, setLabel] = useState('HOME');
  const [active, setActive] = useState(false);

  // Trigger reveal once Next.js mounts the destination pathname
  useEffect(() => {
    const pending = waitingRef.current;
    if (!pending) return undefined;
    if (pathname !== pending.pathname) return undefined;

    waitingRef.current = null;
    if (pending.fallbackId) window.clearTimeout(pending.fallbackId);

    const timer = window.setTimeout(() => {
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
    }, 90);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    const panels = panelRefs.current.filter(Boolean);
    const word = wordRef.current;
    if (!panels.length || !word) return undefined;

    gsap.set(panels, { scaleY: 0, transformOrigin: 'top center' });
    gsap.set(word, { yPercent: 115, opacity: 0 });

    const reveal = () => {
      const tl = gsap.timeline({
        onComplete: () => {
          busyRef.current = false;
          setActive(false);
          document.body.classList.remove('is-transitioning');
        },
      });

      tl.to(word, {
        yPercent: -45,
        opacity: 0,
        duration: 0.24,
        ease: 'power3.in',
        force3D: true,
      })
        .set(panels, { transformOrigin: 'top center' })
        .to(
          panels,
          {
            scaleY: 0,
            duration: 0.5,
            stagger: { each: 0.04, from: 'center' },
            ease: 'power4.inOut',
            force3D: true,
          },
          0.08
        );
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

      // Same page (ignore pure hash jumps)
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
            fallbackId,
          };

          if (url.pathname === '/') {
            window.__rsSkipIntro = true;
          }

          router.push(destHref, { scroll: false });
        },
      });

      tl.set(panels, { transformOrigin: 'bottom center', scaleY: 0 })
        .set(word, { yPercent: 115, opacity: 0 })
        .to(panels, {
          scaleY: 1,
          duration: 0.44,
          stagger: { each: 0.04, from: 'center' },
          ease: 'power4.inOut',
          force3D: true,
        })
        .to(
          word,
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.34,
            ease: 'power4.out',
            force3D: true,
          },
          0.22
        );
    };

    document.addEventListener('click', handleClick, true);
    return () => {
      document.removeEventListener('click', handleClick, true);
      if (waitingRef.current?.fallbackId) {
        window.clearTimeout(waitingRef.current.fallbackId);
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
      <div className={styles.shutterLayer}>
        {PANELS.map((panel, idx) => (
          <div
            key={panel}
            ref={(el) => {
              panelRefs.current[idx] = el;
            }}
            className={styles.panel}
          />
        ))}
      </div>

      <div className={styles.wordLayer}>
        <div className={styles.wordMask}>
          <span ref={wordRef} className={styles.word}>
            {label}
            <span className={styles.dot}>.</span>
          </span>
        </div>
      </div>
    </div>
  );
}
