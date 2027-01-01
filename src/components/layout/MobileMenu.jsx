'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowDownIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  GitHubIcon,
  LeetCodeIcon,
  LinkedInIcon,
} from '@/components/ui/Icons';
import { emitMobileMenuState, onMobileMenuToggle } from '@/lib/mobileMenu';
import styles from './MobileMenu.module.scss';

const RESUME_SRC = '/images/ridam-resume.pdf';
const AVATAR_SRC = '/images/ridam-avatar.webp';

const HOME_LINKS = [
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '/contact', label: 'Contact' },
];

const ABOUT_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/#services', label: 'Services' },
  { href: '/contact', label: 'Contact' },
];

const WORK_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/#services', label: 'Services' },
  { href: '/contact', label: 'Contact' },
];

const CONTACT_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/#services', label: 'Services' },
];

const LEGAL_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

const SOCIALS = [
  { name: 'GitHub', href: 'https://github.com/ridam27', Icon: GitHubIcon },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/ridam27', Icon: LinkedInIcon },
  { name: 'LeetCode', href: 'https://leetcode.com/u/ridam27', Icon: LeetCodeIcon },
];

function getLinks(pathname) {
  if (pathname === '/about') return ABOUT_LINKS;
  if (pathname?.startsWith('/work')) return WORK_LINKS;
  if (pathname === '/contact') return CONTACT_LINKS;
  if (pathname === '/privacy' || pathname === '/terms') return LEGAL_LINKS;
  return HOME_LINKS;
}

export default function MobileMenu({ isReady = true }) {
  const pathname = usePathname();
  const isHome = !pathname || pathname === '/';
  const links = getLinks(pathname);

  const floatBtnRef = useRef(null);
  const openRafRef = useRef(null);
  const closeTimerRef = useRef(null);
  const isOpenRef = useRef(false);

  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [pinnedRect, setPinnedRect] = useState(null);
  const [origin, setOrigin] = useState({ x: 320, y: 36, r: 21 });
  const [avatarOk, setAvatarOk] = useState(true);

  useEffect(() => {
    isOpenRef.current = isOpen;
  }, [isOpen]);

  const computeOrigin = useCallback((rect) => {
    if (rect && rect.width > 0) {
      return {
        x: Math.round(rect.left + rect.width / 2),
        y: Math.round(rect.top + rect.height / 2),
        r: Math.round(rect.width / 2),
      };
    }
    const vw = typeof window !== 'undefined' ? window.innerWidth : 390;
    return { x: vw - 40, y: 38, r: 21 };
  }, []);

  const clearTimers = useCallback(() => {
    if (openRafRef.current) {
      cancelAnimationFrame(openRafRef.current);
      openRafRef.current = null;
    }
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openFromRect = useCallback(
    (rect, pinToButton) => {
      clearTimers();
      setOrigin(computeOrigin(rect));
      setPinnedRect(pinToButton && rect ? rect : null);
      setMounted(true);
      emitMobileMenuState(true);

      // Paint 1 frame at the button's exact circle before expanding outward
      openRafRef.current = requestAnimationFrame(() => {
        openRafRef.current = requestAnimationFrame(() => {
          setIsOpen(true);
          openRafRef.current = null;
        });
      });
    },
    [clearTimers, computeOrigin]
  );

  const closeMenu = useCallback(() => {
    if (!isOpenRef.current && !mounted) return;
    clearTimers();
    setIsOpen(false);

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    closeTimerRef.current = window.setTimeout(
      () => {
        closeTimerRef.current = null;
        setMounted(false);
        setPinnedRect(null);
        emitMobileMenuState(false);
      },
      reducedMotion ? 0 : 520
    );
  }, [clearTimers, mounted]);

  const handleToggleFromHero = useCallback(
    (rect) => {
      if (isOpenRef.current || mounted) {
        closeMenu();
      } else {
        openFromRect(rect, true);
      }
    },
    [closeMenu, mounted, openFromRect]
  );

  const handleFloatingClick = () => {
    if (isOpen || mounted) {
      closeMenu();
      return;
    }
    const rect = floatBtnRef.current?.getBoundingClientRect?.() || null;
    openFromRect(rect, false);
  };

  // Listen to hero inline hamburger triggers
  useEffect(() => {
    return onMobileMenuToggle(handleToggleFromHero);
  }, [handleToggleFromHero]);

  // Show floating hamburger as soon as the hero (#top) scrolls out of view
  useEffect(() => {
    if (!isReady) return undefined;

    const hero = document.getElementById('top');
    if (!hero) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setScrolledPastHero(!entry.isIntersecting);
      },
      { threshold: 0.12 }
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, [isReady]);

  // Lock body scroll, close on Escape or desktop breakpoint resize
  useEffect(() => {
    if (!mounted) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const mq = window.matchMedia(isHome ? '(min-width: 1024px)' : '(min-width: 768px)');
    const onKey = (e) => {
      if (e.key === 'Escape') closeMenu();
    };
    const onResize = (e) => {
      if (e.matches) closeMenu();
    };

    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onResize);
    };
  }, [closeMenu, isHome, mounted]);

  // Reset cleanly on route change or unmount
  useEffect(() => {
    if (mounted) {
      clearTimers();
      setIsOpen(false);
      setMounted(false);
      setPinnedRect(null);
      emitMobileMenuState(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    return () => {
      clearTimers();
      emitMobileMenuState(false);
    };
  }, [clearTimers]);

  const showFloatingBtn = scrolledPastHero || mounted;
  const tabIndex = isOpen ? 0 : -1;

  // When opened from the hero button, anchor the morphing X right where the user tapped
  const btnStyle = pinnedRect
    ? {
        top: `${Math.round(pinnedRect.top)}px`,
        left: `${Math.round(pinnedRect.left)}px`,
        right: 'auto',
        width: `${Math.round(pinnedRect.width)}px`,
        height: `${Math.round(pinnedRect.height)}px`,
      }
    : undefined;

  const overlayStyle = {
    '--origin-x': `${origin.x}px`,
    '--origin-y': `${origin.y}px`,
    '--origin-r': `${origin.r}px`,
  };

  return (
    <div className={`${styles.scope} ${isHome ? styles.maxLg : styles.maxMd}`}>
      {/* Single morphing button: floats in when hero leaves, morphs = <-> X on open/close */}
      <button
        ref={floatBtnRef}
        type="button"
        onClick={handleFloatingClick}
        style={btnStyle}
        className={`${styles.floatToggle} ${
          showFloatingBtn ? styles.isVisible : ''
        } ${isOpen ? styles.isOpen : ''} ${
          pinnedRect ? styles.isPinned : ''
        }`}
        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={isOpen}
        aria-controls="global-mobile-menu"
        tabIndex={showFloatingBtn ? 0 : -1}
      >
        <span className={styles.toggleLine} aria-hidden="true" />
        <span className={styles.toggleLine} aria-hidden="true" />
      </button>

      {/* Fullscreen radial-origin Carbon overlay */}
      <div
        id="global-mobile-menu"
        style={overlayStyle}
        className={`${styles.overlay} ${mounted ? styles.isMounted : ''} ${
          isOpen ? styles.isOpen : ''
        }`}
        aria-hidden={!isOpen}
      >
        <div className={styles.topRow}>
          <Link
            href="/"
            className={styles.brand}
            onClick={closeMenu}
            tabIndex={tabIndex}
          >
            <span className={styles.brandAvatar}>
              {avatarOk ? (
                <img
                  src={AVATAR_SRC}
                  alt="Ridam Satkar"
                  className={styles.brandAvatarImg}
                  decoding="async"
                  onError={() => setAvatarOk(false)}
                />
              ) : (
                'RS'
              )}
            </span>
            <span>Ridam Satkar</span>
          </Link>
        </div>

        <nav className={styles.nav} aria-label="Mobile navigation">
          {links.map((link, idx) => {
            const isHash = link.href.startsWith('#');
            const Tag = isHash ? 'a' : Link;
            return (
              <div
                key={link.href}
                className={styles.linkRow}
                style={{ '--i': idx }}
              >
                <div className={styles.linkMask}>
                  <Tag
                    href={link.href}
                    className={styles.navLink}
                    onClick={closeMenu}
                    tabIndex={tabIndex}
                  >
                    <span className={styles.linkNum}>0{idx + 1}</span>
                    <span className={styles.linkText}>{link.label}</span>
                    <span className={styles.linkArrow} aria-hidden="true">
                      <ArrowUpRightIcon size={22} />
                    </span>
                  </Tag>
                </div>
                <span className={styles.separator} aria-hidden="true" />
              </div>
            );
          })}
        </nav>

        <div className={styles.bottom}>
          <div className={styles.actionRow}>
            <Link
              href="/contact"
              className={styles.primaryBtn}
              onClick={closeMenu}
              tabIndex={tabIndex}
            >
              <span>Start a project</span>
              <span className={styles.primaryArrow} aria-hidden="true">
                <span>
                  <ArrowRightIcon size={14} />
                </span>
                <span>
                  <ArrowRightIcon size={14} />
                </span>
              </span>
            </Link>

            <a
              href={RESUME_SRC}
              download="Ridam-Satkar-Resume.pdf"
              className={styles.secondaryBtn}
              onClick={closeMenu}
              tabIndex={tabIndex}
            >
              <span>Download CV</span>
              <span className={styles.secondaryArrow} aria-hidden="true">
                <span>
                  <ArrowDownIcon size={14} />
                </span>
                <span>
                  <ArrowDownIcon size={14} />
                </span>
              </span>
            </a>
          </div>

          <div className={styles.metaRow}>
            <span className={styles.avail}>
              <span className={styles.availDot} aria-hidden="true" />
              <span>Available for work</span>
            </span>

            <ul className={styles.socials} aria-label="Social links">
              {SOCIALS.map(({ name, href, Icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className={styles.socialBtn}
                    tabIndex={tabIndex}
                  >
                    <Icon size={15} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
