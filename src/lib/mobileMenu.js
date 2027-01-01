import { useEffect, useState } from 'react';

const TOGGLE_EVENT = 'rs-mobile-menu-toggle';
const STATE_EVENT = 'rs-mobile-menu-state';

export function toggleMobileMenu(triggerEl) {
  if (typeof window === 'undefined') return;
  const rect = triggerEl?.getBoundingClientRect?.() || null;
  window.dispatchEvent(new CustomEvent(TOGGLE_EVENT, { detail: { rect } }));
}

export function emitMobileMenuState(open) {
  if (typeof window === 'undefined') return;
  window.__rsMobileMenuOpen = Boolean(open);
  window.dispatchEvent(
    new CustomEvent(STATE_EVENT, { detail: { open: Boolean(open) } })
  );
}

export function onMobileMenuToggle(handler) {
  if (typeof window === 'undefined') return () => {};
  const listener = (e) => handler(e.detail?.rect || null);
  window.addEventListener(TOGGLE_EVENT, listener);
  return () => window.removeEventListener(TOGGLE_EVENT, listener);
}

export function useMobileMenuOpen() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(Boolean(window.__rsMobileMenuOpen));
    const listener = (e) => setOpen(Boolean(e.detail?.open));
    window.addEventListener(STATE_EVENT, listener);
    return () => window.removeEventListener(STATE_EVENT, listener);
  }, []);

  return open;
}
