/** A pull CDN serves a cache hit at the edge and fetches a miss from the origin. */
import type { DiagramSpec } from '../diagram';

export const cdnEdge: DiagramSpec = {
  id: 'cdn-edge',
  title: 'A request at the CDN edge',
  description:
    'DNS points the client to a nearby edge cache. A hit returns immediately; a miss fetches from the origin.',
  width: 880,
  height: 300,
  on: ['content-delivery-network/pull-cdns'],
  nodes: [
    { id: 'client', label: 'Client', x: 40, y: 128, width: 160, height: 64 },
    { id: 'dns', label: 'DNS', x: 288, y: 40, width: 160, height: 64 },
    {
      id: 'edge',
      label: 'CDN edge cache',
      x: 288,
      y: 192,
      width: 200,
      height: 64,
      focal: true,
    },
    { id: 'origin', label: 'Origin server', x: 640, y: 128, width: 200, height: 64 },
  ],
  edges: [
    { from: 'client', to: 'dns', label: 'Lookup', labelDy: 16 },
    { from: 'dns', to: 'client', label: 'Edge IP', secondary: true, labelDy: -16 },
    { from: 'client', to: 'edge', label: 'Request', labelDy: -16 },
    { from: 'edge', to: 'client', label: 'Hit', secondary: true, labelDy: 16 },
    { from: 'edge', to: 'origin', label: 'Miss', labelDy: 16 },
    { from: 'origin', to: 'edge', label: 'Fetch', secondary: true, labelDy: -16 },
  ],
};
