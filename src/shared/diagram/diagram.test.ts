import { describe, expect, it } from 'vitest';
import { DIAGRAMS, elbow, LIMITS } from './diagram';

describe('editorial diagrams', () => {
  it('stay inside the editorial budget', () => {
    for (const spec of DIAGRAMS) {
      expect(spec.nodes.length, `${spec.id} nodes`).toBeLessThanOrEqual(LIMITS.nodes);
      expect(spec.edges.length, `${spec.id} edges`).toBeLessThanOrEqual(LIMITS.edges);
      expect(
        spec.nodes.filter((node) => node.focal).length,
        `${spec.id} focal`,
      ).toBeLessThanOrEqual(LIMITS.focal);
    }
  });

  it('keeps nodes on a four pixel grid and within the viewBox', () => {
    for (const spec of DIAGRAMS) {
      for (const node of spec.nodes) {
        expect(node.x % 4, node.id).toBe(0);
        expect(node.y % 4, node.id).toBe(0);
        expect(node.x + node.width, node.id).toBeLessThanOrEqual(spec.width);
        expect(node.y + node.height, node.id).toBeLessThanOrEqual(spec.height);
      }
    }
  });

  it('draws orthogonal elbows only', () => {
    const path = elbow({ x: 100, y: 100 }, { x: 300, y: 220 });
    expect(path).toContain('H ');
    expect(path).toContain('V ');
    expect(path).toContain('Q ');
    expect(path).not.toMatch(/L \d+ \d+/);
  });

  it('gives every edge an existing endpoint', () => {
    for (const spec of DIAGRAMS) {
      const ids = new Set(spec.nodes.map((node) => node.id));
      for (const edge of spec.edges) {
        expect(ids.has(edge.from), `${spec.id} from ${edge.from}`).toBe(true);
        expect(ids.has(edge.to), `${spec.id} to ${edge.to}`).toBe(true);
      }
    }
  });
});
