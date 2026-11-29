/** Eventual consistency permits a replica to return an older value until the write arrives. */
import type { DiagramSpec } from '../diagram';

export const consistencyLevels: DiagramSpec = {
  id: 'consistency-levels',
  title: 'A replica can lag behind the primary',
  description: 'After a write, one replica may still return an older value until the copy arrives.',
  width: 880,
  height: 300,
  on: ['consistency-patterns/eventual-consistency'],
  nodes: [
    { id: 'write', label: 'Write', x: 40, y: 116, width: 160, height: 64 },
    { id: 'primary', label: 'Primary · new value', x: 300, y: 116, width: 220, height: 64 },
    {
      id: 'stale',
      label: 'Replica · old value',
      x: 640,
      y: 116,
      width: 200,
      height: 64,
      focal: true,
    },
  ],
  edges: [
    { from: 'write', to: 'primary' },
    { from: 'primary', to: 'stale', secondary: true },
  ],
};
