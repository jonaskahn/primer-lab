/**
 * Route table and pure helpers for hash based routing.
 */
export const ROUTES = [
  { id: 'map', path: '/', label: 'Map', title: 'Learning map' },
  { id: 'path', path: '/path', label: 'Path', title: 'Learning path' },
  { id: 'topics', path: '/topics', label: 'Topics', title: 'System design topics' },
  { id: 'learn', path: '/learn', label: 'Learn', title: 'Lesson' },
  { id: 'lesson', path: '/lesson', label: 'Lesson', title: 'Load balancer lesson' },
  { id: 'lab', path: '/lab', label: 'Lab', title: 'Pastebin exercise' },
  { id: 'questions', path: '/questions', label: 'Questions', title: 'Interview questions' },
  { id: 'practice', path: '/practice', label: 'Practice', title: 'Interview question' },
  { id: 'ood', path: '/ood', label: 'Object design', title: 'Object-oriented design' },
  { id: 'object', path: '/object', label: 'Object design', title: 'Object design' },
  { id: 'review', path: '/review', label: 'Review', title: 'Review' },
  { id: 'glossary', path: '/glossary', label: 'Glossary', title: 'Glossary' },
  { id: 'appendix', path: '/appendix', label: 'Appendix', title: 'Appendix' },
  { id: 'reference', path: '/reference', label: 'Reference', title: 'Reference' },
] as const;

export type PageId = (typeof ROUTES)[number]['id'];
export type RouteId = PageId | 'not-found';

/** Turns `location.hash` into a route id. Unknown paths resolve to `not-found`. */
export function parseHash(hash: string): RouteId {
  const [raw = ''] = hash.replace(/^#/, '').split('?');
  const path = `/${raw.replace(/^\/+|\/+$/g, '')}`;
  const route = ROUTES.find((candidate) => candidate.path === path);
  if (route) return route.id;
  const [head] = path.slice(1).split('/');
  return ROUTES.find((candidate) => candidate.path === `/${head}`)?.id ?? 'not-found';
}

/** The link target for a page, for use in `href`. */
export function hrefFor(id: PageId): string {
  const route = ROUTES.find((candidate) => candidate.id === id);
  return `#${route?.path ?? '/'}`;
}

/** Reads one query value from the hash, for deep links such as `#/topics?section=cache`. */
export function queryParam(name: string): string | null {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash.replace(/^#/, '');
  const query = hash.split('?')[1];
  if (!query) return null;
  return new URLSearchParams(query).get(name);
}

/** Builds a hash link with one query value. */
export function hrefForParam(id: PageId, name: string, value: string): string {
  return `${hrefFor(id)}?${name}=${encodeURIComponent(value)}`;
}

/** The document title for a route. */
export function titleFor(id: RouteId): string {
  const title = ROUTES.find((route) => route.id === id)?.title ?? 'Page not found';
  return `${title} | Primer Lab`;
}

/** The remaining path after the route, for nested lesson pages. */
export function subPath(hash: string): string[] {
  const [raw = ''] = hash.replace(/^#/, '').split('?');
  return raw
    .replace(/^\/+|\/+$/g, '')
    .split('/')
    .slice(1);
}
