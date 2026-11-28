/**
 * Layout of the request map: blocks, the lines between them and the paths packets follow.
 */
import { blockPoint, type IsoBlock, type Point, type Vec3 } from '$shared/three/isometric';
import { pointAlong } from '$shared/three/path';
import { MAP_NODES, type MapNodeId } from './nodes';

export const MAP_STAGE = { width: 880, height: 520 };

const BLOCK_WIDTH = 112;
const LABEL_GAP = 54;

const CONNECTIONS: [MapNodeId, MapNodeId][] = [
  ['client', 'dns'],
  ['client', 'cdn'],
  ['client', 'lb'],
  ['lb', 'proxy'],
  ['proxy', 'app'],
  ['app', 'cache'],
  ['app', 'db'],
  ['app', 'queue'],
];

export interface Flow {
  route: MapNodeId[];
  /** Seconds for one trip. */
  duration: number;
  /** Seconds before the first trip starts. */
  delay: number;
}

export const FLOWS: Flow[] = [
  { route: ['client', 'lb', 'proxy', 'app', 'db'], duration: 3.2, delay: 0 },
  { route: ['client', 'lb', 'proxy', 'app', 'cache'], duration: 3.2, delay: 1.1 },
  { route: ['client', 'cdn'], duration: 2.8, delay: 0.5 },
];

const toBlock = (id: MapNodeId, selected: MapNodeId): IsoBlock => ({
  id,
  ground: MAP_NODES[id].ground,
  width: BLOCK_WIDTH,
  height: MAP_NODES[id].height,
  tone: id === selected ? 'active' : 'neutral',
});

/** All blocks, with the selected one marked active. */
export function mapBlocks(selected: MapNodeId): IsoBlock[] {
  return Object.values(MAP_NODES).map((node) => toBlock(node.id, selected));
}

const centreOf = (id: MapNodeId): Vec3 => blockPoint(MAP_STAGE, toBlock(id, id), 0.5);

/** One straight line per connection, from block centre to block centre. */
export function mapWires(): Vec3[][] {
  return CONNECTIONS.map(([from, to]) => [centreOf(from), centreOf(to)]);
}

/** Where each packet is after `elapsed` seconds of motion. */
export function flowPositions(elapsed: number): Vec3[] {
  return FLOWS.map((flow) => {
    const progress = (Math.max(0, elapsed - flow.delay) / flow.duration) % 1;
    return pointAlong(flow.route.map(centreOf), progress);
  });
}

/** Where a node's label sits, just above its block. */
export function labelPoint(id: MapNodeId): Point {
  const { ground, height } = MAP_NODES[id];
  return { x: ground.x, y: ground.y - height - LABEL_GAP };
}
