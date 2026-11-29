import { describe, expect, it } from 'vitest';
import { findLesson } from '$shared/content/path/content';
import { verifyDiagram } from '../checks';
import { verifySpec } from '../../geometry';
import { approachSteps } from './approach-steps';

describe('approach-steps', () => {
  it('passes the diagram rules and has real bindings', () => {
    expect(verifyDiagram(approachSteps)).toEqual([]);
    expect(verifySpec(approachSteps)).toEqual([]);
    expect(approachSteps.nodes.map((node) => node.label)).toEqual([
      'Question',
      'Use cases',
      'Constraints',
      'High-level design',
      'Core components',
      'Bottlenecks',
      'Back of envelope',
    ]);
    for (const key of approachSteps.on ?? []) expect(findLesson(key), key).toBeDefined();
  });
});
