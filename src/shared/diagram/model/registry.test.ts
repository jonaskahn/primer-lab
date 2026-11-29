import { describe, expect, it } from 'vitest';
import {
  BINDINGS,
  NO_VISUAL,
  blockVisual,
  blockVisuals,
  visualFor,
  visualProblems,
} from './registry';
import { DIAGRAMS as ORIGINAL } from '../diagram';
import { DIAGRAMS as EDITORIAL } from './diagram';
import { TOPOLOGIES } from '$shared/three/topology';
import { verifyDiagram } from './checks';

describe('visual registry', () => {
  it('binds every authored visual to a real lesson or block', () => {
    expect(visualProblems()).toEqual([]);
  });

  it('has no duplicate family/binding pairs', () => {
    const keys = BINDINGS.map((item) => `${item.kind}:${item.on}`);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it('finds a visual by its lesson key', () => {
    expect(visualFor('practice:pastebin')).toMatchObject({ kind: 'flow', id: 'pastebin' });
    expect(visualFor('learn:database/sharding')).toMatchObject({
      kind: 'topology',
      id: 'sharding',
    });
  });

  it('shows a lesson visual on its picture facet', () => {
    expect(blockVisual('approach', 'visualize')).toMatchObject({
      kind: 'editorial',
      id: 'approach-steps',
    });
    expect(blockVisual('cache', 'visualize')).toMatchObject({
      kind: 'editorial',
      id: 'cache-flow',
    });
    expect(blockVisual('database', 'sharding')).toMatchObject({ kind: 'topology', id: 'sharding' });
  });

  it('returns both visual families for a lesson picture', () => {
    expect(blockVisuals('cache', 'visualize').map((item) => item.kind)).toEqual([
      'editorial',
      'topology',
    ]);
  });

  it('keeps the reference exceptions explicit', () => {
    expect(NO_VISUAL.has('reference:company-architectures')).toBe(true);
    expect(NO_VISUAL.has('reference:latency-numbers-every-programmer-should-know')).toBe(false);
  });

  it('keeps every new lesson spec inside its canvas with disjoint nodes', () => {
    for (const spec of [...ORIGINAL, ...EDITORIAL]) {
      const overlaps = spec.nodes.some((node, index) =>
        spec.nodes
          .slice(index + 1)
          .some(
            (other) =>
              node.x < other.x + (other.width ?? 180) &&
              node.x + (node.width ?? 180) > other.x &&
              node.y < other.y + (other.height ?? 56) &&
              node.y + (node.height ?? 56) > other.y,
          ),
      );
      expect(overlaps, `${spec.id}: overlapping nodes`).toBe(false);
    }
    for (const spec of TOPOLOGIES) expect(spec.route.length, spec.id).toBeGreaterThan(0);
  });

  it('passes editorial geometry checks for new lesson diagrams', () => {
    for (const binding of BINDINGS) {
      if (binding.kind !== 'editorial') continue;
      const spec = [...ORIGINAL, ...EDITORIAL].find((item) => item.id === binding.id);
      if (!spec || !EDITORIAL.some((item) => item.id === spec.id)) continue;
      expect(verifyDiagram(spec), spec.id).toEqual([]);
    }
  });
});
