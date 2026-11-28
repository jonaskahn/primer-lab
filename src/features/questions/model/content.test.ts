import { describe, expect, it } from 'vitest';
import { findQuestion, QUESTIONS, questionHref } from './content';

describe('question content', () => {
  it('has eight solutions with deep links', () => {
    expect(QUESTIONS).toHaveLength(8);
    expect(questionHref('twitter')).toBe('#/questions?name=twitter');
    expect(findQuestion('twitter')?.title).toContain('Twitter');
    expect(findQuestion('missing')?.name).toBe('pastebin');
  });

  it('keeps the source diagrams in the app', () => {
    const question = findQuestion('twitter');
    const json = JSON.stringify(question?.sections);
    expect(json).toContain('primer/twitter.png');
    expect(json).not.toContain('i.imgur.com');
  });
});
