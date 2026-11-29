/** An LRU cache pairs constant-time lookup with least-to-most-recent recency order. */
import type { DiagramSpec } from '../diagram';

export const lruCache: DiagramSpec = {
  id: 'lru-cache',
  title: 'Lookup plus recency',
  description:
    'The lookup finds an entry, while the linked list orders it from least to most recent.',
  width: 880,
  height: 300,
  on: ['ood:lru_cache'],
  nodes: [
    { id: 'lookup', label: 'Lookup', x: 40, y: 128, width: 160, height: 64 },
    {
      id: 'cache',
      label: 'LRU cache',
      x: 288,
      y: 128,
      width: 200,
      height: 64,
      focal: true,
    },
    { id: 'recent', label: 'Most recent', x: 640, y: 128, width: 200, height: 64 },
  ],
  edges: [{ from: 'lookup', to: 'cache', label: 'Get', labelDx: -40, labelDy: -28 }],
};
