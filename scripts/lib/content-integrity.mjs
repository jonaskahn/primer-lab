/**
 * Shared rules for link and figure integrity in the generated content.
 */
export const LOCAL_PREFIX = '#/';

/** Every link in a generated node tree, including table cells. */
export function allLinks(nodes) {
  const links = [];
  const walk = (value) => {
    if (Array.isArray(value)) value.forEach(walk);
    else if (value && typeof value === 'object') {
      if (value.type === 'link') links.push(value);
      Object.values(value).forEach(walk);
    }
  };
  walk(nodes);
  return links;
}

/** Every image in a generated node tree. */
export function allImages(nodes) {
  const images = [];
  const walk = (value) => {
    if (Array.isArray(value)) value.forEach(walk);
    else if (value && typeof value === 'object') {
      if (value.type === 'image') images.push(value);
      Object.values(value).forEach(walk);
    }
  };
  walk(nodes);
  return images;
}

/** Parses an internal link into its page path and query. */
export function parseLocalHref(href) {
  if (!href.startsWith(LOCAL_PREFIX)) return null;
  const [path = '/', query = ''] = href.slice(1).split('?');
  const segments = path.split('/').filter(Boolean);
  const route = `/${segments[0] ?? ''}`;
  return {
    path: route,
    paths: segments.slice(1),
    params: new URLSearchParams(query),
  };
}

/** The valid targets for internal links: page routes, sections, blocks and questions. */
export function validTargets({ routes, sections, questions, sources }) {
  return {
    routes: new Set(routes),
    sections: new Set(sections),
    questions: new Set(questions),
    sources: new Set(sources),
  };
}

/** Reports links that would land on the wrong page. */
export function brokenLinks(nodes, targets) {
  return allLinks(nodes).filter((link) => {
    if (!link.href.startsWith(LOCAL_PREFIX)) return false;
    const parsed = parseLocalHref(link.href);
    if (!parsed) return false;
    if (targets.routes.has(parsed.path)) {
      if (parsed.path === '/learn' && !targets.lessons.has(parsed.paths?.join('/') ?? '')) {
        return true;
      }
      const section = parsed.params.get('section');
      if (section !== null && !targets.sources.has(section) && !targets.sections.has(section)) {
        return true;
      }
      const name = parsed.params.get('name');
      if (name !== null && !targets.questions.has(name)) return true;
      return false;
    }
    return true;
  });
}

/** Reports paragraphs that are only a stranded source credit from the source markdown. */
export function orphanCredits(nodes) {
  return nodes.filter(
    (node) =>
      node.type === 'paragraph' &&
      node.content.length === 1 &&
      node.content[0]?.type === 'text' &&
      /^\s*Source:\s/.test(node.content[0].text) &&
      !node.content[0].text.includes('('),
  );
}
