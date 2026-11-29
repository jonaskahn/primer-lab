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
import { parkingLot } from './parking-lot';

describe('parking-lot', () => {
  it('passes every diagram rule', () => {
    expect(checkBudget(parkingLot)).toEqual([]);
    expect(checkGrid(parkingLot)).toEqual([]);
    expect(checkGeometry(parkingLot)).toEqual([]);
    expect(checkAnchors(parkingLot)).toEqual([]);
    expect(checkLabels(parkingLot)).toEqual([]);
    expect(verifyDiagram(parkingLot)).toEqual([]);
    expect(verifySpec(parkingLot)).toEqual([]);
  });

  it('has unique node ids and labels and resolves every edge endpoint', () => {
    const ids = parkingLot.nodes.map((node) => node.id);
    const labels = parkingLot.nodes.map((node) => node.label);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(labels).size).toBe(labels.length);
    for (const edge of parkingLot.edges) {
      expect(ids, `${edge.from} -> ${edge.to}`).toContain(edge.from);
      expect(ids, `${edge.from} -> ${edge.to}`).toContain(edge.to);
    }
  });

  it('binds to the parking lot lesson', () => {
    expect(findLesson('parking_lot')?.kind).toBe('ood');
    expect(parkingLot.on).toContain('ood:parking_lot');
  });
});
