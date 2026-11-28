/**
 * Reads the generated path and finds lessons and blocks by id.
 */
import data from '$shared/content/data/path.json';
import type { LearningPath, PathChapter, PathLesson, VideoNote } from '$shared/content/model/path';
import type { LessonRef } from '$shared/state/progress';

export const PATH = data as unknown as LearningPath;

export const CHAPTERS: PathChapter[] = PATH.chapters;

export const LESSONS: LessonRef[] = PATH.chapters.flatMap((chapter) =>
  chapter.lessons.map((lesson) => ({
    id: lesson.id,
    chapterId: chapter.id,
    href: lesson.href,
    title: lesson.title,
  })),
);

export function findLesson(id: string | null): PathLesson | undefined {
  return PATH.chapters.flatMap((chapter) => chapter.lessons).find((lesson) => lesson.id === id);
}

export function chapterOf(id: string): PathChapter | undefined {
  return PATH.chapters.find((chapter) => chapter.lessons.some((lesson) => lesson.id === id));
}

export function lessonIndex(id: string): number {
  return LESSONS.findIndex((lesson) => lesson.id === id);
}

export function lessonRef(id: string): LessonRef | undefined {
  return LESSONS.find((lesson) => lesson.id === id);
}

/**
 * Ported video note for a block, matched by a title or topic mentioned in its text.
 * The generated content keeps citations as plain text, so notes are matched by words.
 */
export function blockVideo(
  nodes: readonly { type: string; [key: string]: unknown }[],
): VideoNote | undefined {
  const text = nodes
    .map((node) => {
      if (node.type === 'paragraph' || node.type === 'quote') {
        return (node.content as { text?: string }[]).map((part) => part.text ?? '').join(' ');
      }
      if (node.type === 'list') {
        return (node.items as { text?: string }[][][])
          .flat(2)
          .map((part) => part.text ?? '')
          .join(' ');
      }
      return '';
    })
    .join(' ')
    .toLowerCase();
  if (/video lecture|scalability lecture/.test(text)) return PATH.videoNotes['-W9F__D3oY4'];
  if (/cap theorem/.test(text)) return PATH.videoNotes['k-Yaq8AHlFA'];
  if (/nosql|key-value store/.test(text)) return PATH.videoNotes.qI_g07C_Q5I;
  if (/numbers game|back-of-the-envelope|back of the envelope/.test(text)) {
    return PATH.videoNotes['1KRYH75wgy4'];
  }
  return undefined;
}

/** Topology id taught by a lesson block, if one exists. */
export function blockTopology(lessonId: string, blockId: string): string | null {
  const map: Record<string, string> = {
    'availability-vs-consistency/cap-theorem': 'cap',
    'cache/when-to-update-the-cache': 'cache-aside',
    'database/master-slave-replication': 'replication',
    'domain-name-system': 'dns',
    'database/sharding': 'sharding',
    'asynchronism/back-pressure': 'backpressure',
  };
  return map[`${lessonId}/${blockId}`] ?? map[lessonId] ?? null;
}

/** Editorial diagram shown with a lesson block, if one exists. */
export function blockDiagram(lessonId: string, blockId: string): string | null {
  const map: Record<string, string> = {
    'system-design-topics-start-here': 'request',
    'load-balancer': 'request',
    'availability-vs-consistency/cap-theorem': 'cap-choice',
    'cache/when-to-update-the-cache': 'cache-flow',
    'asynchronism/message-queues': 'queue',
    'database/master-slave-replication': 'replication',
  };
  return map[`${lessonId}/${blockId}`] ?? map[lessonId] ?? null;
}
