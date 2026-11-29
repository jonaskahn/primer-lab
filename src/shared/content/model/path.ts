/**
 * Types for the generated learning path and its small lesson blocks.
 */
import type { Node } from './nodes';

export type LessonKind = 'topic' | 'question' | 'ood' | 'reference' | 'lesson' | 'map';

export type FacetId =
  'keypoints' | 'explain' | 'how' | 'visualize' | 'why' | 'when' | 'example' | 'resources';

export interface FacetDefinition {
  id: FacetId;
  heading: string;
  title: string;
  required: boolean;
  budget: number;
}

export interface PathBlock {
  id: string;
  title: string;
  kind: string;
  facet?: FacetId;
  words: number;
  nodes: Node[];
}

export interface PathLesson {
  id: string;
  title: string;
  kind: LessonKind;
  href: string;
  blocks?: PathBlock[];
  steps?: string[];
}

export interface PathChapter {
  id: string;
  title: string;
  lead: string;
  lessons: PathLesson[];
}

export interface VideoNote {
  id: string;
  note: string;
  title: string;
}

export interface LearningPath {
  version: number;
  source: string;
  chapters: PathChapter[];
  studyGuide: { id: string; title: string; nodes: Node[] } | null;
  videoNotes: Record<string, VideoNote>;
  facets: FacetDefinition[];
}
