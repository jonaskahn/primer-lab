import { beforeEach, describe, expect, it } from 'vitest';
import { resolveTheme, theme } from './theme.svelte';

describe('resolveTheme', () => {
  it('prefers a saved theme', () => {
    expect(resolveTheme('paper', true)).toBe('paper');
  });

  it('follows the system when nothing valid is saved', () => {
    expect(resolveTheme(null, true)).toBe('night');
    expect(resolveTheme('blue', false)).toBe('paper');
  });
});

describe('theme store', () => {
  beforeEach(() => localStorage.clear());

  it('applies, toggles and remembers the theme', () => {
    theme.init();
    expect(document.documentElement.dataset.theme).toBe('paper');

    theme.toggle();
    expect(theme.current).toBe('night');
    expect(document.documentElement.dataset.theme).toBe('night');

    theme.init();
    expect(theme.current).toBe('night');
  });
});
