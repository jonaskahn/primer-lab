/** A web server routes one request to independently deployed services. */
import type { DiagramSpec } from '../diagram';

export const microservicesCall: DiagramSpec = {
  id: 'microservices-call',
  title: 'One request across services',
  description:
    'A web server routes requests to independently deployed services, which can call one another.',
  width: 880,
  height: 300,
  on: ['application-layer'],
  nodes: [
    { id: 'client', label: 'Client', x: 40, y: 128, width: 160, height: 64 },
    { id: 'web', label: 'Web server', x: 288, y: 128, width: 200, height: 64, focal: true },
    { id: 'service-a', label: 'Service A', x: 640, y: 40, width: 200, height: 64 },
    { id: 'service-b', label: 'Service B', x: 640, y: 208, width: 200, height: 64 },
  ],
  edges: [
    { from: 'client', to: 'web', label: 'HTTP', labelDy: -52 },
    { from: 'web', to: 'service-a', label: 'Route', labelDy: -16 },
    { from: 'web', to: 'service-b', label: 'Route', labelDy: 16 },
    { from: 'service-a', to: 'service-b', label: 'Call', labelDy: -24 },
  ],
};
