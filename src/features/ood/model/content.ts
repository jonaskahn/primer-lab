/**
 * Object-oriented design solutions generated from the primer's Python sources.
 */
import data from '$shared/content/data/ood.json';

export interface OodSolution {
  id: string;
  title: string;
  source: string;
  code: string;
}

export const SOLUTIONS: OodSolution[] = data as OodSolution[];

export function findSolution(id: string | null): OodSolution | undefined {
  return SOLUTIONS.find((solution) => solution.id === id) ?? SOLUTIONS[0];
}
