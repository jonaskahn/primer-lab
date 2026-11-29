import { describe, expect, it } from 'vitest';
import type { DiagramSpec } from './diagram';
import {
  anchor,
  labelBox,
  labelPoint,
  rectsOverlap,
  route,
  routeFor,
  verifySpec,
} from './geometry';

const rect = (id: string, x: number, y: number, width = 100, height = 60) => ({
  id,
  label: id,
  x,
  y,
  width,
  height,
});

describe('anchor', () => {
  it('attaches to the chosen side with fan spacing', () => {
    expect(anchor(rect('a', 40, 100), 'right', 0, 3)).toEqual({ x: 140, y: 118 });
    expect(anchor(rect('a', 40, 100), 'right', 1, 3)).toEqual({ x: 140, y: 130 });
    expect(anchor(rect('a', 40, 100), 'right', 2, 3)).toEqual({ x: 140, y: 142 });
  });

  it('fans points symmetrically around the centre', () => {
    expect(anchor(rect('a', 40, 100), 'top', 0, 3)).toEqual({ x: 78, y: 100 });
    expect(anchor(rect('a', 40, 100), 'top', 2, 3)).toEqual({ x: 102, y: 100 });
  });

  it('centres a single connection', () => {
    expect(anchor(rect('a', 40, 100), 'bottom', 0, 1)).toEqual({ x: 90, y: 160 });
  });
});

describe('routeFor', () => {
  it('routes left-to-right for a forward flow', () => {
    expect(routeFor(rect('a', 40, 100), rect('b', 300, 100))).toMatchObject({
      fromSide: 'right',
      toSide: 'left',
    });
  });
  it('routes right-to-left for a backwards flow', () => {
    expect(routeFor(rect('a', 300, 100), rect('b', 40, 100))).toMatchObject({
      fromSide: 'left',
      toSide: 'right',
    });
  });
  it('routes top-to-bottom for a downward flow', () => {
    expect(routeFor(rect('a', 40, 100), rect('b', 40, 300))).toMatchObject({
      fromSide: 'bottom',
      toSide: 'top',
    });
  });
  it('routes bottom-to-top for an upward flow', () => {
    expect(routeFor(rect('a', 40, 300), rect('b', 40, 100))).toMatchObject({
      fromSide: 'top',
      toSide: 'bottom',
    });
  });
});

describe('route', () => {
  it('returns a straight horizontal path for aligned endpoints', () => {
    expect(route({ x: 140, y: 130 }, { x: 300, y: 130 })).toBe('M 140 130 H 300');
  });
  it('returns a straight vertical path for aligned endpoints', () => {
    expect(route({ x: 90, y: 160 }, { x: 90, y: 300 })).toBe('M 90 160 V 300');
  });
  it('uses rounded elbows when both axes change', () => {
    expect(route({ x: 140, y: 130 }, { x: 300, y: 300 })).toBe(
      'M 140 130 H 212 Q 220 130 220 138 V 292 Q 220 300 228 300 H 300',
    );
  });
});

describe('label geometry', () => {
  it('places the label on the middle segment', () => {
    expect(
      labelPoint([
        { x: 140, y: 130 },
        { x: 220, y: 130 },
        { x: 220, y: 300 },
        { x: 300, y: 300 },
      ]),
    ).toEqual({ x: 220, y: 207 });
  });
  it('gives long labels a wider mask', () => {
    expect(labelBox({ x: 100, y: 100 }, 'HTTP').width).toBe(16 + 4 * 7.2);
    expect(labelBox({ x: 100, y: 100 }, 'Read after write').width).toBeGreaterThan(
      labelBox({ x: 100, y: 100 }, 'HTTP').width,
    );
  });
  it('detects overlapping rectangles with an eight pixel gutter', () => {
    expect(rectsOverlap(rect('a', 0, 0), rect('b', 90, 0))).toBe(true);
    expect(rectsOverlap(rect('a', 0, 0), rect('b', 110, 0))).toBe(false);
  });
});

describe('verifySpec', () => {
  it('accepts a valid diagram', () => {
    const spec: DiagramSpec = {
      id: 'valid',
      title: 'Valid',
      description: 'A valid diagram',
      width: 400,
      height: 300,
      nodes: [rect('a', 40, 100), rect('b', 300, 100)],
      edges: [{ from: 'a', to: 'b' }],
    };
    expect(verifySpec(spec)).toEqual([]);
  });
  it('rejects duplicate ids and unknown endpoints', () => {
    const spec: DiagramSpec = {
      id: 'bad',
      title: 'Bad',
      description: 'A bad diagram',
      width: 400,
      height: 300,
      nodes: [rect('a', 40, 100), rect('a', 300, 100)],
      edges: [{ from: 'a', to: 'missing' }],
    };
    expect(verifySpec(spec).join('\n')).toMatch(/duplicate node id/);
    expect(verifySpec(spec).join('\n')).toMatch(/unknown endpoint/);
  });
});
