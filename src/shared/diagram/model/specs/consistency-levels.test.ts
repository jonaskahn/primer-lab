import { describe, expect, it } from 'vitest';
import { findLesson } from '$shared/content/path/content';
import { verifyDiagram } from '../checks';
import { verifySpec } from '../../geometry';
import { consistencyLevels } from './consistency-levels';

describe('consistency-levels', () => {
  it('passes the rules and binds to the eventual consistency block', () => {
    expect(verifyDiagram(consistencyLevels)).toEqual([]);
    expect(verifySpec(consistencyLevels)).toEqual([]);
    expect(findLesson('consistency-patterns')?.blocks?.map((block) => block.id)).toContain(
      'eventual-consistency',
    );
    expect(consistencyLevels.nodes.find((node) => node.id === 'stale')?.focal).toBe(true);
  });
});
