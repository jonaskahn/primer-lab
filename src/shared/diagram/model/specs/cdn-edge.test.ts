import { describe, expect, it } from 'vitest';
import { findLesson } from '$shared/content/path/content';
import { verifyDiagram } from '../checks';
import { verifySpec } from '../../geometry';
import { cdnEdge } from './cdn-edge';

describe('cdn-edge', () => {
  it('passes the diagram rules and basic geometry checks', () => {
    expect(verifyDiagram(cdnEdge)).toEqual([]);
    expect(verifySpec(cdnEdge)).toEqual([]);
  });

  it('has unique node ids and labels and resolves every edge endpoint', () => {
    const ids = cdnEdge.nodes.map((node) => node.id);
    const labels = cdnEdge.nodes.map((node) => node.label);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(labels).size).toBe(labels.length);
    for (const edge of cdnEdge.edges) {
      expect(ids, `${edge.from} -> ${edge.to}`).toContain(edge.from);
      expect(ids, `${edge.from} -> ${edge.to}`).toContain(edge.to);
    }
  });

  it.each(cdnEdge.on ?? [])('binds to the real lesson or block %s', (key) => {
    const [lessonId, blockId] = key.split('/');
    const lesson = findLesson(lessonId ?? null);
    expect(lesson, key).toBeDefined();
    if (blockId) {
      expect(
        lesson?.blocks?.map((block) => block.id),
        key,
      ).toContain(blockId);
    }
  });
});
