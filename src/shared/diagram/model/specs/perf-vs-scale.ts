/** Vertical scaling makes one server bigger; horizontal scaling adds more servers. */
import type { DiagramSpec } from '../diagram';

export const perfVsScale: DiagramSpec = {
  id: 'perf-vs-scale',
  title: 'Performance and scalability are different',
  description:
    'A bigger server improves one system; more servers increase the capacity of the service.',
  width: 880,
  height: 320,
  on: ['performance-vs-scalability'],
  nodes: [
    { id: 'request', label: 'Requests', x: 40, y: 128, width: 160, height: 64 },
    { id: 'big', label: 'One bigger server', x: 300, y: 40, width: 200, height: 64 },
    { id: 'servers', label: 'More servers', x: 300, y: 200, width: 200, height: 64, focal: true },
    { id: 'latency', label: 'Lower latency', x: 640, y: 40, width: 200, height: 64 },
    { id: 'capacity', label: 'Higher capacity', x: 640, y: 200, width: 200, height: 64 },
  ],
  edges: [
    { from: 'request', to: 'big' },
    { from: 'big', to: 'latency' },
    { from: 'request', to: 'servers' },
    { from: 'servers', to: 'capacity' },
  ],
};
