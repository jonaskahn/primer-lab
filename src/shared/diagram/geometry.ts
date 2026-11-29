/**
 * Shared orthogonal diagram geometry. SVG lesson diagrams and the lab board use this one router
 * so connectors start and end on box borders, stay out of other boxes and carry rounded elbows.
 */
import type { DiagramNode } from './diagram';

export type Side = 'left' | 'right' | 'top' | 'bottom';
export interface Point {
  x: number;
  y: number;
}
export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}
export interface RouteSides {
  fromSide: Side;
  toSide: Side;
}
export interface Segment {
  from: Point;
  to: Point;
  vertical: boolean;
}

export const GRID = 4;
export const GUTTER = 8;
export const LABEL_GAP = 8;
export const LABEL_HEIGHT = 20;

/** Attachment point on a node side, fanned around its centre with at least 12px spacing. */
export function anchor(node: Rect, side: Side, fanIndex = 0, fanCount = 1): Point {
  const size = side === 'left' || side === 'right' ? node.height : node.width;
  const offset = fanCount <= 1 ? size / 2 : size / 2 + (fanIndex - (fanCount - 1) / 2) * 12;
  if (side === 'left' || side === 'right') {
    return { x: side === 'left' ? node.x : node.x + node.width, y: Math.round(node.y + offset) };
  }
  return { x: Math.round(node.x + offset), y: side === 'top' ? node.y : node.y + node.height };
}

/** Chooses border sides from relative position, without assuming a left-to-right canvas. */
export function routeFor(from: Rect, to: Rect): RouteSides {
  const a = centre(from);
  const b = centre(to);
  if (a.y === b.y && a.x !== b.x) {
    return b.x > a.x
      ? { fromSide: 'right', toSide: 'left' }
      : { fromSide: 'left', toSide: 'right' };
  }
  if (a.x === b.x && a.y !== b.y) {
    return b.y > a.y
      ? { fromSide: 'bottom', toSide: 'top' }
      : { fromSide: 'top', toSide: 'bottom' };
  }
  const horizontal = Math.abs(b.x - a.x) >= Math.abs(b.y - a.y);
  if (horizontal) {
    return b.x > a.x
      ? { fromSide: 'right', toSide: 'left' }
      : { fromSide: 'left', toSide: 'right' };
  }
  return b.y > a.y ? { fromSide: 'bottom', toSide: 'top' } : { fromSide: 'top', toSide: 'bottom' };
}

function centre(rect: Rect): Point {
  return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
}

/** Orthogonal waypoints between two border points, using a centred corridor and at most two corners. */
export function routePoints(from: Point, to: Point): Point[] {
  if (from.x === to.x || from.y === to.y) return [from, to];
  const middleX = Math.round((from.x + to.x) / 2);
  return [from, { x: middleX, y: from.y }, { x: middleX, y: to.y }, to];
}

/** Rounded SVG path. Aligned points produce a straight H or V line. */
export function route(from: Point, to: Point): string {
  const points = routePoints(from, to);
  if (points.length === 2) {
    const [a, b] = points as [Point, Point];
    return `M ${a.x} ${a.y} ${a.x === b.x ? 'V' : 'H'} ${a.x === b.x ? b.y : b.x}`;
  }
  const commands = [`M ${from.x} ${from.y}`];
  let cursor = from;
  for (let index = 1; index < points.length - 1; index += 1) {
    const previous = points[index - 1];
    const corner = points[index];
    const next = points[index + 1];
    if (!previous || !corner || !next) continue;
    const firstLength = Math.hypot(corner.x - previous.x, corner.y - previous.y);
    const secondLength = Math.hypot(next.x - corner.x, next.y - corner.y);
    const radius = Math.min(8, firstLength / 2, secondLength / 2);
    const before = {
      x: corner.x - ((corner.x - previous.x) / firstLength) * radius,
      y: corner.y - ((corner.y - previous.y) / firstLength) * radius,
    };
    const after = {
      x: corner.x + ((next.x - corner.x) / secondLength) * radius,
      y: corner.y + ((next.y - corner.y) / secondLength) * radius,
    };
    if (cursor.x !== before.x || cursor.y !== before.y) {
      commands.push(
        `${cursor.y === before.y ? 'H' : 'V'} ${cursor.y === before.y ? before.x : before.y}`,
      );
    }
    commands.push(`Q ${corner.x} ${corner.y} ${after.x} ${after.y}`);
    cursor = after;
  }
  const last = points.at(-1);
  if (last && (cursor.x !== last.x || cursor.y !== last.y)) {
    commands.push(`${cursor.y === last.y ? 'H' : 'V'} ${cursor.y === last.y ? last.x : last.y}`);
  }
  return commands.join(' ');
}

/** The route between two rectangles, including the selected sides. */
export function routeBetween(
  from: Rect,
  to: Rect,
  fromFan = 0,
  fromCount = 1,
  toFan = 0,
  toCount = 1,
) {
  const sides = routeFor(from, to);
  const a = anchor(from, sides.fromSide, fromFan, fromCount);
  const b = anchor(to, sides.toSide, toFan, toCount);
  return { ...sides, from: a, to: b, points: routePoints(a, b), path: route(a, b) };
}

/** Turns waypoints into straight segments, excluding zero-length ones. */
export function segments(points: Point[]): Segment[] {
  return points.slice(1).flatMap((point, index) => {
    const previous = points[index];
    if (!previous || (previous.x === point.x && previous.y === point.y)) return [];
    return [{ from: previous, to: point, vertical: previous.x === point.x }];
  });
}

/** Midpoint of a route's middle segment, nudged clear of its stroke. */
export function labelPoint(points: Point[]): Point {
  const parts = segments(points);
  const middle = parts[Math.floor(parts.length / 2)] ?? parts[0];
  if (!middle) return points[0] ?? { x: 0, y: 0 };
  return {
    x: (middle.from.x + middle.to.x) / 2,
    y: (middle.from.y + middle.to.y) / 2 - LABEL_GAP,
  };
}

/** The mask that reserves room around an edge label. */
export function labelBox(point: Point, label: string): Rect {
  const width = label.length * 7.2 + 16;
  return { x: point.x - width / 2, y: point.y - LABEL_HEIGHT / 2, width, height: LABEL_HEIGHT };
}

/** Rectangle intersection with an eight pixel clear gutter. */
export function rectsOverlap(a: Rect, b: Rect): boolean {
  return !(
    a.x + a.width + GUTTER <= b.x ||
    b.x + b.width + GUTTER <= a.x ||
    a.y + a.height + GUTTER <= b.y ||
    b.y + b.height + GUTTER <= a.y
  );
}

/** A rectangle contains another. */
export function contains(outer: Rect, inner: Rect): boolean {
  return (
    inner.x >= outer.x &&
    inner.y >= outer.y &&
    inner.x + inner.width <= outer.x + outer.width &&
    inner.y + inner.height <= outer.y + outer.height
  );
}

interface CheckSpec {
  id: string;
  width: number;
  height: number;
  nodes: DiagramNode[];
  edges: { from: string; to: string; label?: string; labelDx?: number; labelDy?: number }[];
}

/** Pure rule checker for budget, grid, containment, node overlap and endpoint existence. */
export function verifySpec(spec: CheckSpec): string[] {
  const problems: string[] = [];
  const ids = new Set<string>();
  for (const node of spec.nodes) {
    if (ids.has(node.id)) problems.push(`${spec.id}: duplicate node id ${node.id}`);
    ids.add(node.id);
    if (node.x % GRID || node.y % GRID || node.width % GRID || node.height % GRID) {
      problems.push(`${spec.id}: ${node.id} is off the ${GRID}px grid`);
    }
    if (!contains({ x: 0, y: 0, width: spec.width, height: spec.height }, node)) {
      problems.push(`${spec.id}: ${node.id} is outside the viewBox`);
    }
    for (const other of spec.nodes) {
      if (other.id !== node.id && node.id < other.id && rectsOverlap(node, other)) {
        problems.push(`${spec.id}: nodes ${node.id} and ${other.id} overlap`);
      }
    }
  }
  for (const edge of spec.edges) {
    if (!ids.has(edge.from) || !ids.has(edge.to)) {
      problems.push(`${spec.id}: edge ${edge.from} -> ${edge.to} has an unknown endpoint`);
    }
  }
  return problems;
}

/** Re-export the old point helper names so existing callers keep working. */
export function edgePoint(node: DiagramNode): Point {
  return anchor(node, 'right');
}

export function entryPoint(node: DiagramNode): Point {
  return anchor(node, 'left');
}

export function elbow(from: Point, to: Point): string {
  return route(from, to);
}
