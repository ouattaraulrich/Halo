export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
export const smooth = (t) => t * t * (3 - 2 * t);
