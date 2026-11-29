import { describe, expect, it } from 'vitest';
import { findLesson } from '$shared/content/path/content';
import {
  checkAnchors,
  checkBudget,
  checkGeometry,
  checkGrid,
  checkLabels,
  verifyDiagram,
} from '../checks';
import { verifySpec } from '../../geometry';
import { lruCache } from './lru-cache';

describe('lru-cache', () => {
  it('passes every diagram rule', () => {
    expect(checkBudget(lruCache)).toEqual([]);
    expect(checkGrid(lruCache)).toEqual([]);
    expect(checkGeometry(lruCache)).toEqual([]);
    expect(checkAnchors(lruCache)).toEqual([]);
    expect(checkLabels(lruCache)).toEqual([]);
    expect(verifyDiagram(lruCache)).toEqual([]);
    expect(verifySpec(lruCache)).toEqual([]);
  });

  it('has unique node ids and labels and resolves every edge endpoint', () => {
    const ids = lruCache.nodes.map((node) => node.id);
    const labels = lruCache.nodes.map((node) => node.label);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(labels).size).toBe(labels.length);
    for (const edge of lruCache.edges) {
      expect(ids, `${edge.from} -> ${edge.to}`).toContain(edge.from);
      expect(ids, `${edge.from} -> ${edge.to}`).toContain(edge.to);
    }
  });

  it('binds to the LRU cache lesson', () => {
    expect(findLesson('lru_cache')?.kind).toBe('ood');
    expect(lruCache.on).toContain('ood:lru_cache');
  });
});
