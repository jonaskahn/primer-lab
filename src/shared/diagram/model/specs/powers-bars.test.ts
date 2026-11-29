import { describe, expect, it } from 'vitest';
import { verifyDiagram } from '../checks';
import { verifySpec } from '../../geometry';
import { powersBars } from './powers-bars';

describe('powers-bars', () => {
  it('passes the rules and preserves the powers of two table', () => {
    expect(verifyDiagram(powersBars)).toEqual([]);
    expect(verifySpec(powersBars)).toEqual([]);
    expect(powersBars.nodes.map((node) => node.label)).toEqual([
      '2^10 · 1 thousand',
      '2^20 · 1 million',
      '2^30 · 1 billion',
      '2^40 · 1 trillion',
      '2^50 · 1 quadrillion',
      '2^60 · 1 quintillion',
    ]);
  });
});
