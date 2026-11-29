/** Calls move from operators to supervisors and directors when they need escalation. */
import type { DiagramSpec } from '../diagram';

export const callRouting: DiagramSpec = {
  id: 'call-routing',
  title: 'Dispatch and escalate calls',
  description:
    'An operator takes the call first, then escalates it to a supervisor or director when needed.',
  width: 880,
  height: 300,
  on: ['ood:call_center'],
  nodes: [
    { id: 'call', label: 'Call', x: 40, y: 128, width: 160, height: 64 },
    {
      id: 'operator',
      label: 'Operator',
      x: 288,
      y: 128,
      width: 200,
      height: 64,
      focal: true,
    },
    { id: 'supervisor', label: 'Supervisor', x: 640, y: 128, width: 200, height: 64 },
  ],
  edges: [
    { from: 'call', to: 'operator', label: 'Dispatch', labelDx: -24, labelDy: -52 },
    { from: 'operator', to: 'supervisor', label: 'Escalate', labelDx: -72, labelDy: -28 },
  ],
};
