/**
 * Appendix sections generated from the primer README.
 */
import data from '$shared/content/data/appendix.json';
import type { Section } from '$shared/content/model/nodes';

export const SECTIONS: Section[] = data as Section[];

export function findSection(id: string | null): Section | undefined {
  return SECTIONS.find((section) => section.id === id) ?? SECTIONS[0];
}
