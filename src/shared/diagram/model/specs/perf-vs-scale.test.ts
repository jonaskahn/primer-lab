import { describe, expect, it } from 'vitest';
import { findLesson } from '$shared/content/path/content';
import { verifyDiagram } from '../checks';
import { verifySpec } from '../../geometry';
import { perfVsScale } from './perf-vs-scale';

describe('perf-vs-scale', () => {
  it('passes the rules and binds to the performance lesson', () => {
    expect(verifyDiagram(perfVsScale)).toEqual([]);
    expect(verifySpec(perfVsScale)).toEqual([]);
    expect(findLesson('performance-vs-scalability')).toBeDefined();
    expect(perfVsScale.nodes.find((node) => node.id === 'servers')?.focal).toBe(true);
  });
});
