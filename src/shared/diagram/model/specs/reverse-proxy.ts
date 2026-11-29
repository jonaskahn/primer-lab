/** A reverse proxy presents one public entry point and forwards requests to private backends. */
import type { DiagramSpec } from '../diagram';

export const reverseProxy: DiagramSpec = {
  id: 'reverse-proxy',
  title: 'One public entry point',
  description:
    'The reverse proxy hides the backend and can serve cached or static content without forwarding the request.',
  width: 880,
  height: 300,
  on: ['reverse-proxy-web-server/how'],
  nodes: [
    { id: 'client', label: 'Internet client', x: 40, y: 128, width: 160, height: 64 },
    {
      id: 'proxy',
      label: 'Reverse proxy',
      x: 288,
      y: 128,
      width: 200,
      height: 64,
      focal: true,
    },
    { id: 'backend', label: 'Private backend', x: 640, y: 128, width: 200, height: 64 },
  ],
  edges: [
    { from: 'client', to: 'proxy', label: 'Request', labelDy: -52 },
    { from: 'proxy', to: 'client', label: 'Response', secondary: true, labelDy: 52 },
    { from: 'proxy', to: 'backend', label: 'Forward', labelDy: -52 },
    { from: 'backend', to: 'proxy', label: 'Return', secondary: true, labelDy: 52 },
    { from: 'proxy', to: 'proxy', label: 'Cache or static', labelDy: 84 },
  ],
};
