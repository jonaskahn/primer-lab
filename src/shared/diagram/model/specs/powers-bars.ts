/** Each step adds one binary order of magnitude; widths show that growth on a log scale. */
import type { DiagramSpec } from '../diagram';

export const powersBars: DiagramSpec = {
  id: 'powers-bars',
  title: 'Powers of two: each step is a thousand-fold increase',
  description: 'Adding ten to the exponent multiplies the value by 2^10, about one thousand.',
  width: 880,
  height: 400,
  on: ['powers-of-two-table'],
  nodes: [
    { id: 'p10', label: '2^10 · 1 thousand', x: 40, y: 40, width: 160, height: 40 },
    { id: 'p20', label: '2^20 · 1 million', x: 40, y: 100, width: 240, height: 40 },
    { id: 'p30', label: '2^30 · 1 billion', x: 40, y: 160, width: 320, height: 40 },
    { id: 'p40', label: '2^40 · 1 trillion', x: 40, y: 220, width: 400, height: 40 },
    {
      id: 'p50',
      label: '2^50 · 1 quadrillion',
      x: 40,
      y: 280,
      width: 480,
      height: 40,
      focal: true,
    },
    { id: 'p60', label: '2^60 · 1 quintillion', x: 40, y: 340, width: 560, height: 40 },
  ],
  edges: [],
};
