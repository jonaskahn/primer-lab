/** Three targeted topologies where distance, arrival time or changing roles teaches the idea. */
import type { TopologySpec } from '$shared/three/topology';

export const EXTRA_TOPOLOGIES: TopologySpec[] = [
  {
    id: 'cdn',
    title: 'Nearby edge, distant origin',
    summary: 'A nearby edge cache avoids the long trip to the origin for a hit.',
    stage: { width: 880, height: 420 },
    nodes: [
      { id: 'user', label: 'User', at: { x: 120, y: 250 } },
      { id: 'edge', label: 'Nearby edge', at: { x: 420, y: 250 }, focal: true },
      { id: 'origin', label: 'Distant origin', at: { x: 740, y: 250 } },
    ],
    edges: [
      ['user', 'edge'],
      ['edge', 'origin'],
    ],
    route: ['user', 'edge', 'origin'],
  },
  {
    id: 'replica-lag',
    title: 'A replica catches up later',
    summary: 'The primary has the write before the copy reaches the replica.',
    stage: { width: 880, height: 420 },
    nodes: [
      { id: 'primary', label: 'Primary · new', at: { x: 280, y: 250 }, focal: true },
      { id: 'replica', label: 'Replica · old', at: { x: 640, y: 250 } },
    ],
    edges: [['primary', 'replica']],
    route: ['primary', 'replica'],
  },
  {
    id: 'failover',
    title: 'A replica is promoted after failure',
    summary: 'When the primary goes down, a replica takes over the write role.',
    stage: { width: 880, height: 420 },
    nodes: [
      { id: 'primary', label: 'Primary · down', at: { x: 280, y: 250 } },
      { id: 'replica', label: 'Replica · promoted', at: { x: 640, y: 250 }, focal: true },
    ],
    edges: [['primary', 'replica']],
    route: ['primary', 'replica'],
  },
];
