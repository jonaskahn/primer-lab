import { describe, expect, it } from 'vitest';
import { findLesson } from '$shared/content/path/content';
import { verifyDiagram } from '../checks';
import { verifySpec } from '../../geometry';
import { latencyThroughput } from './latency-throughput';

describe('latency-throughput', () => {
  it('passes the rules and shows the units of both measures', () => {
    expect(verifyDiagram(latencyThroughput)).toEqual([]);
    expect(verifySpec(latencyThroughput)).toEqual([]);
    expect(findLesson('latency-vs-throughput')).toBeDefined();
    expect(latencyThroughput.nodes.map((node) => node.label)).toEqual([
      'One request · 100 ms',
      'Completed work · 1,000/s',
      'Acceptable wait',
      'Maximal throughput',
    ]);
  });
});
