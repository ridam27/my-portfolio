'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import CustomCursor from '@/components/motion/CustomCursor';
import FloatingNav from '@/components/layout/FloatingNav';
import Footer from '@/components/layout/Footer';
import { toggleMobileMenu, useMobileMenuOpen } from '@/lib/mobileMenu';
import styles from './LegalPage.module.scss';

const AVATAR_SRC = '/images/ridam-avatar.webp';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function LegalPage({ title, accent, updated, intro, sections }) {
  const [avatarOk, setAvatarOk] = useState(true);
  const menuOpen = useMobileMenuOpen();

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <CustomCursor />
      <FloatingNav isReady basePath="/" />

      <main className={styles.page}>
        <section id="top" className={styles.hero} data-cursor-theme="accent">
          <div className={styles.heroInner}>
            <div className={styles.topBar}>
              <Link href="/" className={styles.brandMark}>
                <span className={styles.avatar}>
                  {avatarOk ? (
                    <img
                      src={AVATAR_SRC}
                      alt="Ridam Satkar"
                      className={styles.avatarImg}
                      decoding="async"
                      onError={() => setAvatarOk(false)}
                    />
                  ) : (
                    'RS'
                  )}
                </span>
                <span className={styles.brandName}>Ridam Satkar</span>
              </Link>

              <nav className={styles.navPill} aria-label="Legal navigation">
                {NAV_LINKS.map((link) => (
                  <Link key={link.href} href={link.href} className={styles.navLink}>
                    {link.label}
                  </Link>
                ))}
              </nav>

              <button
                type="button"
                onClick={(e) => toggleMobileMenu(e.currentTarget)}
                className={`${styles.menuToggle} ${
                  menuOpen ? styles.isHidden : ''
                }`}
                aria-label="Open navigation menu"
                aria-expanded={menuOpen}
              >
                <span className={styles.menuLine} aria-hidden="true" />
                <span className={styles.menuLine} aria-hidden="true" />
              </button>
            </div>

            <div className={styles.heroCopy}>
              <h1 className={styles.title}>
                {title} <span className={styles.accent}>{accent}</span>
              </h1>
              <p className={styles.intro}>{intro}</p>
              <span className={styles.updated}>Last updated · {updated}</span>
            </div>
          </div>
        </section>

        <section className={styles.body}>
          <div className={styles.bodyInner}>
            {sections.map((section, idx) => (
              <article key={section.heading} className={styles.clause}>
                <span className={styles.clauseNum}>
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className={styles.clauseContent}>
                  <h2 className={styles.clauseHeading}>{section.heading}</h2>
                  {section.paragraphs.map((text, pIdx) => (
                    <p key={pIdx} className={styles.clauseText}>
                      {text}
                    </p>
                  ))}
                  {section.list && (
                    <ul className={styles.clauseList}>
                      {section.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}

            <div className={styles.contactNote}>
              <span>Questions about this page?</span>
              <a href="mailto:ridamsatkar1@gmail.com" className={styles.emailLink}>
                ridamsatkar1@gmail.com
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer isReady basePath="/" />
    </>
  );
}
