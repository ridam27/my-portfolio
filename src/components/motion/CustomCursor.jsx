'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './CustomCursor.module.scss';

const INTERACTIVE_SELECTOR = [
  'a',
  'button',
  '[role="button"]',
  'input',
  'textarea',
  'select',
  'summary',
  '[data-cursor="pointer"]',
].join(', ');

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [onAccent, setOnAccent] = useState(false);
  const [label, setLabel] = useState('');

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!finePointer || reducedMotion) return undefined;

    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;
    const el = cursorRef.current;
    if (!el) return undefined;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.24, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.24, ease: 'power3.out' });

    let hasMoved = false;

    const updateTargetState = (target) => {
      if (!(target instanceof Element)) {
        setInteractive(false);
        setLabel('');
        setOnAccent(false);
        return;
      }

      const labelHost = target.closest('[data-cursor-label]');
      const customLabel = labelHost?.getAttribute('data-cursor-label') || '';
      const clickable = target.closest(INTERACTIVE_SELECTOR);
      const accentZone = target.closest('[data-cursor-theme="accent"]');

      setLabel(customLabel);
      setInteractive(Boolean(clickable));
      setOnAccent(Boolean(accentZone));
    };

    const handleMove = (e) => {
      if (!hasMoved) {
        hasMoved = true;
        gsap.set(el, { x: e.clientX, y: e.clientY });
        setVisible(true);
      } else {
        xTo(e.clientX);
        yTo(e.clientY);
      }

      updateTargetState(e.target);
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);
    const handleEnter = () => {
      if (hasMoved) setVisible(true);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  const classNames = [
    styles.cursor,
    visible ? styles.isVisible : '',
    onAccent ? styles.isOnAccent : '',
    interactive ? styles.isInteractive : '',
    label ? styles.hasLabel : '',
    pressed ? styles.isPressed : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div ref={cursorRef} className={classNames} aria-hidden="true">
      <span className={styles.label}>{label}</span>
    </div>
  );
}
