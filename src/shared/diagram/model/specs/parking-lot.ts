/** A parking lot finds a fitting spot by checking each level. */
import type { DiagramSpec } from '../diagram';

export const parkingLot: DiagramSpec = {
  id: 'parking-lot',
  title: 'Allocate a parking spot',
  description:
    'The lot checks each level for a spot that fits the vehicle and records the allocation.',
  width: 880,
  height: 300,
  on: ['ood:parking_lot'],
  nodes: [
    { id: 'vehicle', label: 'Vehicle', x: 40, y: 128, width: 160, height: 64 },
    {
      id: 'level',
      label: 'Parking level',
      x: 288,
      y: 128,
      width: 200,
      height: 64,
      focal: true,
    },
    { id: 'spot', label: 'Parking spot', x: 640, y: 128, width: 200, height: 64 },
  ],
  edges: [
    { from: 'vehicle', to: 'level', label: 'Park', labelDx: -40, labelDy: -28 },
    { from: 'level', to: 'spot', label: 'Allocate', labelDx: -72, labelDy: -28 },
  ],
};
