// Shared gyroscope subscription manager across Hero, AboutHero, and Footer.
// - Non-iOS browsers: attaches immediately on load (requires HTTPS).
// - iOS Safari 13+: unlocks globally on the first touchend/click anywhere on
//   the page (more reliable than pointerdown on iOS) and notifies every
//   subscribed component at once so the user never has to tap each section.

const subscribers = new Set();

let permissionState = 'unknown'; // 'unknown' | 'granted' | 'denied'
let requesting = false;
let windowListening = false;
let gestureBound = false;

function needsPermission() {
  return (
    typeof window !== 'undefined' &&
    typeof window.DeviceOrientationEvent !== 'undefined' &&
    typeof window.DeviceOrientationEvent.requestPermission === 'function'
  );
}

function handleDeviceOrientation(e) {
  subscribers.forEach((fn) => fn(e));
}

function ensureWindowListener() {
  if (windowListening || typeof window === 'undefined') return;
  windowListening = true;
  window.addEventListener('deviceorientation', handleDeviceOrientation, {
    passive: true,
  });
}

function removeWindowListenerIfIdle() {
  if (!windowListening || subscribers.size > 0) return;
  windowListening = false;
  window.removeEventListener('deviceorientation', handleDeviceOrientation);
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
      if (subscribers.size > 0) ensureWindowListener();
    } else {
      permissionState = 'denied';
      unbindGestureListeners();
    }
  } catch {
    // Keep gesture listeners alive if Safari rejected a non-qualifying touch
  } finally {
    requesting = false;
  }
}

function bindGestureListeners() {
  if (gestureBound || typeof window === 'undefined') return;
  gestureBound = true;
  // iOS Safari reliably honors requestPermission() inside touchend & click
  window.addEventListener('touchend', requestGyroPermission, {
    capture: true,
    passive: true,
  });
  window.addEventListener('click', requestGyroPermission, {
    capture: true,
    passive: true,
  });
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
    ensureWindowListener();
  } else if (permissionState === 'unknown') {
    bindGestureListeners();
  }

  return () => {
    subscribers.delete(callback);
    removeWindowListenerIfIdle();
    if (subscribers.size === 0) unbindGestureListeners();
  };
}
