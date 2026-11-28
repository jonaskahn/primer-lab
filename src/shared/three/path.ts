/**
 * Movement along polylines in world space.
 */
import type { Vec3 } from './isometric';

const distance = (from: Vec3, to: Vec3) =>
  Math.hypot(to[0] - from[0], to[1] - from[1], to[2] - from[2]);

/** The point a fraction `t` of the way from `from` to `to`. */
export function lerp(from: Vec3, to: Vec3, t: number): Vec3 {
  return [
    from[0] + (to[0] - from[0]) * t,
    from[1] + (to[1] - from[1]) * t,
    from[2] + (to[2] - from[2]) * t,
  ];
}

/** The point a fraction `t` (0 to 1) along a path, measured by length. */
export function pointAlong(path: readonly Vec3[], t: number): Vec3 {
  const first = path[0];
  if (!first) throw new Error('A path needs at least one point.');
  const segments = path.slice(1).map((to, index) => {
    const from = path[index] ?? first;
    return { from, to, length: distance(from, to) };
  });
  let remaining = Math.min(Math.max(t, 0), 1) * segments.reduce((sum, s) => sum + s.length, 0);
  for (const segment of segments) {
    if (remaining <= segment.length && segment.length > 0) {
      return lerp(segment.from, segment.to, remaining / segment.length);
    }
    remaining -= segment.length;
  }
  return path[path.length - 1] ?? first;
}
