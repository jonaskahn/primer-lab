/**
 * Route table and pure helpers for hash based routing.
 */
export const ROUTES = [
  { id: 'map', path: '/', label: 'Map', title: 'Learning map' },
  { id: 'topics', path: '/topics', label: 'Topics', title: 'System design topics' },
  { id: 'lesson', path: '/lesson', label: 'Lesson', title: 'Load balancer lesson' },
  { id: 'lab', path: '/lab', label: 'Lab', title: 'Pastebin exercise' },
  { id: 'questions', path: '/questions', label: 'Questions', title: 'Interview questions' },
  { id: 'ood', path: '/ood', label: 'Object design', title: 'Object-oriented design' },
  { id: 'review', path: '/review', label: 'Review', title: 'Review' },
  { id: 'appendix', path: '/appendix', label: 'Appendix', title: 'Appendix' },
] as const;

export type PageId = (typeof ROUTES)[number]['id'];
export type RouteId = PageId | 'not-found';

/** Turns `location.hash` into a route id. Unknown paths resolve to `not-found`. */
export function parseHash(hash: string): RouteId {
  const [path = ''] = hash.replace(/^#/, '').split('?');
  const normalised = `/${path.replace(/^\/+|\/+$/g, '')}`;
  return ROUTES.find((route) => route.path === normalised)?.id ?? 'not-found';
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
