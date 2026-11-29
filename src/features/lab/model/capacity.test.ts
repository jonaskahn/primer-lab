import { describe, expect, it } from 'vitest';
import { BOARD, boardNodes, boardWires } from './board';
import { evaluate, START_PARTS, suggestPart, verdict, type Parts } from './capacity';

const ALL: Parts = { cdn: true, lb: true, cache: true, replicas: true };

describe('evaluate', () => {
  it('overloads the starting design at 100 times the traffic', () => {
    expect(evaluate(100, { ...START_PARTS })).toEqual({
      reads: 4000,
      writes: 400,
      webServers: 3,
      webLoad: 147,
      databaseLoad: 733,
    });
  });

  it('keeps every part within its limit once all parts are added', () => {
    expect(evaluate(100, ALL)).toMatchObject({ webLoad: 80, databaseLoad: 89 });
  });

  it('copes with average traffic using one web server', () => {
    const result = evaluate(1, { ...START_PARTS, lb: false });
    expect(result.webServers).toBe(1);
    expect(verdict(result)).toBe('Every part is within its limit.');
  });
});

describe('suggestPart', () => {
  it.each([1, 10, 100])('reaches a working design at %i times the traffic', (multiplier) => {
    const parts: Parts = { cdn: false, lb: false, cache: false, replicas: false };
    let next = suggestPart(evaluate(multiplier, parts), parts);
    while (next) {
      parts[next] = true;
      next = suggestPart(evaluate(multiplier, parts), parts);
    }
    expect(verdict(evaluate(multiplier, parts))).toBe('Every part is within its limit.');
  });

  it('turns to the web layer when the database is fine', () => {
    const parts: Parts = { ...ALL, lb: false };
    expect(suggestPart(evaluate(100, parts), parts)).toBe('lb');
  });
});

describe('verdict', () => {
  it('names every overloaded part', () => {
    expect(verdict(evaluate(100, { ...START_PARTS }))).toBe(
      'Over the limit: web servers and SQL primary.',
    );
  });
});

describe('board', () => {
  it('shows missing and overloaded parts', () => {
    const nodes = boardNodes(evaluate(100, { ...START_PARTS }), { ...START_PARTS });
    const state = Object.fromEntries(nodes.map((node) => [node.id, node.state]));
    expect(state).toMatchObject({ cache: 'off', lb: 'on', db: 'over', web: 'over' });
  });

  it('only activates wires for added parts', () => {
    const start = evaluate(100, { ...START_PARTS });
    expect(
      boardWires({ ...START_PARTS }, boardNodes(start, { ...START_PARTS })).filter(
        (wire) => wire.active,
      ),
    ).toHaveLength(3);
    expect(boardWires(ALL, boardNodes(start, ALL)).every((wire) => wire.active)).toBe(true);
  });

  it('keeps every node inside the board and pairwise disjoint', () => {
    const nodes = boardNodes(evaluate(100, { ...START_PARTS }), { ...START_PARTS });
    for (const node of nodes) {
      expect(node.x).toBeGreaterThanOrEqual(0);
      expect(node.y).toBeGreaterThanOrEqual(0);
      expect(node.x + node.width).toBeLessThanOrEqual(BOARD.width);
      expect(node.y + node.height).toBeLessThanOrEqual(BOARD.height);
      for (const other of nodes) {
        if (node.id >= other.id) continue;
        const overlaps =
          node.x < other.x + other.width &&
          node.x + node.width > other.x &&
          node.y < other.y + other.height &&
          node.y + node.height > other.y;
        expect(overlaps, `${node.id} and ${other.id}`).toBe(false);
      }
    }
  });
});
