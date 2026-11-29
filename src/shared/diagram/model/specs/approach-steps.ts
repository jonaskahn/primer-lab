/** The interview method: scope the question, sketch the system, then estimate and improve it. */
import type { DiagramSpec } from '../diagram';

export const approachSteps: DiagramSpec = {
  id: 'approach-steps',
  title: 'How to approach a design question',
  description:
    'Clarify use cases and constraints, sketch the design, design core parts, then scale it.',
  width: 880,
  height: 360,
  on: ['approach'],
  nodes: [
    { id: 'question', label: 'Question', x: 40, y: 148, width: 120, height: 64 },
    { id: 'use', label: 'Use cases', x: 216, y: 40, width: 160, height: 64 },
    { id: 'limits', label: 'Constraints', x: 216, y: 256, width: 160, height: 64 },
    { id: 'high', label: 'High-level design', x: 432, y: 40, width: 180, height: 64, focal: true },
    { id: 'core', label: 'Core components', x: 432, y: 148, width: 180, height: 64 },
    { id: 'scale', label: 'Bottlenecks', x: 432, y: 256, width: 180, height: 64 },
    { id: 'estimate', label: 'Back of envelope', x: 680, y: 148, width: 160, height: 64 },
  ],
  edges: [
    { from: 'question', to: 'use' },
    { from: 'question', to: 'limits' },
    { from: 'use', to: 'high' },
    { from: 'limits', to: 'core' },
    { from: 'high', to: 'core' },
    { from: 'core', to: 'scale' },
    { from: 'scale', to: 'estimate' },
  ],
};
