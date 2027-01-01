'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowRightIcon } from '@/components/ui/Icons';
import MobileMenu from './MobileMenu';
import styles from './FloatingNav.module.scss';

const HOME_LINKS = [
  { href: '/work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

const SUBPAGE_LINKS = [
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

export default function FloatingNav({ isReady = true, basePath = '' }) {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  const isContact = pathname === '/contact';
  const isWork = pathname?.startsWith('/work');
  const isLegal = pathname === '/privacy' || pathname === '/terms';
  const isSubpage = Boolean(basePath) || (pathname && pathname !== '/');
  const links = isLegal
    ? LEGAL_LINKS
    : isContact
      ? CONTACT_LINKS
      : isWork
        ? WORK_LINKS
        : isSubpage
          ? SUBPAGE_LINKS
          : HOME_LINKS;
  const ctaHref = isContact ? '#top' : '/contact';

  useEffect(() => {
    if (!isReady) return undefined;

    const hero = document.getElementById('top');
    if (!hero) return undefined;

    // Show once most of the hero has scrolled past; hide cleanly on return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting);
      },
      { threshold: 0.16 }
    );

    observer.observe(hero);

    return () => observer.disconnect();
  }, [isReady]);

  const tabIndex = visible ? 0 : -1;

  return (
    <>
      <header
        className={`${styles.floatingHeader} ${visible ? styles.isVisible : ''}`}
        aria-hidden={!visible}
      >
        <nav className={styles.navPill} aria-label="Floating navigation">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={styles.navLink}
              tabIndex={tabIndex}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="/contact"
          className={styles.ctaPill}
          data-cursor-theme="accent"
          data-cursor-label="TALK"
          tabIndex={tabIndex}
        >
          <span>Start a project</span>
          <span className={styles.ctaArrow} aria-hidden="true">
            <span>
              <ArrowRightIcon size={14} />
            </span>
            <span>
              <ArrowRightIcon size={14} />
            </span>
          </span>
        </a>
      </header>

      <MobileMenu isReady={isReady} />
    </>
  );
}
