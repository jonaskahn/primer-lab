/**
 * Stage geometry for the topic illustration. A source, a decision point and three destinations
 * describe most of the topics: DNS, CDN, load balancing, cache, database and queue.
 */
import {
  blockPoint,
  type IsoBlock,
  type Point,
  type Stage,
  type Vec3,
} from '$shared/three/isometric';
import { pointAlong } from '$shared/three/path';

export const TOPIC_STAGE: Stage = { width: 760, height: 420 };

const WIDTH = 104;

const BLOCKS: { id: string; at: Point; height: number }[] = [
  { id: 'source', at: { x: 120, y: 210 }, height: 72 },
  { id: 'router', at: { x: 340, y: 210 }, height: 96 },
  { id: 'one', at: { x: 600, y: 90 }, height: 64 },
  { id: 'two', at: { x: 600, y: 210 }, height: 64 },
  { id: 'three', at: { x: 600, y: 330 }, height: 64 },
];

const CONNECTIONS: [string, string][] = [
  ['source', 'router'],
  ['router', 'one'],
  ['router', 'two'],
  ['router', 'three'],
];

function blockAt(id: string): { id: string; at: Point; height: number } {
  const found = BLOCKS.find((item) => item.id === id);
  if (!found) throw new Error(`Unknown topic block: ${id}`);
  return found;
}

const toBlock = (id: string, active: string): IsoBlock => {
  const found = blockAt(id);
  return {
    id,
    ground: found.at,
    width: WIDTH,
    height: found.height,
    tone: id === active ? 'active' : 'neutral',
  };
};

/** All visible blocks; the picked destination lifts and turns red. */
export function topicBlocks(active: string): IsoBlock[] {
  return BLOCKS.map((block) => toBlock(block.id, active));
}

const centre = (id: string): Vec3 => {
  const block = toBlock(id, '');
  return blockPoint(TOPIC_STAGE, block, 0.5);
};

/** Straight connectors from the source through the router to each destination. */
export function topicWires(): Vec3[][] {
  return CONNECTIONS.map(([from, to]) => [centre(from), centre(to)]);
}

/** Packet positions for one request travelling to the active destination. */
export function topicPacketPositions(elapsed: number, active: string): Vec3[] {
  const route = ['source', 'router', active];
  const progress = (elapsed % 2.6) / 2.6;
  return [pointAlong(route.map(centre), progress)];
}

/** Where the HTML label of each block sits. */
export function topicLabelPoint(id: string): Point {
  const block = blockAt(id);
  return { x: block.at.x, y: block.at.y - block.height - 24 };
}
