/**
 * Layout of the lesson stage: three clients, one balancer and three servers.
 */
import { blockPoint, type IsoBlock, type Point, type Vec3 } from '$shared/three/isometric';
import { lerp } from '$shared/three/path';
import { CLIENT_COUNT, SERVER_NAMES, type Request } from './loadBalancer';

export const LESSON_STAGE = { width: 880, height: 460 };

const CLIENT_GROUNDS: Point[] = [
  { x: 90, y: 144 },
  { x: 90, y: 254 },
  { x: 90, y: 364 },
];
const BALANCER_GROUND: Point = { x: 380, y: 260 };
const SERVER_GROUNDS: Point[] = [
  { x: 700, y: 135 },
  { x: 700, y: 265 },
  { x: 700, y: 395 },
];

const client = (index: number): IsoBlock => ({
  id: `client-${index}`,
  ground: CLIENT_GROUNDS[index % CLIENT_COUNT] ?? BALANCER_GROUND,
  width: 68,
  height: 24,
  tone: 'neutral',
});

const balancer: IsoBlock = {
  id: 'balancer',
  ground: BALANCER_GROUND,
  width: 140,
  height: 50,
  tone: 'neutral',
};

const server = (index: number, down: readonly number[] = []): IsoBlock => ({
  id: `server-${SERVER_NAMES[index] ?? index}`,
  ground: SERVER_GROUNDS[index] ?? BALANCER_GROUND,
  width: 108,
  height: 45,
  tone: down.includes(index) ? 'down' : 'neutral',
});

const above = (block: IsoBlock): Vec3 => blockPoint(LESSON_STAGE, block, 1.15);

/** All blocks. Servers listed in `down` are drawn as out of service. */
export function lessonBlocks(down: readonly number[]): IsoBlock[] {
  return [
    ...CLIENT_GROUNDS.map((_, index) => client(index)),
    balancer,
    ...SERVER_GROUNDS.map((_, index) => server(index, down)),
  ];
}

/** Lines from each client to the balancer and from the balancer to each server. */
export function lessonWires(): Vec3[][] {
  return [
    ...CLIENT_GROUNDS.map((_, index) => [above(client(index)), above(balancer)]),
    ...SERVER_GROUNDS.map((_, index) => [above(balancer), above(server(index))]),
  ];
}

/** Where a request is drawn. Before a server is chosen it heads for the balancer. */
export function packetPosition(request: Request): Vec3 {
  if (request.server === null) {
    return lerp(above(client(request.client)), above(balancer), Math.min(1, request.progress * 2));
  }
  const travelled = Math.min(1, Math.max(0, (request.progress - 0.5) * 2));
  return lerp(above(balancer), above(server(request.server)), travelled);
}

export const LESSON_LABELS: { text: string; point: Point }[] = [
  { text: 'Clients', point: { x: 90, y: 415 } },
  { text: 'Load balancer', point: { x: 380, y: 330 } },
  { text: 'A', point: { x: 795, y: 112 } },
  { text: 'B', point: { x: 795, y: 242 } },
  { text: 'C, slow', point: { x: 810, y: 372 } },
];
