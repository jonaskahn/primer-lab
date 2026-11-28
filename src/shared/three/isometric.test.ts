import { BoxGeometry } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { describe, expect, it } from 'vitest';
import {
  blockOutline,
  blockPoint,
  blockSize,
  polygonPoints,
  toStage,
  toWorld,
  type IsoBlock,
} from './isometric';
import { paintFaces } from './paintFaces';
import { pointAlong } from './path';
import { readPalette } from './palette.svelte';
import { isWebGLAvailable } from './webgl';

const stage = { width: 880, height: 520 };
const block: IsoBlock = {
  id: 'client',
  ground: { x: 100, y: 340 },
  width: 112,
  height: 20,
  tone: 'neutral',
};

describe('projection', () => {
  it('puts the world origin in the middle of the stage', () => {
    expect(toStage(stage, [0, 0, 0])).toEqual({ x: 440, y: 260 });
  });

  it('round trips stage points at any elevation', () => {
    for (const elevation of [0, 0.4, 1.2]) {
      const point = toStage(stage, toWorld(stage, { x: 123, y: 456 }, elevation));
      expect(point.x).toBeCloseTo(123);
      expect(point.y).toBeCloseTo(456);
    }
  });

  it('draws the same faces from world corners as the flat outline', () => {
    const { side, height } = blockSize(block);
    const [x, , z] = blockPoint(stage, block, 0);
    const front = toStage(stage, [x + side / 2, height, z + side / 2]);
    const expected = blockOutline(block).top[3];
    expect(front.x).toBeCloseTo(expected?.x ?? NaN);
    expect(front.y).toBeCloseTo(expected?.y ?? NaN);
  });

  it('draws a 2:1 top face', () => {
    expect(polygonPoints(blockOutline(block).top)).toBe('44,320 100,292 156,320 100,348');
  });
});

describe('pointAlong', () => {
  const path: [number, number, number][] = [
    [0, 0, 0],
    [3, 0, 0],
    [3, 1, 0],
  ];

  it('measures by length', () => {
    expect(pointAlong(path, 0.75)).toEqual([3, 0, 0]);
    expect(pointAlong(path, 0.875)).toEqual([3, 0.5, 0]);
  });

  it('clamps to the ends', () => {
    expect(pointAlong(path, -1)).toEqual([0, 0, 0]);
    expect(pointAlong(path, 2)).toEqual([3, 1, 0]);
  });

  it('rejects an empty path', () => {
    expect(() => pointAlong([], 0.5)).toThrow();
  });
});

describe('paintFaces', () => {
  const colours = { top: '#ffffff', left: '#00ff00', right: '#ff0000' };

  it.each([
    ['box', new BoxGeometry(1, 1, 1)],
    ['rounded box', new RoundedBoxGeometry(1, 1, 1, 3, 0.1)],
  ])('colours every vertex of a %s by its direction', (_name, geometry) => {
    paintFaces(geometry, colours);
    const colour = geometry.getAttribute('color');
    const normal = geometry.getAttribute('normal');
    expect(colour.count).toBe(normal.count);
    for (let index = 0; index < normal.count; index += 1) {
      if (normal.getX(index) > 0.999) expect(colour.getY(index)).toBeCloseTo(0);
      if (normal.getY(index) > 0.999) expect(colour.getZ(index)).toBeCloseTo(1);
    }
  });
});

describe('environment helpers', () => {
  it('falls back to paper colours without CSS', () => {
    expect(readPalette(document.documentElement).action).toBe('#b81d17');
  });

  it('reports that jsdom has no WebGL', () => {
    expect(isWebGLAvailable()).toBe(false);
  });
});
