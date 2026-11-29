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
import { deckStructure } from './deck-structure';

describe('deck-structure', () => {
  it('passes every diagram rule', () => {
    expect(checkBudget(deckStructure)).toEqual([]);
    expect(checkGrid(deckStructure)).toEqual([]);
    expect(checkGeometry(deckStructure)).toEqual([]);
    expect(checkAnchors(deckStructure)).toEqual([]);
    expect(checkLabels(deckStructure)).toEqual([]);
    expect(verifyDiagram(deckStructure)).toEqual([]);
    expect(verifySpec(deckStructure)).toEqual([]);
  });

  it('has unique node ids and labels and resolves every edge endpoint', () => {
    const ids = deckStructure.nodes.map((node) => node.id);
    const labels = deckStructure.nodes.map((node) => node.label);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(labels).size).toBe(labels.length);
    for (const edge of deckStructure.edges) {
      expect(ids, `${edge.from} -> ${edge.to}`).toContain(edge.from);
      expect(ids, `${edge.from} -> ${edge.to}`).toContain(edge.to);
    }
  });

  it('binds to the deck of cards lesson', () => {
    expect(findLesson('deck_of_cards')?.kind).toBe('ood');
    expect(deckStructure.on).toContain('ood:deck_of_cards');
  });
});
