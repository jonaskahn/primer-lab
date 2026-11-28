/**
 * Routing algorithms. Add one by adding an entry here and a label in `content.ts`.
 */
export type AlgorithmId = 'round-robin' | 'least-loaded' | 'random';

export interface RoutingContext {
  /** Indexes of the servers that are up. Never empty. */
  candidates: readonly number[];
  /** Requests running, waiting or already on their way to a server. */
  loadOf: (server: number) => number;
  /** Advances on every round robin choice. */
  turn: () => number;
  random: () => number;
}

export type Strategy = (context: RoutingContext) => number;

const at = (candidates: readonly number[], index: number): number => candidates[index] ?? 0;

export const STRATEGIES: Record<AlgorithmId, Strategy> = {
  'round-robin': ({ candidates, turn }) => at(candidates, turn() % candidates.length),
  'least-loaded': ({ candidates, loadOf }) =>
    candidates.reduce((best, server) => (loadOf(server) < loadOf(best) ? server : best)),
  random: ({ candidates, random }) => at(candidates, Math.floor(random() * candidates.length)),
};
