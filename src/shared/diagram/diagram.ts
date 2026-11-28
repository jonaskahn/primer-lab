/**
 * Diagram specs with an editorial budget: at most nine nodes, twelve edges and two focal points.
 * Coordinates sit on a four pixel grid. Connectors are orthogonal elbows with a rounded corner.
 */
export interface DiagramNode {
  id: string;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  focal?: boolean;
}

export interface DiagramEdge {
  from: string;
  to: string;
  label?: string;
  secondary?: boolean;
}

export interface DiagramSpec {
  id: string;
  title: string;
  description: string;
  width: number;
  height: number;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

/** The five lesson diagrams, kept inside the editorial budget. */
export const DIAGRAMS: DiagramSpec[] = [
  {
    id: 'request',
    title: 'The path of one request',
    description: 'A client reaches the edge, the app and then its data store.',
    width: 880,
    height: 300,
    nodes: [
      { id: 'client', label: 'Client', x: 40, y: 112, width: 160, height: 64 },
      { id: 'edge', label: 'Load balancer', x: 280, y: 112, width: 200, height: 64, focal: true },
      { id: 'app', label: 'App server', x: 560, y: 112, width: 180, height: 64 },
      { id: 'data', label: 'Database', x: 560, y: 232, width: 180, height: 52 },
    ],
    edges: [
      { from: 'client', to: 'edge' },
      { from: 'edge', to: 'app', label: 'HTTP' },
      { from: 'app', to: 'data', label: 'Query', secondary: true },
    ],
  },
  {
    id: 'cache-flow',
    title: 'Cache aside',
    description: 'A read checks the cache before it reaches the database.',
    width: 880,
    height: 300,
    nodes: [
      { id: 'app', label: 'App', x: 40, y: 112, width: 160, height: 64 },
      { id: 'cache', label: 'Cache', x: 300, y: 40, width: 200, height: 64, focal: true },
      { id: 'db', label: 'Database', x: 300, y: 200, width: 200, height: 64 },
      { id: 'answer', label: 'Response', x: 620, y: 112, width: 180, height: 64 },
    ],
    edges: [
      { from: 'app', to: 'cache', label: 'Read' },
      { from: 'cache', to: 'db', label: 'Miss', secondary: true },
      { from: 'db', to: 'answer', label: 'Fill' },
      { from: 'cache', to: 'answer' },
    ],
  },
  {
    id: 'cap-choice',
    title: 'The CAP choice',
    description: 'A network split forces a choice between consistent and available reads.',
    width: 880,
    height: 320,
    nodes: [
      { id: 'client', label: 'Client', x: 40, y: 128, width: 160, height: 64 },
      { id: 'split', label: 'Partition', x: 280, y: 128, width: 200, height: 64, focal: true },
      { id: 'cp', label: 'Consistent', x: 600, y: 48, width: 200, height: 64 },
      { id: 'ap', label: 'Available', x: 600, y: 208, width: 200, height: 64 },
    ],
    edges: [
      { from: 'client', to: 'split' },
      { from: 'split', to: 'cp', label: 'CP' },
      { from: 'split', to: 'ap', label: 'AP' },
    ],
  },
  {
    id: 'queue',
    title: 'A queue absorbs work',
    description: 'Slow work waits in a queue while workers finish it in the background.',
    width: 880,
    height: 300,
    nodes: [
      { id: 'client', label: 'Client', x: 40, y: 112, width: 160, height: 64 },
      { id: 'queue', label: 'Queue', x: 280, y: 112, width: 200, height: 64, focal: true },
      { id: 'worker', label: 'Worker', x: 580, y: 48, width: 200, height: 64 },
      { id: 'retry', label: 'Retry later', x: 580, y: 200, width: 200, height: 64 },
    ],
    edges: [
      { from: 'client', to: 'queue', label: 'Send' },
      { from: 'queue', to: 'worker', label: 'Take' },
      { from: 'queue', to: 'retry', label: 'Full', secondary: true },
    ],
  },
  {
    id: 'replication',
    title: 'Master and replicas',
    description: 'Writes go to the master; reads can be served by replicas.',
    width: 880,
    height: 320,
    nodes: [
      { id: 'write', label: 'Write', x: 40, y: 128, width: 160, height: 64 },
      { id: 'master', label: 'Master', x: 280, y: 128, width: 200, height: 64, focal: true },
      { id: 'r1', label: 'Replica 1', x: 600, y: 48, width: 200, height: 64 },
      { id: 'r2', label: 'Replica 2', x: 600, y: 208, width: 200, height: 64 },
    ],
    edges: [
      { from: 'write', to: 'master' },
      { from: 'master', to: 'r1', label: 'Copy' },
      { from: 'master', to: 'r2', label: 'Copy' },
    ],
  },
];

/** Editorial budget enforced by tests. */
export const LIMITS = { nodes: 9, edges: 12, focal: 2 };

/** Orthogonal elbow with a rounded corner, in SVG path syntax. */
export function elbow(from: { x: number; y: number }, to: { x: number; y: number }): string {
  const mid = Math.round((from.x + to.x) / 2);
  const radius = 8;
  const direction = to.y > from.y ? 1 : -1;
  return [
    `M ${from.x} ${from.y}`,
    `H ${mid - radius}`,
    `Q ${mid} ${from.y} ${mid} ${from.y + radius * direction}`,
    `V ${to.y - radius * direction}`,
    `Q ${mid} ${to.y} ${mid + radius} ${to.y}`,
    `H ${to.x}`,
  ].join(' ');
}

/** Centre of a node's right edge. */
export function edgePoint(node: DiagramNode): { x: number; y: number } {
  return { x: node.x + node.width, y: Math.round(node.y + node.height / 2) };
}

/** Centre of a node's left edge. */
export function entryPoint(node: DiagramNode): { x: number; y: number } {
  return { x: node.x, y: Math.round(node.y + node.height / 2) };
}

/** Finds a diagram by id. */
export function findDiagram(id: string): DiagramSpec | undefined {
  return DIAGRAMS.find((spec) => spec.id === id);
}
