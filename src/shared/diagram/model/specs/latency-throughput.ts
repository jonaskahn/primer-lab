/** One request's wait and the service's completion rate are different measurements. */
import type { DiagramSpec } from '../diagram';

export const latencyThroughput: DiagramSpec = {
  id: 'latency-throughput',
  title: 'Latency is a wait; throughput is a rate',
  description: 'One request takes 100 ms. A service finishes 1,000 such requests each second.',
  width: 880,
  height: 300,
  on: ['latency-vs-throughput'],
  nodes: [
    {
      id: 'latency',
      label: 'One request · 100 ms',
      x: 40,
      y: 40,
      width: 280,
      height: 64,
      focal: true,
    },
    { id: 'throughput', label: 'Completed work · 1,000/s', x: 40, y: 196, width: 280, height: 64 },
    { id: 'goal-latency', label: 'Acceptable wait', x: 600, y: 40, width: 240, height: 64 },
    { id: 'goal-throughput', label: 'Maximal throughput', x: 600, y: 196, width: 240, height: 64 },
  ],
  edges: [
    { from: 'latency', to: 'goal-latency' },
    { from: 'throughput', to: 'goal-throughput' },
  ],
};
