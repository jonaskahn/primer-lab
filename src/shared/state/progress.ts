/**
 * Plain progress rules for the learning path. Nothing here touches storage or the DOM.
 */
export type Depth = 'short' | 'medium' | 'long';

export interface PathProgress {
  version: 1;
  depth: Depth;
  startedAt: number;
  lastLessonId: string | null;
  done: Record<string, number>;
  updatedAt: number;
}

export interface LessonRef {
  id: string;
  chapterId: string;
  href: string;
  title: string;
}

export const DEPTHS: { value: Depth; label: string; advice: string }[] = [
  { value: 'short', label: 'Short', advice: 'Solve some questions and some object designs.' },
  { value: 'medium', label: 'Medium', advice: 'Solve many questions and many object designs.' },
  { value: 'long', label: 'Long', advice: 'Solve most questions and most object designs.' },
];

/** An empty progress record. */
export function emptyProgress(now: number): PathProgress {
  return {
    version: 1,
    depth: 'medium',
    startedAt: now,
    lastLessonId: null,
    done: {},
    updatedAt: now,
  };
}

/** Whether a stored value has the expected shape. */
export function isProgress(value: unknown): value is PathProgress {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const record = value as Partial<PathProgress>;
  return (
    record.version === 1 &&
    (record.depth === 'short' || record.depth === 'medium' || record.depth === 'long') &&
    typeof record.startedAt === 'number' &&
    typeof record.updatedAt === 'number' &&
    (record.lastLessonId === null || typeof record.lastLessonId === 'string') &&
    !!record.done &&
    typeof record.done === 'object' &&
    Object.values(record.done).every((time) => typeof time === 'number')
  );
}

/** Flattens the path into lesson order. */
export function flattenLessons(
  chapters: readonly { id: string; lessons: readonly LessonRef[] }[],
): LessonRef[] {
  return chapters.flatMap((chapter) =>
    chapter.lessons.map((lesson) => ({ ...lesson, chapterId: chapter.id })),
  );
}

/** Marks a lesson as done without mutating the input. */
export function completeLesson(progress: PathProgress, id: string, now: number): PathProgress {
  return {
    ...progress,
    lastLessonId: id,
    done: { ...progress.done, [id]: now },
    updatedAt: now,
  };
}

/** Sets the depth without mutating the input. */
export function setDepth(progress: PathProgress, depth: Depth, now: number): PathProgress {
  return { ...progress, depth, updatedAt: now };
}

/** Sets the last visited lesson without mutating the input. */
export function visitLesson(progress: PathProgress, id: string, now: number): PathProgress {
  return { ...progress, lastLessonId: id, updatedAt: now };
}

/** The first unfinished lesson, or the last lesson when all are done. */
export function resumeLesson(
  progress: PathProgress,
  lessons: readonly LessonRef[],
): LessonRef | null {
  if (lessons.length === 0) return null;
  const last = lessons.find((lesson) => lesson.id === progress.lastLessonId);
  if (last) {
    const index = lessons.indexOf(last);
    const next = lessons.slice(index + 1).find((lesson) => !progress.done[lesson.id]);
    if (next) return next;
  }
  return lessons.find((lesson) => !progress.done[lesson.id]) ?? lessons.at(-1) ?? null;
}

/** Lesson following the given one, across chapter boundaries. */
export function nextLesson(lessons: readonly LessonRef[], id: string): LessonRef | null {
  const index = lessons.findIndex((lesson) => lesson.id === id);
  return index >= 0 && index < lessons.length - 1 ? (lessons[index + 1] ?? null) : null;
}

/** Lesson preceding the given one, across chapter boundaries. */
export function previousLesson(lessons: readonly LessonRef[], id: string): LessonRef | null {
  const index = lessons.findIndex((lesson) => lesson.id === id);
  return index > 0 ? (lessons[index - 1] ?? null) : null;
}

/** Number of completed lessons in a chapter. */
export function chapterDone(
  progress: PathProgress,
  lessons: readonly LessonRef[],
  chapterId: string,
): number {
  return lessons.filter((lesson) => lesson.chapterId === chapterId && progress.done[lesson.id])
    .length;
}

/** Completion count across the whole path. */
export function totalDone(progress: PathProgress, lessons: readonly LessonRef[]): number {
  return lessons.filter((lesson) => progress.done[lesson.id]).length;
}
