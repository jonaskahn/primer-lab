import { describe, expect, it } from 'vitest';
import { hrefFor, hrefForParam, parseHash, queryParam, ROUTES, titleFor } from './route';
import { router } from './router.svelte';

describe('parseHash', () => {
  it.each(['', '#', '#/'])('treats %j as the map', (hash) => {
    expect(parseHash(hash)).toBe('map');
  });

  it('ignores trailing slashes and queries', () => {
    expect(parseHash('#/lab/')).toBe('lab');
    expect(parseHash('#/review?card=2')).toBe('review');
  });

  it('resolves nested lesson paths to their parent route', () => {
    expect(parseHash('#/learn/cache/write-through')).toBe('learn');
    expect(parseHash('#/practice/twitter/step-2')).toBe('practice');
  });

  it('reports unknown paths', () => {
    expect(parseHash('#/nowhere')).toBe('not-found');
    expect(parseHash('#/lab/extra')).toBe('lab');
  });

  it('round trips every route', () => {
    for (const route of ROUTES) expect(parseHash(hrefFor(route.id))).toBe(route.id);
  });
});

describe('query links', () => {
  it('builds and reads deep links', () => {
    const href = hrefForParam('topics', 'section', 'cache patterns');
    expect(href).toBe('#/topics?section=cache%20patterns');
    window.location.hash = href;
    expect(queryParam('section')).toBe('cache patterns');
    expect(parseHash(href)).toBe('topics');
  });
});

describe('titleFor', () => {
  it('names the page and the product', () => {
    expect(titleFor('lab')).toBe('Pastebin exercise | Primer Lab');
    expect(titleFor('not-found')).toBe('Page not found | Primer Lab');
  });
});

describe('router', () => {
  it('follows hash changes until stopped', () => {
    window.location.hash = '#/lab';
    const stop = router.start();
    expect(router.current).toBe('lab');

    window.location.hash = '#/review';
    window.dispatchEvent(new HashChangeEvent('hashchange'));
    expect(router.current).toBe('review');

    const version = router.version;
    window.location.hash = '#/review?card=2';
    window.dispatchEvent(new HashChangeEvent('hashchange'));
    expect(router.version).toBe(version + 1);
    expect(router.query.get('card')).toBe('2');

    stop();
    window.location.hash = '#/';
    window.dispatchEvent(new HashChangeEvent('hashchange'));
    expect(router.current).toBe('review');
  });
});
