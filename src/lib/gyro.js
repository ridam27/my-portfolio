// Shared gyroscope subscription manager across Hero, AboutHero, and Footer.
// - Non-iOS (Android Chrome / Samsung S23, etc.): attaches immediately on load
//   (requires HTTPS). Falls back to `deviceorientationabsolute` if standard
//   `deviceorientation` emits null or stays silent (common on some One UI builds).
// - iOS Safari 13+: unlocks globally on the first touchend/click anywhere on
//   the page and broadcasts to every mounted subscriber at once.
// - Re-binds on visibilitychange so waking the phone / returning to the tab
//   keeps sensors active.

const subscribers = new Set();

let permissionState = 'unknown'; // 'unknown' | 'granted' | 'denied'
let requesting = false;
let windowListening = false;
let absListening = false;
let gotValidRelative = false;
let absFallbackTimer = null;
let gestureBound = false;
let visibilityBound = false;

function needsPermission() {
  return (
    typeof window !== 'undefined' &&
    typeof window.DeviceOrientationEvent !== 'undefined' &&
    typeof window.DeviceOrientationEvent.requestPermission === 'function'
  );
}

function hasValidAngles(e) {
  return typeof e.gamma === 'number' && typeof e.beta === 'number';
}

function stopAbsFallback() {
  if (absFallbackTimer !== null) {
    window.clearTimeout(absFallbackTimer);
    absFallbackTimer = null;
  }
  if (absListening) {
    absListening = false;
    window.removeEventListener('deviceorientationabsolute', handleAbsolute);
  }
}

function handleRelative(e) {
  if (!hasValidAngles(e)) return;
  if (!gotValidRelative) {
    gotValidRelative = true;
    stopAbsFallback();
  }
  subscribers.forEach((fn) => fn(e));
}

function handleAbsolute(e) {
  if (gotValidRelative || !hasValidAngles(e)) return;
  subscribers.forEach((fn) => fn(e));
}

function handleVisibilityChange() {
  if (document.visibilityState !== 'visible') return;
  if (subscribers.size === 0 || permissionState !== 'granted') return;
  // Re-attach on Android/One UI when returning from background or lock screen
  removeWindowListeners();
  ensureWindowListeners();
}

function ensureWindowListeners() {
  if (typeof window === 'undefined') return;

  if (!windowListening) {
    windowListening = true;
    window.addEventListener('deviceorientation', handleRelative, {
      passive: true,
    });
  }

  if (
    !gotValidRelative &&
    !absListening &&
    absFallbackTimer === null &&
    'ondeviceorientationabsolute' in window
  ) {
    absFallbackTimer = window.setTimeout(() => {
      absFallbackTimer = null;
      if (!gotValidRelative && subscribers.size > 0 && !absListening) {
        absListening = true;
        window.addEventListener('deviceorientationabsolute', handleAbsolute, {
          passive: true,
        });
      }
    }, 450);
  }

  if (!visibilityBound) {
    visibilityBound = true;
    document.addEventListener('visibilitychange', handleVisibilityChange);
  }
}

function removeWindowListeners() {
  if (windowListening) {
    windowListening = false;
    window.removeEventListener('deviceorientation', handleRelative);
  }
  stopAbsFallback();
}

function removeAllIfIdle() {
  if (subscribers.size > 0) return;
  removeWindowListeners();
  if (visibilityBound) {
    visibilityBound = false;
    document.removeEventListener('visibilitychange', handleVisibilityChange);
  }
  unbindGestureListeners();
}

function unbindGestureListeners() {
  if (!gestureBound || typeof window === 'undefined') return;
  gestureBound = false;
  window.removeEventListener('touchend', requestGyroPermission, true);
  window.removeEventListener('click', requestGyroPermission, true);
}

async function requestGyroPermission() {
  if (permissionState !== 'unknown' || requesting || !needsPermission()) return;
  requesting = true;
  try {
    const result = await window.DeviceOrientationEvent.requestPermission();
    if (result === 'granted') {
      permissionState = 'granted';
      unbindGestureListeners();
      if (subscribers.size > 0) ensureWindowListeners();
    } else {
      permissionState = 'denied';
      unbindGestureListeners();
    }
  } catch {
    // Keep gesture listeners active if the browser rejected a non-qualifying touch
  } finally {
    requesting = false;
  }
}

function bindGestureListeners() {
  if (gestureBound || typeof window === 'undefined') return;
  gestureBound = true;
  window.addEventListener('touchend', requestGyroPermission, {
    capture: true,
    passive: true,
  });
  window.addEventListener('click', requestGyroPermission, {
    capture: true,
    passive: true,
  });
}

export function isCoarseInput() {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(pointer: coarse)').matches ||
    window.matchMedia('(any-pointer: coarse)').matches ||
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0
  );
}

export function subscribeGyro(callback) {
  if (
    typeof window === 'undefined' ||
    typeof window.DeviceOrientationEvent === 'undefined'
  ) {
    return () => {};
  }

  subscribers.add(callback);

  if (!needsPermission() || permissionState === 'granted') {
    permissionState = 'granted';
    ensureWindowListeners();
  } else if (permissionState === 'unknown') {
    bindGestureListeners();
  }

  return () => {
    subscribers.delete(callback);
    removeAllIfIdle();
  };
}
