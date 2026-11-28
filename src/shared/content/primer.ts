/**
 * Links into The System Design Primer, the source of the course content (CC BY 4.0).
 */
export const PRIMER_URL = 'https://github.com/donnemartin/system-design-primer';
export const LICENSE_URL = 'https://creativecommons.org/licenses/by/4.0/';

/** A section of the primer README, addressed by its heading anchor. */
export function primerSection(anchor: string): string {
  return `${PRIMER_URL}#${anchor}`;
}

/** A worked solution in the primer repository, addressed by its folder name. */
export function primerSolution(folder: string): string {
  return `${PRIMER_URL}/blob/master/solutions/system_design/${folder}/README.md`;
}
