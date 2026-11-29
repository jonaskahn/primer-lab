/** Both database nodes accept writes and replicate changes to each other. */
import type { DiagramSpec } from '../diagram';

export const masterMaster: DiagramSpec = {
  id: 'master-master',
  title: 'Two masters accept writes',
  description: 'Both database nodes accept writes and replicate changes to each other.',
  width: 880,
  height: 300,
  on: ['database/master-master-replication'],
  nodes: [
    { id: 'writer', label: 'Application', x: 40, y: 128, width: 160, height: 64 },
    { id: 'master-a', label: 'Master A', x: 360, y: 40, width: 200, height: 64, focal: true },
    { id: 'master-b', label: 'Master B', x: 360, y: 208, width: 200, height: 64, focal: true },
  ],
  edges: [
    { from: 'writer', to: 'master-a', label: 'Write' },
    { from: 'writer', to: 'master-b', label: 'Write' },
    { from: 'master-a', to: 'master-b', label: 'Replicate', labelDx: 152 },
    { from: 'master-b', to: 'master-a', label: 'Replicate', labelDx: -152, secondary: true },
  ],
};
