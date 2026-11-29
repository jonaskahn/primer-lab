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
import { callRouting } from './call-routing';

describe('call-routing', () => {
  it('passes every diagram rule', () => {
    expect(checkBudget(callRouting)).toEqual([]);
    expect(checkGrid(callRouting)).toEqual([]);
    expect(checkGeometry(callRouting)).toEqual([]);
    expect(checkAnchors(callRouting)).toEqual([]);
    expect(checkLabels(callRouting)).toEqual([]);
    expect(verifyDiagram(callRouting)).toEqual([]);
    expect(verifySpec(callRouting)).toEqual([]);
  });

  it('has unique node ids and labels and resolves every edge endpoint', () => {
    const ids = callRouting.nodes.map((node) => node.id);
    const labels = callRouting.nodes.map((node) => node.label);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(labels).size).toBe(labels.length);
    for (const edge of callRouting.edges) {
      expect(ids, `${edge.from} -> ${edge.to}`).toContain(edge.from);
      expect(ids, `${edge.from} -> ${edge.to}`).toContain(edge.to);
    }
  });

  it('binds to the call center lesson', () => {
    expect(findLesson('call_center')?.kind).toBe('ood');
    expect(callRouting.on).toContain('ood:call_center');
  });
});
