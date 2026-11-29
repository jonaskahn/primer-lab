/** A cache write updates memory before or after the backing database write. */
import type { DiagramSpec } from '../diagram';

export const cacheWrites: DiagramSpec = {
  id: 'cache-writes',
  title: 'Where a cache write goes',
  description:
    'The app writes to the cache and the database; write-through waits for both, while write-behind acknowledges first.',
  width: 880,
  height: 300,
  on: ['cache/write-through', 'cache/write-behind-write-back', 'cache/refresh-ahead'],
  nodes: [
    { id: 'app', label: 'Application', x: 40, y: 128, width: 160, height: 64 },
    { id: 'cache', label: 'Cache', x: 288, y: 128, width: 200, height: 64, focal: true },
    { id: 'database', label: 'Database', x: 640, y: 128, width: 200, height: 64 },
  ],
  edges: [
    { from: 'app', to: 'cache', label: 'Write', labelDy: -52 },
    { from: 'cache', to: 'database', label: 'Write through', labelDy: -56 },
    { from: 'cache', to: 'database', label: 'Write behind', secondary: true, labelDy: 52 },
  ],
};
