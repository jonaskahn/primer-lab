/**
 * Topic navigation over the generated primer sections.
 */
import data from '$shared/content/data/topics.json';
import type { Section } from '$shared/content/model/nodes';

export interface TopicLink {
  id: string;
  title: string;
}

export const TOPIC_SECTIONS: Section[] = data.sections as Section[];
export const APPROACH = data.approach as Section['nodes'];
export const TOPIC_LINKS: TopicLink[] = TOPIC_SECTIONS.map((section) => ({
  id: section.id,
  title: section.title,
}));

export function findSection(id: string | null): Section | undefined {
  return TOPIC_SECTIONS.find((section) => section.id === id) ?? TOPIC_SECTIONS[0];
}

export function neighbours(id: string): { previous?: TopicLink; next?: TopicLink } {
  const index = TOPIC_LINKS.findIndex((link) => link.id === id);
  return {
    previous: index > 0 ? TOPIC_LINKS[index - 1] : undefined,
    next: index >= 0 && index < TOPIC_LINKS.length - 1 ? TOPIC_LINKS[index + 1] : undefined,
  };
}
