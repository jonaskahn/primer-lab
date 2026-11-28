/**
 * Splits a generated section into small blocks at authored heading boundaries. Blocks are the
 * unit of a lesson screen, so a learner never faces a 2,500-word topic at once.
 */
import { slugify } from './markdown.mjs';

/** Words in a node tree, for a readable estimate. */
export function wordCount(nodes) {
  const text = (value) => {
    if (typeof value === 'string') return value;
    if (Array.isArray(value)) return value.map(text).join(' ');
    if (value && typeof value === 'object' && value.type !== 'heading') {
      return Object.values(value).map(text).join(' ');
    }
    return '';
  };
  return text(nodes).split(/\s+/).filter(Boolean).length;
}

/**
 * Splits nodes at the given heading ids. Each part becomes `{ id, title, nodes, words }`.
 * Source-only "Source(s)" tails are folded into the preceding block.
 */
export function splitBlocks(section, boundaryIds = []) {
  const boundaries = new Set(boundaryIds);
  const parts = [];
  let current = { title: section.title, id: section.id, nodes: [], heading: false };
  for (const node of section.nodes) {
    const isBoundary =
      node.type === 'heading' &&
      (boundaries.has(node.id) || (node.level === 3 && boundaries.size === 0));
    if (isBoundary) {
      if (current.nodes.length) parts.push(current);
      current = { title: node.text, id: node.id, nodes: [], heading: true };
      continue;
    }
    current.nodes.push(node);
  }
  if (current.nodes.length) parts.push(current);
  return parts
    .filter((part) => part.nodes.length > 0)
    .map((part, index) => ({
      id: part.id || `${section.id}-part-${index + 1}`,
      title: part.title,
      kind: part.heading ? 'section' : 'overview',
      nodes: part.nodes,
      words: wordCount(part.nodes),
    }));
}

/** Flattens a section with authored boundaries into blocks. */
export function blocksFor(section, boundaries) {
  return splitBlocks(section, boundaries?.[section.id] ?? []);
}

/** Stable id for a path block. */
export function blockId(sectionId, block) {
  return block.id === sectionId ? sectionId : `${sectionId}/${slugify(block.id)}`;
}
