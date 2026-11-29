import { describe, expect, it } from 'vitest';
import type { FacetId, PathLesson } from '$shared/content/model/path';
import { itemScreens } from './screens';

const facet = (id: string) => ({
  id,
  title: id,
  kind: 'facet',
  facet: id as FacetId,
  words: 10,
  nodes: [],
});

const lesson = (kind: PathLesson['kind'], ids: string[]): PathLesson => ({
  id: kind,
  title: 'Lesson',
  kind,
  href: '#/lesson',
  blocks: ids.map(facet),
});

describe('itemScreens', () => {
  it('places keypoints and explanation before the solution steps and trade-offs after', () => {
    const screens = itemScreens(
      lesson('question', [
        'keypoints',
        'explain',
        'how',
        'visualize',
        'why',
        'when',
        'example',
        'resources',
      ]),
      [
        { id: 'step-1', title: 'Step 1' },
        { id: 'step-2', title: 'Step 2' },
      ],
    );
    expect(screens.map((screen) => screen.id)).toEqual([
      'keypoints',
      'explain',
      'how',
      'visualize',
      'step-1',
      'step-2',
      'why',
      'when',
      'example',
      'resources',
    ]);
  });

  it('does the same for object classes', () => {
    const screens = itemScreens(
      lesson('ood', ['keypoints', 'explain', 'how', 'why', 'when', 'example', 'resources']),
      [],
      [{ id: 'hash-table', title: 'class HashTable', code: 'class HashTable: pass' }],
    );
    expect(screens.map((screen) => screen.id)).toEqual([
      'keypoints',
      'explain',
      'how',
      'hash-table',
      'why',
      'when',
      'example',
      'resources',
    ]);
  });

  it('keeps source-only lessons unchanged', () => {
    const screens = itemScreens(undefined, [{ id: 'step-1', title: 'Step 1' }]);
    expect(screens).toEqual([]);
    expect(itemScreens(lesson('question', []), [{ id: 'step-1', title: 'Step 1' }])).toEqual([
      { id: 'step-1', kind: 'step', title: 'Step 1' },
    ]);
  });
});
