import { describe, expect, it } from 'vitest';
import { findSection, neighbours, TOPIC_LINKS, TOPIC_SECTIONS } from './content';

describe('topic content', () => {
  it('covers all sixteen primer sections and finds them by id', () => {
    expect(TOPIC_SECTIONS).toHaveLength(16);
    expect(findSection('cache')?.title).toBe('Cache');
    expect(findSection('missing')?.id).toBe(TOPIC_SECTIONS[0]?.id);
  });

  it('walks through topics in order', () => {
    expect(neighbours(TOPIC_LINKS[0]?.id ?? '').previous).toBeUndefined();
    const middle = neighbours('cache');
    expect(middle.previous?.id).toBe('database');
    expect(middle.next?.id).toBe('asynchronism');
  });
});
