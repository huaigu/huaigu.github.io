/**
 * Shared runtime utilities for ThreeUI WebGL / Three.js / Canvas components.
 * Ensures smooth 60fps desktop rendering and battery-friendly mobile scaling.
 */

export function isCompactViewport(): boolean {
  if (typeof window === 'undefined') return false;
  return window.innerWidth <= 768 || window.matchMedia('(pointer: coarse)').matches;
}

export function getSafeDpr(maxDesktop = 2, maxMobile = 1.35): number {
  if (typeof window === 'undefined') return 1;
  const raw = window.devicePixelRatio || 1;
  return Math.min(raw, isCompactViewport() ? maxMobile : maxDesktop);
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
