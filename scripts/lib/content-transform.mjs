/**
 * Transform helpers for generated primer content: clean source prose, port figure credits and
 * rewrite source anchors to the app's routes.
 */
import { slugify } from './markdown.mjs';

/** Source ids that point at pages rather than topic sections. */
const PAGE_ANCHORS = new Map([
  ['index-of-system-design-topics', '#/topics'],
  ['appendix', '#/appendix'],
  ['powers-of-two-table', '#/appendix?section=powers-of-two-table'],
  [
    'latency-numbers-every-programmer-should-know',
    '#/appendix?section=latency-numbers-every-programmer-should-know',
  ],
  ['system-design-interview-questions-with-solutions', '#/questions'],
  ['contributing', '#/path'],
  ['object-oriented-design-interview-questions-with-solutions', '#/ood'],
]);

/** Anchors whose headings were stripped from the generated sections. */
const BLOCK_ANCHORS = new Map(
  [
    'cap-theorem',
    'weak-consistency',
    'eventual-consistency',
    'strong-consistency',
    'fail-over',
    'replication',
    'active-passive',
    'active-active',
    'master-slave-replication',
    'master-master-replication',
    'federation',
    'sharding',
    'denormalization',
    'sql-tuning',
    'key-value-store',
    'document-store',
    'wide-column-store',
    'graph-database',
    'sql-or-nosql',
  ].map((id) => [id, id]),
);

/** Maps heading anchors to their topic section for nested lesson links. */
const BLOCK_SECTIONS = {
  'cap-theorem': 'availability-vs-consistency',
  'weak-consistency': 'consistency-patterns',
  'eventual-consistency': 'consistency-patterns',
  'strong-consistency': 'consistency-patterns',
  'fail-over': 'availability-patterns',
  replication: 'availability-patterns',
  'master-slave-replication': 'database',
  'master-master-replication': 'database',
  federation: 'database',
  sharding: 'database',
  denormalization: 'database',
  'sql-tuning': 'database',
  'key-value-store': 'database',
  'document-store': 'database',
  'wide-column-store': 'database',
  'graph-database': 'database',
  'sql-or-nosql': 'database',
};

/**
 * Rewrites an anchor from the primer into an internal link. Returns null when the anchor has no
 * representation in the app, so callers can leave it as plain text.
 */
export function rewriteAnchor(anchor) {
  if (!anchor) return null;
  if (PAGE_ANCHORS.has(anchor)) return PAGE_ANCHORS.get(anchor);
  if (BLOCK_ANCHORS.has(anchor)) {
    const section = BLOCK_SECTIONS[anchor];
    return section ? `#/learn/${section}/${anchor}` : `#/topics?section=${anchor}`;
  }
  return `#/topics?section=${slugify(anchor)}`;
}

/** Collapses whitespace inside one text run without trimming its edges. */
export function cleanInner(text) {
  return text.replace(/\s+/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
}

/** Collapses source hard-wrap spaces and angled brackets kept as text. */
export function cleanText(text) {
  return cleanInner(text).trim();
}

/** A source link or citation, kept as text instead of an outbound link. */
export function citation(text) {
  return { type: 'text', text: cleanInner(text) };
}

/**
 * Cleans one inline run sequence so adjacent text parts never lose the space between them. Each
 * part is cleaned; only the first and last text-bearing parts are trimmed, interior whitespace is
 * kept as a separator, and empty parts are dropped.
 */
export function cleanParts(parts) {
  const cleaned = parts.map((part) => {
    if (
      part.type === 'text' ||
      part.type === 'strong' ||
      part.type === 'emphasis' ||
      part.type === 'code'
    ) {
      return { ...part, text: cleanInner(part.text) };
    }
    if (part.type === 'link') return { ...part, text: cleanInner(part.text) };
    return part;
  });
  const textIndexes = cleaned
    .map((part, index) => (part.type !== 'image' ? index : -1))
    .filter((index) => index >= 0);
  const first = textIndexes[0];
  const last = textIndexes.at(-1);
  const nonEmpty = cleaned
    .map((part, index) => {
      if (part.type === 'image') return part;
      let text = part.text;
      if (index === first) text = text.replace(/^\s+/, '');
      if (index === last) text = text.replace(/\s+$/, '');
      return { ...part, text };
    })
    .filter((part) => part.type === 'image' || part.text.length > 0);
  return nonEmpty.map((part, index) => {
    const next = nonEmpty[index + 1];
    if (
      part.type !== 'image' &&
      next !== undefined &&
      next.type !== 'image' &&
      /[A-Za-z0-9]$/.test(part.text) &&
      /^[A-Za-z0-9]/.test(next.text)
    ) {
      return { ...part, text: `${part.text} ` };
    }
    return part;
  });
}

/**
 * Removes a paragraph that is only a stranded source credit and returns its text.
 * The caller can attach the returned text as a figure caption.
 */
export function takeCredit(nodes) {
  const index = nodes.findIndex(
    (node) =>
      node.type === 'paragraph' &&
      node.content.length === 1 &&
      node.content[0]?.type === 'text' &&
      /^\s*Source:\s/.test(node.content[0].text),
  );
  if (index < 0) return { nodes, credit: null };
  const credit = cleanText(nodes[index].content[0].text.replace(/^Source:\s*/i, ''));
  return { nodes: nodes.filter((_, position) => position !== index), credit };
}

/** Appends a credit line to the caption of a matching figure, if there is one. */
export function attachCredit(nodes, credit) {
  if (!credit) return nodes;
  for (let index = nodes.length - 1; index >= 0; index -= 1) {
    const node = nodes[index];
    if (node.type === 'figure' && !node.source) {
      return nodes.map((item, position) =>
        position === index ? { ...item, source: credit } : item,
      );
    }
  }
  return nodes;
}

/** Turns a YouTube href into an id, or null for other links. */
export function videoId(href) {
  const match = href?.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{6,})/);
  return match?.[1] ?? null;
}
