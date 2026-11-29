/** A hash maps a key to a bucket, where separate chaining resolves collisions. */
import type { DiagramSpec } from '../diagram';

export const hashTable: DiagramSpec = {
  id: 'hash-table',
  title: 'From key to bucket',
  description: 'Hashing chooses a bucket, and separate chaining stores colliding entries together.',
  width: 880,
  height: 300,
  on: ['ood:hash_table'],
  nodes: [
    { id: 'key', label: 'Key: 42', x: 40, y: 128, width: 160, height: 64 },
    {
      id: 'hash',
      label: 'Hash function',
      x: 288,
      y: 128,
      width: 200,
      height: 64,
      focal: true,
    },
    { id: 'bucket', label: 'Bucket 2', x: 640, y: 128, width: 200, height: 64 },
  ],
  edges: [{ from: 'key', to: 'hash', label: 'Hash', labelDx: -40, labelDy: -28 }],
};
