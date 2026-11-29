/** One query layer reads from autonomous databases with their own data and schemas. */
import type { DiagramSpec } from '../diagram';

export const federation: DiagramSpec = {
  id: 'federation',
  title: 'A federated database query',
  description:
    'A query layer reads from autonomous databases that keep their own data and schemas.',
  width: 880,
  height: 300,
  on: ['database/federation'],
  nodes: [
    { id: 'client', label: 'Client', x: 40, y: 128, width: 160, height: 64 },
    { id: 'query', label: 'Query layer', x: 288, y: 128, width: 200, height: 64, focal: true },
    { id: 'users', label: 'Users database', x: 640, y: 40, width: 200, height: 64 },
    { id: 'orders', label: 'Orders database', x: 640, y: 208, width: 200, height: 64 },
  ],
  edges: [
    { from: 'client', to: 'query', label: 'Query', labelDy: -52 },
    { from: 'query', to: 'users', label: 'SQL', labelDy: -16 },
    { from: 'query', to: 'orders', label: 'SQL', labelDy: 16 },
    { from: 'users', to: 'query', label: 'Rows', secondary: true, labelDy: 16 },
    { from: 'orders', to: 'query', label: 'Rows', secondary: true, labelDy: -16 },
    { from: 'query', to: 'client', label: 'Results', secondary: true, labelDy: 72 },
  ],
};
