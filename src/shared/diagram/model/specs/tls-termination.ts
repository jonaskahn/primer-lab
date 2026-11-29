/** TLS is decrypted at a trusted proxy so private backends can use plain HTTP. */
import type { DiagramSpec } from '../diagram';

export const tlsTermination: DiagramSpec = {
  id: 'tls-termination',
  title: 'TLS termination at the proxy',
  description:
    'The proxy accepts encrypted TLS traffic, decrypts it, and forwards plain HTTP to the private backend.',
  width: 880,
  height: 300,
  on: ['security'],
  nodes: [
    { id: 'client', label: 'Browser', x: 40, y: 128, width: 160, height: 64 },
    {
      id: 'proxy',
      label: 'TLS proxy',
      x: 288,
      y: 128,
      width: 200,
      height: 64,
      focal: true,
    },
    { id: 'backend', label: 'Private backend', x: 640, y: 128, width: 200, height: 64 },
  ],
  edges: [
    { from: 'client', to: 'proxy', label: 'TLS', labelDy: -52 },
    { from: 'proxy', to: 'backend', label: 'HTTP', labelDy: -52 },
  ],
};
