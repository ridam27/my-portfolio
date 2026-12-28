'use client';

import styles from './Navbar.module.scss';

export default function Navbar({ onReplayIntro }) {
  return (
    <header className={styles.navbar}>
      <a href="#top" className={styles.brand}>
        <span>Ridam Satkar</span>
        <span className={styles.brandDot}>.</span>
      </a>

      <nav className={styles.navRight} aria-label="Primary navigation">
        <div className={styles.links}>
          <a href="#work" className={styles.link}>
            Work
          </a>
          <a href="#about" className={styles.link}>
            About
          </a>
          <a href="#contact" className={styles.link}>
            Contact
          </a>
        </div>

        <button
          type="button"
          onClick={onReplayIntro}
          className={styles.replayBtn}
          aria-label="Replay loading animation"
        >
          <span className={styles.replayIcon} aria-hidden="true">
            ↻
          </span>
          <span>Replay Intro</span>
        </button>
      </nav>
    </header>
  );
}
