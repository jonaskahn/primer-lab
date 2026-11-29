/**
 * Parses and validates hand-authored lesson enrichment files. Each file is markdown with one
 * heading per facet (see FACETS in path.data.mjs); the builder turns each facet into a real path
 * block. Validation fails loudly on unknown headings, word-budget overruns, bad keypoint counts
 * and any outbound link.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parseMarkdown } from './markdown.mjs';
import { wordCount } from './blocks.mjs';

/** Splits an enrichment markdown file into `{ id, title, nodes }` facets, in file order. */
export function parseEnrichment(markdown) {
  const nodes = parseMarkdown(markdown);
  const facets = [];
  let current = null;
  for (const node of nodes) {
    if (node.type === 'heading' && node.level === 2) {
      if (current) facets.push(current);
      current = { title: node.text.trim(), id: '', nodes: [] };
      continue;
    }
    if (current) current.nodes.push(node);
  }
  if (current) facets.push(current);
  return facets;
}

/**
 * Validates one parsed enrichment file against the FACETS schema. Returns the facets with their
 * computed word counts and the lesson's reserved facet ids. Throws on any violation.
 */
export function validateEnrichment(lessonId, facets, facetsSchema) {
  const byHeading = new Map(facetsSchema.map((facet) => [facet.heading.toLowerCase(), facet]));
  const byId = new Map();
  const problems = [];

  for (const facet of facets) {
    const schema = byHeading.get(facet.title.toLowerCase());
    if (!schema) {
      problems.push(`${lessonId}: unknown facet heading "${facet.title}"`);
      continue;
    }
    if (byId.has(schema.id)) {
      problems.push(`${lessonId}: duplicate facet "${schema.id}"`);
      continue;
    }
    byId.set(schema.id, { ...facet, id: schema.id, title: schema.title });
    const words = wordCount(facet.nodes);
    if (words > schema.budget) {
      problems.push(
        `${lessonId}: facet "${schema.id}" is ${words} words (budget ${schema.budget})`,
      );
    }
    if (schema.id === 'keypoints') {
      const items = facet.nodes
        .filter((node) => node.type === 'list')
        .flatMap((node) => node.items);
      if (items.length < 3 || items.length > 5) {
        problems.push(`${lessonId}: keypoints must be 3-5 items (found ${items.length})`);
      }
    }
    if (/\]\((?!#\/)[^)]+\)/.test(JSON.stringify(facet.nodes))) {
      problems.push(`${lessonId}: facet "${schema.id}" has an outbound link`);
    }
  }

  for (const facet of facetsSchema) {
    if (facet.required && !byId.has(facet.id)) {
      problems.push(`${lessonId}: missing required facet "${facet.id}"`);
    }
  }

  if (problems.length) {
    throw new Error(`Enrichment problems in ${lessonId}:\n  ${problems.join('\n  ')}`);
  }
  return [...byId.values()].map((facet) => ({ ...facet, words: wordCount(facet.nodes) }));
}

/** Reads and validates every enrichment file in a directory, keyed by lesson id. */
export function loadEnrichment(dir, facetsSchema, requiredLessonIds = []) {
  const out = new Map();
  let entries;
  try {
    entries = readdirSync(dir)
      .filter((file) => file.endsWith('.md'))
      .sort();
  } catch {
    if (requiredLessonIds.length) throw new Error(`Missing enrichment directory: ${dir}`);
    return out;
  }
  for (const file of entries) {
    const lessonId = file.replace(/\.md$/, '');
    const markdown = readFileSync(join(dir, file), 'utf8');
    const facets = parseEnrichment(markdown);
    out.set(lessonId, validateEnrichment(lessonId, facets, facetsSchema));
  }
  const missing = requiredLessonIds.filter((id) => !out.has(id));
  if (missing.length) throw new Error(`Missing enrichment for: ${missing.join(', ')}`);
  return out;
}
