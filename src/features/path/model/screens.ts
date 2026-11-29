import type { PathLesson } from '$shared/content/model/path';

export interface ItemScreen {
  id: string;
  title: string;
  kind: 'facet' | 'step' | 'class';
  facet?: 'keypoints' | 'explain' | 'how' | 'visualize' | 'why' | 'when' | 'example' | 'resources';
  nodes?: PathLesson['blocks'];
  code?: string;
}

interface Step {
  id: string;
  title: string;
}

interface ClassPart {
  id: string;
  title: string;
  code: string;
}

/** Intro facets come before the worked material; the remaining facets come after it. */
export function itemScreens(
  lesson: PathLesson | undefined,
  steps: Step[] = [],
  classes: ClassPart[] = [],
): ItemScreen[] {
  if (!lesson) return [];
  const facets = lesson.blocks ?? [];
  const screen = (
    id: string,
    kind: ItemScreen['kind'],
    title: string,
    extra: Partial<ItemScreen> = {},
  ): ItemScreen => ({ id, kind, title, ...extra });
  const intro = facets
    .filter((block) => ['keypoints', 'explain', 'how', 'visualize'].includes(block.id))
    .map((block) => screen(block.id, 'facet', block.title, { facet: block.facet, nodes: [block] }));
  const outro = facets
    .filter((block) => !['keypoints', 'explain', 'how', 'visualize'].includes(block.id))
    .map((block) => screen(block.id, 'facet', block.title, { facet: block.facet, nodes: [block] }));
  const middle: ItemScreen[] =
    lesson.kind === 'question'
      ? steps.map((step) => screen(step.id, 'step', step.title))
      : classes.map((part) => screen(part.id, 'class', part.title, { code: part.code }));
  return [...intro, ...middle, ...outro];
}
