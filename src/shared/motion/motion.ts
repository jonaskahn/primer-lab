/**
 * Motion preference. Loops such as request packets start paused when this returns true.
 */
export function prefersReducedMotion(): boolean {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}
