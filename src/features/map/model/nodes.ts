/**
 * The nine building blocks on the request map, adapted from the primer.
 */
import type { Point } from '$shared/three/isometric';

export type MapNodeId =
  'client' | 'dns' | 'cdn' | 'lb' | 'proxy' | 'app' | 'cache' | 'db' | 'queue';

export interface MapNode {
  id: MapNodeId;
  label: string;
  title: string;
  summary: string;
  cost: string;
  /** Heading anchor in the primer README. */
  anchor: string;
  ground: Point;
  /** Height of the block on screen, in stage pixels. */
  height: number;
}

export const MAP_NODES: Record<MapNodeId, MapNode> = {
  client: {
    id: 'client',
    label: 'Client',
    title: 'Client',
    summary: 'The browser or app that sends the request. It can cache answers on its own side.',
    cost: 'Cached data on the client can become stale.',
    anchor: 'client-caching',
    ground: { x: 100, y: 340 },
    height: 20,
  },
  dns: {
    id: 'dns',
    label: 'DNS',
    title: 'Domain name system',
    summary: 'It turns a domain name such as www.example.com into an IP address.',
    cost: 'A lookup adds a small delay, and cached records change slowly.',
    anchor: 'domain-name-system',
    ground: { x: 150, y: 190 },
    height: 40,
  },
  cdn: {
    id: 'cdn',
    label: 'CDN',
    title: 'Content delivery network',
    summary: 'Proxy servers around the world serve content from a place close to the user.',
    cost: 'The bill grows with traffic, and content can be stale until it expires.',
    anchor: 'content-delivery-network',
    ground: { x: 350, y: 140 },
    height: 40,
  },
  lb: {
    id: 'lb',
    label: 'Load balancer',
    title: 'Load balancer',
    summary: 'It spreads requests across servers and stops sending them to unhealthy ones.',
    cost: 'It can become a bottleneck. A single balancer is a single point of failure.',
    anchor: 'load-balancer',
    ground: { x: 290, y: 300 },
    height: 30,
  },
  proxy: {
    id: 'proxy',
    label: 'Reverse proxy',
    title: 'Reverse proxy',
    summary: 'A web server in front of internal services that gives the public one interface.',
    cost: 'It adds complexity, and a single proxy is a single point of failure.',
    anchor: 'reverse-proxy-web-server',
    ground: { x: 500, y: 245 },
    height: 45,
  },
  app: {
    id: 'app',
    label: 'App layer',
    title: 'Application layer',
    summary: 'Kept apart from the web layer, so each one scales on its own.',
    cost: 'Small services need a different way to deploy and operate.',
    anchor: 'application-layer',
    ground: { x: 470, y: 420 },
    height: 60,
  },
  cache: {
    id: 'cache',
    label: 'Cache',
    title: 'Cache',
    summary: 'It keeps popular data close, often in memory, and protects the database.',
    cost: 'Cached data must stay in step with the database.',
    anchor: 'cache',
    ground: { x: 680, y: 285 },
    height: 35,
  },
  db: {
    id: 'db',
    label: 'Database',
    title: 'Database',
    summary: 'It stores the data. You can replicate, federate or shard it, or choose NoSQL.',
    cost: 'Each way of scaling adds hardware, logic or delay between copies.',
    anchor: 'database',
    ground: { x: 690, y: 470 },
    height: 70,
  },
  queue: {
    id: 'queue',
    label: 'Queue',
    title: 'Message queue',
    summary: 'Slow work waits in a queue and workers finish it in the background.',
    cost: 'Cheap or real-time work gets slower with a queue.',
    anchor: 'asynchronism',
    ground: { x: 270, y: 455 },
    height: 25,
  },
};
