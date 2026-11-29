/**
 * A small data-driven topology shared by the 3D scene and its SVG fallback. Positions are in
 * stage pixels, converted to world units by `isometric.ts`.
 */
import { blockPoint, type IsoBlock, type Point, type Stage, type Vec3 } from './isometric';
import { EXTRA_TOPOLOGIES } from '$shared/diagram/model/specs/extra-topologies';

export interface TopologyNode {
  id: string;
  label: string;
  at: Point;
  height?: number;
  focal?: boolean;
}

export interface TopologySpec {
  id: string;
  title: string;
  summary: string;
  stage: Stage;
  nodes: TopologyNode[];
  edges: [string, string][];
  /** Ordered path for the travelling packet. */
  route: string[];
  /** Routes and block ids that should show this visual. */
  on?: string[];
}

const WIDTH = 96;

export function blocksFor(spec: TopologySpec, active = ''): IsoBlock[] {
  return spec.nodes.map((node) => ({
    id: node.id,
    ground: node.at,
    width: WIDTH,
    height: node.height ?? 48,
    tone: node.focal || node.id === active ? 'active' : 'neutral',
  }));
}

export function wiresFor(spec: TopologySpec): Vec3[][] {
  const blocks = blocksFor(spec);
  const centre = (id: string): Vec3 => {
    const block = blocks.find((item) => item.id === id);
    if (!block) throw new Error(`Unknown topology node: ${id}`);
    return blockPoint(spec.stage, block, 0.5);
  };
  return spec.edges.map(([from, to]) => [centre(from), centre(to)]);
}

/** Six flagship diagrams, authored in stage pixels from the primer's prose. */
export const TOPOLOGIES: TopologySpec[] = [
  {
    id: 'cap',
    title: 'CAP trade-off',
    summary: 'A partition forces a choice between consistent reads and available reads.',
    stage: { width: 640, height: 360 },
    nodes: [
      { id: 'client', label: 'Client', at: { x: 90, y: 180 } },
      { id: 'split', label: 'Partition', at: { x: 310, y: 180 }, height: 64, focal: true },
      { id: 'cp', label: 'Consistency', at: { x: 530, y: 90 } },
      { id: 'ap', label: 'Availability', at: { x: 530, y: 270 } },
    ],
    edges: [
      ['client', 'split'],
      ['split', 'cp'],
      ['split', 'ap'],
    ],
    route: ['client', 'split', 'cp'],
  },
  {
    id: 'cache-aside',
    title: 'Cache aside',
    summary: 'The app checks the cache, reads the database on a miss and fills the cache.',
    stage: { width: 720, height: 380 },
    nodes: [
      { id: 'app', label: 'App', at: { x: 100, y: 190 } },
      { id: 'cache', label: 'Cache', at: { x: 340, y: 110 }, focal: true },
      { id: 'db', label: 'Database', at: { x: 340, y: 290 } },
      { id: 'result', label: 'Result', at: { x: 590, y: 190 } },
    ],
    edges: [
      ['app', 'cache'],
      ['cache', 'db'],
      ['db', 'result'],
    ],
    route: ['app', 'cache', 'db', 'result'],
  },
  {
    id: 'replication',
    title: 'Replication',
    summary: 'A write reaches the master and then copies to read replicas.',
    stage: { width: 720, height: 380 },
    nodes: [
      { id: 'write', label: 'Write', at: { x: 100, y: 190 } },
      { id: 'master', label: 'Master', at: { x: 340, y: 190 }, focal: true },
      { id: 'r1', label: 'Replica 1', at: { x: 590, y: 100 } },
      { id: 'r2', label: 'Replica 2', at: { x: 590, y: 280 } },
    ],
    edges: [
      ['write', 'master'],
      ['master', 'r1'],
      ['master', 'r2'],
    ],
    route: ['write', 'master', 'r1'],
  },
  {
    id: 'dns',
    title: 'DNS lookup',
    summary: 'A name walks from the browser through resolvers to an authoritative server.',
    stage: { width: 740, height: 380 },
    nodes: [
      { id: 'browser', label: 'Browser', at: { x: 90, y: 190 } },
      { id: 'resolver', label: 'Resolver', at: { x: 300, y: 190 } },
      { id: 'root', label: 'Root', at: { x: 520, y: 80 } },
      { id: 'auth', label: 'Authoritative', at: { x: 620, y: 280 }, focal: true },
    ],
    edges: [
      ['browser', 'resolver'],
      ['resolver', 'root'],
      ['root', 'auth'],
    ],
    route: ['browser', 'resolver', 'root', 'auth'],
  },
  {
    id: 'sharding',
    title: 'Sharding',
    summary: 'A router sends each key to one shard so no single database holds all rows.',
    stage: { width: 740, height: 380 },
    nodes: [
      { id: 'key', label: 'Key', at: { x: 90, y: 190 } },
      { id: 'router', label: 'Router', at: { x: 310, y: 190 }, focal: true },
      { id: 's1', label: 'Shard 1', at: { x: 550, y: 80 } },
      { id: 's2', label: 'Shard 2', at: { x: 550, y: 190 } },
      { id: 's3', label: 'Shard 3', at: { x: 550, y: 300 } },
    ],
    edges: [
      ['key', 'router'],
      ['router', 's1'],
      ['router', 's2'],
      ['router', 's3'],
    ],
    route: ['key', 'router', 's2'],
  },
  {
    id: 'backpressure',
    title: 'Back pressure',
    summary: 'A full queue tells clients to retry later instead of accepting unlimited work.',
    stage: { width: 740, height: 380 },
    nodes: [
      { id: 'client', label: 'Client', at: { x: 90, y: 190 } },
      { id: 'queue', label: 'Queue', at: { x: 330, y: 190 }, height: 70, focal: true },
      { id: 'worker', label: 'Worker', at: { x: 570, y: 120 } },
      { id: 'retry', label: 'Retry later', at: { x: 570, y: 280 } },
    ],
    edges: [
      ['client', 'queue'],
      ['queue', 'worker'],
      ['queue', 'retry'],
    ],
    route: ['client', 'queue', 'worker'],
  },
  ...EXTRA_TOPOLOGIES,
];

/** Finds a topology by id. */
export function findTopology(id: string): TopologySpec | undefined {
  return TOPOLOGIES.find((spec) => spec.id === id);
}

/** Position of a packet at time `elapsed` seconds along the route. */
export function packetPosition(spec: TopologySpec, elapsed: number): Vec3 {
  const blocks = blocksFor(spec);
  const points = spec.route.map((id) => {
    const block = blocks.find((item) => item.id === id);
    if (!block) throw new Error(`Unknown topology node: ${id}`);
    return blockPoint(spec.stage, block, 0.5);
  });
  if (points.length === 0) return [0, 0, 0];
  const progress = (elapsed % 2.4) / 2.4;
  const scaled = progress * (points.length - 1);
  const index = Math.min(Math.floor(scaled), points.length - 2);
  const from = points[index];
  const to = points[index + 1];
  if (!from || !to) return points[0] ?? [0, 0, 0];
  const fraction = scaled - index;
  const [fx, fy, fz] = from;
  const [tx, ty, tz] = to;
  if (fx === undefined || fy === undefined || fz === undefined) return [0, 0, 0];
  if (tx === undefined || ty === undefined || tz === undefined) return [0, 0, 0];
  return [fx + (tx - fx) * fraction, fy + (ty - fy) * fraction, fz + (tz - fz) * fraction];
}

/** HTML label anchors for a topology, in stage pixels, clamped so the chip stays on stage. */
export function labelPoints(spec: TopologySpec): { id: string; label: string; point: Point }[] {
  return spec.nodes.map((node) => {
    const chipWidth = Math.min(node.label.length * 7 + 24, spec.stage.width * 0.46);
    const point = {
      x: Math.max(chipWidth / 2, Math.min(node.at.x, spec.stage.width - chipWidth / 2)),
      y: Math.max(24, Math.min(node.at.y - (node.height ?? 48) - 24, spec.stage.height - 24)),
    };
    return { id: node.id, label: node.label, point };
  });
}
