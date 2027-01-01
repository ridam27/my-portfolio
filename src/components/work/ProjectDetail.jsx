'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CustomCursor from '@/components/motion/CustomCursor';
import FloatingNav from '@/components/layout/FloatingNav';
import Footer from '@/components/layout/Footer';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  GitHubIcon,
} from '@/components/ui/Icons';
import { toggleMobileMenu, useMobileMenuOpen } from '@/lib/mobileMenu';
import { PROJECTS } from '@/data/projects';
import styles from './ProjectDetail.module.scss';

gsap.registerPlugin(ScrollTrigger);

const AVATAR_SRC = '/images/ridam-avatar.webp';

function ArtworkSlot({ src, alt, priority = false }) {
  return (
    <div className={styles.artSlot}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={styles.artImg}
      />
    </div>
  );
}

export default function ProjectDetail({ project }) {
  const pageRef = useRef(null);
  const progressRef = useRef(null);
  const tiltRef = useRef(null);
  const chapterRefs = useRef([]);

  const menuOpen = useMobileMenuOpen();
  const [avatarOk, setAvatarOk] = useState(true);
  const [activeChapter, setActiveChapter] = useState(0);

  const projIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = PROJECTS[(projIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(projIdx + 1) % PROJECTS.length];

  const chapters = [
    { num: '01', id: 'ch-challenge', title: 'The Challenge', body: project.challenge },
    { num: '02', id: 'ch-approach', title: 'The Architecture', body: project.solution },
    { num: '03', id: 'ch-outcome', title: 'The Outcome', body: project.result },
  ];

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, [project.slug]);

  // Live top reading ruler driven directly by scroll progress
  useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return undefined;

    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${pct})`;
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  // Entrance & scroll-reveal choreography
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return undefined;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('[data-pd-hero]', {
        y: 38,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power4.out',
        clearProps: 'transform',
      });

      gsap.from('[data-pd-metric]', {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-pd-metrics]',
          start: 'top 86%',
          once: true,
        },
      });

      gsap.from('[data-pd-stack-row]', {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.05,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-pd-stack]',
          start: 'top 84%',
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, [project.slug]);

  // 3D tilt on hero artwork slab
  useEffect(() => {
    const card = tiltRef.current;
    if (!card) return undefined;

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (!finePointer || reducedMotion) return undefined;

    const rx = gsap.quickTo(card, 'rotationX', { duration: 0.5, ease: 'power3.out' });
    const ry = gsap.quickTo(card, 'rotationY', { duration: 0.5, ease: 'power3.out' });

    const onMove = (e) => {
      const r = card.getBoundingClientRect();
      rx(((e.clientY - r.top) / r.height - 0.5) * -9);
      ry(((e.clientX - r.left) / r.width - 0.5) * 11);
    };
    const onLeave = () => {
      rx(0);
      ry(0);
    };

    card.addEventListener('pointermove', onMove, { passive: true });
    card.addEventListener('pointerleave', onLeave);
    return () => {
      card.removeEventListener('pointermove', onMove);
      card.removeEventListener('pointerleave', onLeave);
    };
  }, [project.slug]);

  // Track active story chapter for sticky left counter
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const idx = Number(entry.target.getAttribute('data-ch-idx'));
          if (!Number.isNaN(idx)) setActiveChapter(idx);
        });
      },
      { rootMargin: '-32% 0px -46% 0px', threshold: 0.1 }
    );

    chapterRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [project.slug]);

  return (
    <>
      <CustomCursor />
      <FloatingNav isReady basePath="/" />

      {/* Live top reading progress ruler */}
      <div className={styles.scrollRail} aria-hidden="true">
        <span ref={progressRef} className={styles.scrollFill} />
      </div>

      <main ref={pageRef} className={styles.page}>
        {/* ── BAND 1: KINETIC SPLIT DOSSIER HERO ── */}
        <section id="top" className={styles.hero} data-cursor-theme="accent">
          <div className={styles.heroInner}>
            <div className={styles.topBar}>
              <div className={styles.topLeft}>
                <Link href="/work" className={styles.backPill}>
                  <ArrowLeftIcon size={14} />
                  <span>All work</span>
                </Link>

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
              </div>

              <div className={styles.topRight}>
                <span className={styles.indexPill}>
                  {project.id} / 0{PROJECTS.length}
                </span>

                <button
                  type="button"
                  onClick={(e) => toggleMobileMenu(e.currentTarget)}
                  className={`${styles.menuToggle} ${
                    menuOpen ? styles.isHidden : ''
                  }`}
                  aria-label="Open navigation menu"
                  aria-expanded={menuOpen}
                  aria-controls="global-mobile-menu"
                >
                  <span className={styles.menuLine} aria-hidden="true" />
                  <span className={styles.menuLine} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className={styles.heroGrid}>
              {/* Left Editorial Dossier Poster Slab */}
              <div className={styles.posterSlab}>
                <div data-pd-hero className={styles.wordBlock}>
                  <h1 className={styles.title}>{project.title}</h1>
                  <p className={styles.summary}>{project.summary}</p>
                </div>

                <div data-pd-hero className={styles.heroBottom}>
                  <dl className={styles.metaGrid}>
                    <div>
                      <dt>Role</dt>
                      <dd>{project.role}</dd>
                    </div>
                    <div>
                      <dt>Client</dt>
                      <dd>{project.client}</dd>
                    </div>
                    <div>
                      <dt>Year</dt>
                      <dd>{project.year}</dd>
                    </div>
                    <div>
                      <dt>Status</dt>
                      <dd>{project.status}</dd>
                    </div>
                  </dl>

                  <div className={styles.heroActions}>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.primaryBtn}
                        data-cursor-label="LIVE"
                      >
                        <span>Visit live site</span>
                        <span className={styles.btnArrow} aria-hidden="true">
                          <span>
                            <ArrowUpRightIcon size={14} />
                          </span>
                          <span>
                            <ArrowUpRightIcon size={14} />
                          </span>
                        </span>
                      </a>
                    )}

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.ghostBtn}
                        data-cursor-label="CODE"
                      >
                        <GitHubIcon size={15} />
                        <span>GitHub repo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Right 3D Tilting Showcase Artwork */}
              <div data-pd-hero className={styles.artPerspective}>
                <div
                  ref={tiltRef}
                  className={styles.artStage}
                  data-cursor-label="TILT"
                >
                  <ArtworkSlot
                    src={project.image}
                    alt={project.title}
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── BAND 2: PAPER TELEMETRY STRIP ── */}
        <section
          data-pd-metrics
          className={styles.metricsBand}
          aria-label="Key project highlights"
        >
          <div className={styles.metricsInner}>
            {project.metrics.map((m) => (
              <div key={m.label} data-pd-metric className={styles.metricCell}>
                <span className={styles.metricValue}>{m.value}</span>
                <span className={styles.metricLabel}>{m.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── BAND 3: STICKY CHAPTER DOSSIER (01 / 02 / 03) ── */}
        <section className={styles.storySection}>
          <div className={styles.storyInner}>
            <aside className={styles.storyRail}>
              <div className={styles.storySticky}>
                <span className={styles.hugeChapterNum}>
                  {chapters[activeChapter].num}
                </span>
                <nav className={styles.chapterLinks} aria-label="Story chapters">
                  {chapters.map((ch, idx) => (
                    <a
                      key={ch.id}
                      href={`#${ch.id}`}
                      onClick={() => setActiveChapter(idx)}
                      className={`${styles.chapterNavItem} ${
                        idx === activeChapter ? styles.isActive : ''
                      }`}
                    >
                      <span className={styles.chapterDot} aria-hidden="true" />
                      <span className={styles.chapterNavNum}>{ch.num}</span>
                      <span>{ch.title}</span>
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            <div className={styles.storyBlocks}>
              {chapters.map((ch, idx) => (
                <article
                  key={ch.id}
                  id={ch.id}
                  data-ch-idx={idx}
                  ref={(el) => {
                    chapterRefs.current[idx] = el;
                  }}
                  className={styles.storyArticle}
                >
                  <span className={styles.storyNumInline}>{ch.num}</span>
                  <h2 className={styles.storyHeading}>{ch.title}</h2>
                  <p className={styles.storyBody}>{ch.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── BAND 4: 3-SLOT VISUAL SPECIMEN GALLERY ── */}
        <section className={styles.gallerySection}>
          <div className={styles.galleryInner}>
            <div className={styles.galHeader}>
              <h2 className={styles.galTitle}>
                Visual <span className={styles.orange}>frames.</span>
              </h2>
            </div>

            <div className={styles.galGrid}>
              {project.gallery.map((item, idx) => {
                const isWide =
                  project.gallery.length === 1 ||
                  (project.gallery.length >= 3 && idx === 0);
                return (
                  <figure
                    key={item.src}
                    className={`${styles.galFigure} ${
                      isWide ? styles.isWide : ''
                    }`}
                  >
                    <div className={styles.galFrame}>
                      <ArtworkSlot src={item.src} alt={item.caption} />
                    </div>
                    <figcaption className={styles.galCaption}>
                      <span className={styles.galNum}>0{idx + 1}</span>
                      <span>{item.caption}</span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── BAND 6: ARCHITECTURAL TECH STACK LEDGER ── */}
        <section data-pd-stack className={styles.stackSection}>
          <div className={styles.stackInner}>
            <h2 className={styles.stackTitle}>Built with</h2>

            <ol className={styles.stackLedger}>
              {project.stackDetailed.map((item, idx) => (
                <li
                  key={item.name}
                  data-pd-stack-row
                  className={styles.ledgerRow}
                >
                  <span className={styles.ledgerIdx}>0{idx + 1}</span>
                  <span className={styles.ledgerName}>{item.name}</span>
                  <span className={styles.ledgerLayer}>{item.layer}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── BAND 7: GIANT NEXT-BUILD PORTAL ── */}
        <section className={styles.nextSection} data-cursor-theme="accent">
          <div className={styles.nextInner}>
            <Link
              href={`/work/${nextProject.slug}`}
              className={styles.nextPortal}
              data-cursor-label="NEXT"
            >
              <div className={styles.nextTop}>
                <span className={styles.nextMeta}>
                  Next build · {nextProject.id} / 0{PROJECTS.length}
                </span>
                <span className={styles.nextCat}>{nextProject.category}</span>
              </div>

              <div className={styles.nextCenter}>
                <span className={styles.nextWord} aria-hidden="true">
                  {nextProject.posterWord}
                </span>
                <span className={styles.nextTitle}>{nextProject.title}</span>
              </div>

              <div className={styles.nextBottom}>
                <span className={styles.nextCta}>
                  <span>Open case study</span>
                  <span className={styles.nextArrow} aria-hidden="true">
                    <span>
                      <ArrowRightIcon size={15} />
                    </span>
                    <span>
                      <ArrowRightIcon size={15} />
                    </span>
                  </span>
                </span>
              </div>
            </Link>

            <div className={styles.pagerRow}>
              <Link
                href={`/work/${prevProject.slug}`}
                className={styles.pagerLink}
              >
                <ArrowLeftIcon size={14} />
                <span className={styles.pagerShort}>Previous</span>
                <span className={styles.pagerFull}>
                  Previous: {prevProject.title}
                </span>
              </Link>

              <Link href="/work" className={styles.pagerLink}>
                <span className={styles.pagerShort}>All work</span>
                <span className={styles.pagerFull}>Back to all work</span>
                <ArrowUpRightIcon size={14} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer isReady basePath="/" />
    </>
  );
}
