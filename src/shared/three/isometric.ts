/**
 * The one isometric projection used by the 3D scenes, the SVG fallback and the HTML labels.
 *
 * Layouts are authored in stage pixels (the flat drawing). This module converts them to
 * three.js world units and back, so all three renderers line up exactly. The camera looks
 * down at 30 degrees from the front corner, which draws a square tile as a 2:1 diamond.
 */
export interface Point {
  x: number;
  y: number;
}

export interface Stage {
  width: number;
  height: number;
}

export type Vec3 = [number, number, number];

export type BlockTone = 'neutral' | 'active' | 'down';

export interface IsoBlock {
  id: string;
  /** Centre of the footprint, in stage pixels. */
  ground: Point;
  /** Width of the top face on screen, in stage pixels. */
  width: number;
  /** Height of the sides on screen, in stage pixels. */
  height: number;
  tone: BlockTone;
}

export const PIXELS_PER_UNIT = 100;
export const CAMERA_DIRECTION: Vec3 = [Math.sqrt(6) / 4, 0.5, Math.sqrt(6) / 4];

const ACROSS = Math.SQRT1_2;
const DEPTH = Math.SQRT1_2 / 2;
const RISE = Math.sqrt(3) / 2;

/** Where a world position appears on the stage. */
export function toStage(stage: Stage, [x, y, z]: Vec3): Point {
  return {
    x: stage.width / 2 + (x - z) * ACROSS * PIXELS_PER_UNIT,
    y: stage.height / 2 - (y * RISE - (x + z) * DEPTH) * PIXELS_PER_UNIT,
  };
}

/** The world position at height `elevation` that appears at a stage point. */
export function toWorld(stage: Stage, point: Point, elevation = 0): Vec3 {
  const screenX = (point.x - stage.width / 2) / PIXELS_PER_UNIT;
  const screenY = (stage.height / 2 - point.y) / PIXELS_PER_UNIT;
  const difference = screenX / ACROSS;
  const sum = (elevation * RISE - screenY) / DEPTH;
  return [(sum + difference) / 2, elevation, (sum - difference) / 2];
}

/** Box size in world units for a block described in stage pixels. */
export function blockSize(block: IsoBlock): { side: number; height: number } {
  return {
    side: block.width / (2 * ACROSS * PIXELS_PER_UNIT),
    height: block.height / (RISE * PIXELS_PER_UNIT),
  };
}

/** World position part way up a block: 0 is the ground, 1 is the top face. */
export function blockPoint(stage: Stage, block: IsoBlock, level: number): Vec3 {
  const [x, , z] = toWorld(stage, block.ground);
  return [x, blockSize(block).height * level, z];
}

/** The three visible faces of a block as stage polygons, used by the SVG fallback. */
export function blockOutline(block: IsoBlock): { top: Point[]; left: Point[]; right: Point[] } {
  const { x, y } = block.ground;
  const half = block.width / 2;
  const quarter = block.width / 4;
  const top = y - block.height;
  return {
    top: [
      { x: x - half, y: top },
      { x, y: top - quarter },
      { x: x + half, y: top },
      { x, y: top + quarter },
    ],
    left: [
      { x: x - half, y: top },
      { x, y: top + quarter },
      { x, y: y + quarter },
      { x: x - half, y },
    ],
    right: [
      { x, y: top + quarter },
      { x: x + half, y: top },
      { x: x + half, y },
      { x, y: y + quarter },
    ],
  };
}

/** Formats stage points for the SVG `points` attribute. */
export function polygonPoints(points: Point[]): string {
  return points.map((point) => `${point.x},${point.y}`).join(' ');
}
