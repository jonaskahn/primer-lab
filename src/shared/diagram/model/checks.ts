/** Pure geometry rules shared by every diagram spec. */
import type { DiagramSpec } from './diagram';
import { contains, labelBox, rectsOverlap, routeBetween, type Rect } from '../geometry';

export function checkBudget(spec: DiagramSpec): string[] {
  const problems: string[] = [];
  if (spec.nodes.length > 9) problems.push(`${spec.id}: more than 9 nodes`);
  if (spec.edges.length > 12) problems.push(`${spec.id}: more than 12 edges`);
  if (spec.nodes.filter((node) => node.focal).length > 2)
    problems.push(`${spec.id}: more than 2 focal nodes`);
  return problems;
}

export function checkGrid(spec: DiagramSpec): string[] {
  return spec.nodes.flatMap((node) =>
    [node.x, node.y, node.width, node.height].some((value) => value % 4 !== 0)
      ? [`${spec.id}: ${node.id} is off the 4px grid`]
      : [],
  );
}

export function checkGeometry(spec: DiagramSpec): string[] {
  const problems: string[] = [];
  const canvas = { x: 0, y: 0, width: spec.width, height: spec.height };
  for (const node of spec.nodes) {
    if (!contains(canvas, node)) problems.push(`${spec.id}: ${node.id} leaves the viewBox`);
    for (const other of spec.nodes) {
      if (node.id < other.id && rectsOverlap(node, other)) {
        problems.push(`${spec.id}: nodes ${node.id} and ${other.id} overlap`);
      }
    }
  }
  return problems;
}

/** Straight route segments must not pass through a box that is not one of their endpoints. */
function segmentCrossesRect(
  a: { x: number; y: number },
  b: { x: number; y: number },
  rect: Rect,
): boolean {
  if (a.x === b.x)
    return (
      rect.x < a.x &&
      a.x < rect.x + rect.width &&
      Math.max(a.y, b.y) > rect.y &&
      Math.min(a.y, b.y) < rect.y + rect.height
    );
  if (a.y === b.y)
    return (
      rect.y < a.y &&
      a.y < rect.y + rect.height &&
      Math.max(a.x, b.x) > rect.x &&
      Math.min(a.x, b.x) < rect.x + rect.width
    );
  return false;
}

export function checkAnchors(spec: DiagramSpec): string[] {
  const problems: string[] = [];
  for (const edge of spec.edges) {
    const from = spec.nodes.find((node) => node.id === edge.from);
    const to = spec.nodes.find((node) => node.id === edge.to);
    if (!from || !to) {
      problems.push(`${spec.id}: unknown edge endpoint ${edge.from} -> ${edge.to}`);
      continue;
    }
    const route = routeBetween(from, to);
    for (const node of spec.nodes) {
      if (node.id === from.id || node.id === to.id) continue;
      if (
        route.points
          .slice(1)
          .some((point, index) =>
            segmentCrossesRect(route.points[index] ?? route.from, point, node),
          )
      ) {
        problems.push(`${spec.id}: ${from.id} -> ${to.id} crosses ${node.id}`);
      }
    }
  }
  return problems;
}

export function checkLabels(spec: DiagramSpec): string[] {
  const problems: string[] = [];
  const boxes: { label: string; rect: Rect }[] = [];
  for (const edge of spec.edges) {
    if (!edge.label) continue;
    const from = spec.nodes.find((node) => node.id === edge.from);
    const to = spec.nodes.find((node) => node.id === edge.to);
    if (!from || !to) continue;
    const route = routeBetween(from, to);
    const base = labelBox(
      {
        x: route.points[Math.floor(route.points.length / 2)]?.x ?? route.from.x,
        y: route.points[Math.floor(route.points.length / 2)]?.y ?? route.from.y,
      },
      edge.label,
    );
    const rect = { ...base, x: base.x + (edge.labelDx ?? 0), y: base.y + (edge.labelDy ?? 0) };
    if (!contains({ x: 0, y: 0, width: spec.width, height: spec.height }, rect))
      problems.push(`${spec.id}: label ${edge.label} leaves the viewBox`);
    for (const node of spec.nodes) {
      if (rectsOverlap(rect, node))
        problems.push(`${spec.id}: label ${edge.label} overlaps node ${node.id}`);
    }
    for (const other of boxes) {
      if (rectsOverlap(rect, other.rect))
        problems.push(`${spec.id}: labels ${other.label} and ${edge.label} overlap`);
    }
    boxes.push({ label: edge.label, rect });
  }
  return problems;
}

/** Runs every rule and returns a flat list of actionable failures. */
export function verifyDiagram(spec: DiagramSpec): string[] {
  return [
    ...checkBudget(spec),
    ...checkGrid(spec),
    ...checkGeometry(spec),
    ...checkAnchors(spec),
    ...checkLabels(spec),
  ];
}
