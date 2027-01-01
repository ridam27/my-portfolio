'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  ChevronDownIcon,
} from '@/components/ui/Icons';
import { PROJECT_CATEGORIES, PROJECTS } from '@/data/projects';
import styles from './ProjectArchive.module.scss';

// Optimized WebP screenshot frame (16:9 widescreen, zero placeholder markup)
function ProjectArtwork({ project, priority = false }) {
  return (
    <div className={styles.artwork}>
      <img
        src={project.image}
        alt={project.title}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={styles.artImg}
      />
    </div>
  );
}

export default function ProjectArchive() {
  const stageCardRef = useRef(null);
  const itemRefs = useRef([]);
  const spineRef = useRef(null);
  const filterWrapRef = useRef(null);

  const [category, setCategory] = useState('All');
  const [filterOpen, setFilterOpen] = useState(false);
  const [mode, setMode] = useState('exhibition'); // 'exhibition' | 'index'
  const [activeIdx, setActiveIdx] = useState(0);

  const getCategoryCount = (cat) =>
    cat === 'All'
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.category === cat).length;

  // Close custom mobile filter menu on outside click or Escape
  useEffect(() => {
    if (!filterOpen) return undefined;

    const onPointerDown = (e) => {
      if (filterWrapRef.current && !filterWrapRef.current.contains(e.target)) {
        setFilterOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setFilterOpen(false);
    };

    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [filterOpen]);

  const filtered = useMemo(() => {
    if (category === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === category);
  }, [category]);

  const safeActiveIdx = Math.min(activeIdx, Math.max(0, filtered.length - 1));
  const activeProject = filtered[safeActiveIdx] || PROJECTS[0];

  // Reset active highlight & horizontal swipe position cleanly when changing category
  useEffect(() => {
    setActiveIdx(0);
    if (spineRef.current) {
      spineRef.current.scrollLeft = 0;
    }
  }, [category]);

  // Scroll-sync active project in Exhibition mode on desktop
  useEffect(() => {
    if (mode !== 'exhibition') return undefined;
    if (typeof IntersectionObserver === 'undefined') return undefined;

    const desktopMq = window.matchMedia('(min-width: 1024px)');
    if (!desktopMq.matches) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const idx = Number(entry.target.getAttribute('data-idx'));
          if (!Number.isNaN(idx)) setActiveIdx(idx);
        });
      },
      { rootMargin: '-32% 0px -42% 0px', threshold: 0.1 }
    );

    itemRefs.current.slice(0, filtered.length).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [mode, filtered]);

  // 3D tilt on the Sticky Exhibition Stage
  useEffect(() => {
    const card = stageCardRef.current;
    if (!card || mode !== 'exhibition') return undefined;

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (!finePointer || reducedMotion) return undefined;

    const rx = gsap.quickTo(card, 'rotationX', {
      duration: 0.55,
      ease: 'power3.out',
    });
    const ry = gsap.quickTo(card, 'rotationY', {
      duration: 0.55,
      ease: 'power3.out',
    });

    const onMove = (e) => {
      const r = card.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      rx(ny * -7);
      ry(nx * 9);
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
  }, [mode]);

  const stepDeck = (dir) => {
    const nextIdx = Math.min(
      filtered.length - 1,
      Math.max(0, safeActiveIdx + dir)
    );
    setActiveIdx(nextIdx);
    const el = itemRefs.current[nextIdx];
    if (el && spineRef.current) {
      spineRef.current.scrollTo({
        left: el.offsetLeft - spineRef.current.offsetLeft,
        behavior: 'smooth',
      });
    }
  };

  // Keep mobile horizontal Exhibition deck counter synced on thumb swipe
  const handleDeckScroll = () => {
    const deck = spineRef.current;
    if (!deck || window.innerWidth >= 1024) return;
    const center = deck.scrollLeft + deck.clientWidth * 0.5;
    let closest = 0;
    let minDiff = Infinity;
    itemRefs.current.slice(0, filtered.length).forEach((el, idx) => {
      if (!el) return;
      const elCenter = el.offsetLeft - deck.offsetLeft + el.offsetWidth / 2;
      const diff = Math.abs(elCenter - center);
      if (diff < minDiff) {
        minDiff = diff;
        closest = idx;
      }
    });
    if (closest !== safeActiveIdx) setActiveIdx(closest);
  };

  return (
    <section id="archive" className={styles.archive}>
      <div className={styles.inner}>
        {/* Control Bar: Mobile Dropdown + View Switch | Desktop Filter Chips + View Switch */}
        <div className={styles.toolbar}>
          {/* Mobile-only minimal text + chevron category dropdown with custom menu */}
          <div ref={filterWrapRef} className={styles.mobileFilterWrap}>
            <button
              type="button"
              onClick={() => setFilterOpen((prev) => !prev)}
              className={`${styles.mobileFilterTrigger} ${
                filterOpen ? styles.isOpen : ''
              }`}
              aria-haspopup="listbox"
              aria-expanded={filterOpen}
              aria-label="Filter projects by category"
            >
              <span className={styles.mobileFilterLabel}>{category}</span>
              <span className={styles.mobileFilterCount}>
                0{getCategoryCount(category)}
              </span>
              <span className={styles.mobileFilterChevron} aria-hidden="true">
                <ChevronDownIcon size={13} />
              </span>
            </button>

            <div
              role="listbox"
              aria-label="Project categories"
              className={`${styles.mobileFilterMenu} ${
                filterOpen ? styles.isOpen : ''
              }`}
              aria-hidden={!filterOpen}
            >
              {PROJECT_CATEGORIES.map((cat) => {
                const selected = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    tabIndex={filterOpen ? 0 : -1}
                    onClick={() => {
                      setCategory(cat);
                      setFilterOpen(false);
                    }}
                    className={`${styles.mobileFilterOption} ${
                      selected ? styles.isSelected : ''
                    }`}
                  >
                    <span className={styles.optionLeft}>
                      <span className={styles.optionDot} aria-hidden="true" />
                      <span>{cat}</span>
                    </span>
                    <span className={styles.optionCount}>
                      0{getCategoryCount(cat)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className={styles.filterRow} role="tablist" aria-label="Filter projects">
            {PROJECT_CATEGORIES.map((cat) => {
              const selected = category === cat;
              const count =
                cat === 'All'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setCategory(cat)}
                  className={`${styles.filterPill} ${
                    selected ? styles.isActive : ''
                  }`}
                >
                  <span>{cat}</span>
                  <span className={styles.filterCount}>0{count}</span>
                </button>
              );
            })}
          </div>

          <div className={styles.modeSwitch} role="group" aria-label="Layout view">
            <button
              type="button"
              onClick={() => setMode('exhibition')}
              aria-pressed={mode === 'exhibition'}
              className={`${styles.modeBtn} ${
                mode === 'exhibition' ? styles.isActive : ''
              }`}
            >
              Exhibition
            </button>
            <button
              type="button"
              onClick={() => setMode('index')}
              aria-pressed={mode === 'index'}
              className={`${styles.modeBtn} ${
                mode === 'index' ? styles.isActive : ''
              }`}
            >
              Index
            </button>
          </div>
        </div>

        {/* ── MODE A: KINETIC EXHIBITION (Sticky 3D Stage + Expanding Spine) ── */}
        {mode === 'exhibition' && (
          <div className={styles.exhibition}>
            {/* Left Sticky 3D Showcase Stage (Desktop) */}
            <div className={styles.stageCol}>
              <div className={styles.stageSticky}>
                <div className={styles.stagePerspective}>
                  <Link
                    ref={stageCardRef}
                    href={`/work/${activeProject.slug}`}
                    className={styles.stageFrame}
                    data-cursor-theme="accent"
                    data-cursor-label="VIEW"
                  >
                    {filtered.map((proj, idx) => (
                      <div
                        key={proj.slug}
                        className={`${styles.stageSlide} ${
                          idx === safeActiveIdx ? styles.isVisible : ''
                        }`}
                      >
                        <ProjectArtwork project={proj} priority={idx === 0} />
                      </div>
                    ))}
                  </Link>
                </div>

                {/* Crisp Telemetry Bar below the Stage */}
                <div className={styles.telemetry}>
                  <div className={styles.telLeft}>
                    <span className={styles.telCount}>
                      {activeProject.id}{' '}
                      <span className={styles.telTotal}>
                        / 0{filtered.length}
                      </span>
                    </span>
                    <span className={styles.telCat}>
                      {activeProject.category}
                    </span>
                  </div>

                  <span className={styles.telTitle}>{activeProject.title}</span>

                  <Link
                    href={`/work/${activeProject.slug}`}
                    className={styles.telOpen}
                  >
                    <span>Case study</span>
                    <ArrowUpRightIcon size={13} />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Kinetic Expanding Project Spine (Horizontal Swipe Deck on mobile/tablet) */}
            <div className={styles.spineCol}>
              <ol
                ref={spineRef}
                onScroll={handleDeckScroll}
                className={styles.spine}
              >
              {filtered.map((project, idx) => {
                const isCurrent = idx === safeActiveIdx;
                return (
                  <li
                    key={project.slug}
                    data-idx={idx}
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    onMouseEnter={() => setActiveIdx(idx)}
                    className={`${styles.spineItem} ${
                      isCurrent ? styles.isCurrent : ''
                    }`}
                  >
                    {/* Inline visual shown automatically on mobile & tablet */}
                    <Link
                      href={`/work/${project.slug}`}
                      className={styles.mobilePosterBtn}
                      aria-label={`Open ${project.title}`}
                    >
                      <ProjectArtwork project={project} priority={idx < 2} />
                    </Link>

                    <div className={styles.spineCard}>
                      <div className={styles.spineHeader}>
                        <span className={styles.spineNum}>{project.id}</span>
                        <span className={styles.spineMeta}>
                          {project.category} &middot; {project.year}
                        </span>
                      </div>

                      <Link
                        href={`/work/${project.slug}`}
                        className={styles.spineTitleBtn}
                        data-cursor-label="VIEW"
                      >
                        <h2 className={styles.spineTitle}>{project.title}</h2>
                      </Link>

                      <p className={styles.spineSummary}>{project.summary}</p>

                      <div className={styles.spineBottom}>
                        <ul className={styles.stackRow}>
                          {project.stack.slice(0, 4).map((tech) => (
                            <li key={tech} className={styles.stackTag}>
                              {tech}
                            </li>
                          ))}
                        </ul>

                        <Link
                          href={`/work/${project.slug}`}
                          className={styles.openBtn}
                          data-cursor-label="OPEN"
                        >
                          <span>Inspect</span>
                          <span className={styles.openArrow} aria-hidden="true">
                            <span>
                              <ArrowUpRightIcon size={13} />
                            </span>
                            <span>
                              <ArrowUpRightIcon size={13} />
                            </span>
                          </span>
                        </Link>
                      </div>
                    </div>
                  </li>
                );
              })}
              </ol>

              {/* Mobile / Tablet swipe deck controls (distinguishes Exhibition from Index) */}
              <div className={styles.deckControls}>
                <span className={styles.deckCount}>
                  0{safeActiveIdx + 1}{' '}
                  <span className={styles.deckTotal}>/ 0{filtered.length}</span>
                </span>

                <div className={styles.deckBar} aria-hidden="true">
                  <span
                    className={styles.deckFill}
                    style={{
                      width: `${((safeActiveIdx + 1) / Math.max(1, filtered.length)) * 100}%`,
                    }}
                  />
                </div>

                <div className={styles.deckArrows}>
                  <button
                    type="button"
                    onClick={() => stepDeck(-1)}
                    disabled={safeActiveIdx === 0}
                    className={styles.deckBtn}
                    aria-label="Previous project"
                  >
                    <ArrowLeftIcon size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepDeck(1)}
                    disabled={safeActiveIdx >= filtered.length - 1}
                    className={styles.deckBtn}
                    aria-label="Next project"
                  >
                    <ArrowRightIcon size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── MODE B: SWISS CONTACT-SHEET GALLERY GRID ── */}
        {mode === 'index' && (
          <ol className={styles.indexGrid}>
            {filtered.map((project, idx) => (
              <li key={project.slug} className={styles.indexCardWrap}>
                <Link
                  href={`/work/${project.slug}`}
                  className={styles.indexCard}
                  data-cursor-label="VIEW"
                >
                  <div className={styles.indexArt}>
                    <ProjectArtwork project={project} priority={idx < 2} />
                  </div>
                  <div className={styles.indexMeta}>
                    <div className={styles.indexTop}>
                      <span className={styles.indexNum}>{project.id}</span>
                      <span className={styles.indexCat}>
                        {project.category} &middot; {project.year}
                      </span>
                    </div>
                    <div className={styles.indexTitleRow}>
                      <h2 className={styles.indexTitle}>{project.title}</h2>
                      <ArrowUpRightIcon size={18} className={styles.indexArrow} />
                    </div>
                    <p className={styles.indexSummary}>{project.summary}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
