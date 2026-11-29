/** HTTP describes a message while TCP or UDP carries its bytes between two hosts. */
import type { DiagramSpec } from '../diagram';

export const protocolLayers: DiagramSpec = {
  id: 'protocol-layers',
  title: 'How protocol layers carry a request',
  description:
    'HTTP describes the message. TCP or UDP carries its bytes between the client and server.',
  width: 880,
  height: 300,
  on: [
    'communication',
    'communication/hypertext-transfer-protocol-http',
    'communication/transmission-control-protocol-tcp',
    'communication/user-datagram-protocol-udp',
  ],
  nodes: [
    { id: 'client', label: 'Client', x: 40, y: 128, width: 160, height: 64 },
    { id: 'http', label: 'HTTP', x: 288, y: 40, width: 160, height: 64, focal: true },
    { id: 'transport', label: 'TCP or UDP', x: 288, y: 200, width: 160, height: 64 },
    { id: 'server', label: 'Server', x: 640, y: 128, width: 200, height: 64 },
  ],
  edges: [
    { from: 'client', to: 'http', label: 'Request', labelDy: -16 },
    { from: 'http', to: 'transport', label: 'Bytes', labelDy: -24 },
    { from: 'transport', to: 'server', label: 'Delivery', labelDy: 16 },
    { from: 'server', to: 'transport', label: 'Response', secondary: true, labelDy: -16 },
    { from: 'transport', to: 'http', label: 'Decode', labelDy: 32 },
    { from: 'http', to: 'client', label: 'Render', secondary: true, labelDy: 16 },
  ],
};
