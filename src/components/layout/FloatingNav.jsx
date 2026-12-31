'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowRightIcon } from '@/components/ui/Icons';
import styles from './FloatingNav.module.scss';

const NAV_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export default function FloatingNav({ isReady = true, basePath = '' }) {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  const resolveHref = (href) => {
    if (href.startsWith('/')) return href;
    return basePath ? `${basePath}${href}` : href;
  };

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
    <header
      className={`${styles.floatingHeader} ${visible ? styles.isVisible : ''}`}
      aria-hidden={!visible}
    >
      <nav className={styles.navPill} aria-label="Floating navigation">
        {NAV_LINKS.map((link) => {
          const resolved = resolveHref(link.href);
          const isCurrent = link.href.startsWith('/') && pathname === link.href;
          return (
            <a
              key={link.href}
              href={resolved}
              className={`${styles.navLink} ${isCurrent ? styles.isActive : ''}`}
              aria-current={isCurrent ? 'page' : undefined}
              tabIndex={tabIndex}
            >
              {link.label}
            </a>
          );
        })}
      </nav>

      <a
        href={resolveHref('#contact')}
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
  );
}
