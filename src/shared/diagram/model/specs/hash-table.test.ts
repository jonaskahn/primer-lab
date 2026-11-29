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
import { hashTable } from './hash-table';

describe('hash-table', () => {
  it('passes every diagram rule', () => {
    expect(checkBudget(hashTable)).toEqual([]);
    expect(checkGrid(hashTable)).toEqual([]);
    expect(checkGeometry(hashTable)).toEqual([]);
    expect(checkAnchors(hashTable)).toEqual([]);
    expect(checkLabels(hashTable)).toEqual([]);
    expect(verifyDiagram(hashTable)).toEqual([]);
    expect(verifySpec(hashTable)).toEqual([]);
  });

  it('has unique node ids and labels and resolves every edge endpoint', () => {
    const ids = hashTable.nodes.map((node) => node.id);
    const labels = hashTable.nodes.map((node) => node.label);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(labels).size).toBe(labels.length);
    for (const edge of hashTable.edges) {
      expect(ids, `${edge.from} -> ${edge.to}`).toContain(edge.from);
      expect(ids, `${edge.from} -> ${edge.to}`).toContain(edge.to);
    }
  });

  it('binds to the hash table lesson', () => {
    expect(findLesson('hash_table')?.kind).toBe('ood');
    expect(hashTable.on).toContain('ood:hash_table');
  });
});
