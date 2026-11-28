import { describe, expect, it } from 'vitest';
import {
  chapterDone,
  completeLesson,
  emptyProgress,
  flattenLessons,
  isProgress,
  nextLesson,
  previousLesson,
  resumeLesson,
  setDepth,
  totalDone,
  visitLesson,
  type LessonRef,
} from './progress';

const lessons: LessonRef[] = [
  { id: 'a', chapterId: 'one', href: '#/a', title: 'A' },
  { id: 'b', chapterId: 'one', href: '#/b', title: 'B' },
  { id: 'c', chapterId: 'two', href: '#/c', title: 'C' },
];

describe('progress', () => {
  it('starts empty and validates stored data', () => {
    const empty = emptyProgress(100);
    expect(empty).toEqual({
      version: 1,
      depth: 'medium',
      startedAt: 100,
      lastLessonId: null,
      done: {},
      updatedAt: 100,
    });
    expect(isProgress(empty)).toBe(true);
    expect(isProgress({ version: 2 })).toBe(false);
    expect(isProgress({ ...empty, done: { a: 'yes' } })).toBe(false);
  });

  it('flattens chapters in order', () => {
    const flat = flattenLessons([
      { id: 'one', lessons: lessons.slice(0, 2) },
      { id: 'two', lessons: lessons.slice(2) },
    ]);
    expect(flat.map((lesson) => lesson.id)).toEqual(['a', 'b', 'c']);
    expect(flat[2]?.chapterId).toBe('two');
  });

  it('marks lessons done without mutating', () => {
    const before = emptyProgress(1);
    const after = completeLesson(before, 'a', 5);
    expect(before.done).toEqual({});
    expect(after.done).toEqual({ a: 5 });
    expect(after.lastLessonId).toBe('a');
    expect(after.updatedAt).toBe(5);
  });

  it('updates depth and last visit', () => {
    const before = emptyProgress(1);
    expect(setDepth(before, 'long', 2).depth).toBe('long');
    expect(visitLesson(before, 'b', 3).lastLessonId).toBe('b');
    expect(before.lastLessonId).toBeNull();
  });

  it('resumes at the first unfinished lesson after the last visit', () => {
    let progress = completeLesson(emptyProgress(0), 'a', 1);
    expect(resumeLesson(progress, lessons)?.id).toBe('b');
    progress = completeLesson(progress, 'b', 2);
    expect(resumeLesson(progress, lessons)?.id).toBe('c');
    progress = completeLesson(progress, 'c', 3);
    expect(resumeLesson(progress, lessons)?.id).toBe('c');
  });

  it('moves across chapter boundaries', () => {
    expect(nextLesson(lessons, 'b')?.id).toBe('c');
    expect(nextLesson(lessons, 'c')).toBeNull();
    expect(previousLesson(lessons, 'c')?.id).toBe('b');
    expect(previousLesson(lessons, 'a')).toBeNull();
  });

  it('counts completion per chapter and overall', () => {
    const progress = completeLesson(emptyProgress(0), 'a', 1);
    expect(chapterDone(progress, lessons, 'one')).toBe(1);
    expect(chapterDone(progress, lessons, 'two')).toBe(0);
    expect(totalDone(progress, lessons)).toBe(1);
  });
});
