/**
 * Worked system design solutions generated from the primer.
 */
import data from '$shared/content/data/questions.json';
import type { Section } from '$shared/content/model/nodes';

export interface Question {
  name: string;
  title: string;
  source: string;
  sections: Section[];
}

export const QUESTIONS: Question[] = data as Question[];

export function findQuestion(name: string | null): Question | undefined {
  return QUESTIONS.find((question) => question.name === name) ?? QUESTIONS[0];
}

export function questionHref(name: string): string {
  return `#/questions?name=${encodeURIComponent(name)}`;
}
