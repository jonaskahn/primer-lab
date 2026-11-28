/**
 * Parses centered source figures into typed figure nodes. The markdown reader strips inline HTML,
 * so this pass runs on the raw source before parsing and injects placeholder lines that survive
 * the reader and can be replaced with figure nodes.
 */
import { basename } from 'node:path';

export const FIGURE_PREFIX = '@@PRIMER-FIGURE:';
export const CREDIT_PREFIX = '@@PRIMER-CREDIT:';

/** Extracts centered images and credits into a map keyed by a unique marker id. */
export function extractFigures(markdown) {
  const figures = new Map();
  let count = 0;
  const source = markdown.replace(
    /<p\s+align="center"[^>]*>\s*<img\s+src="images\/([\w-]+\.(?:png|jpg))"[^>]*>([\s\S]*?)<\/p>/gi,
    (_match, file, inside) => {
      const id = `fig-${count++}`;
      const credit = inside.match(/<i>[\s\S]*?<\/i>/i)?.[0]?.replace(/<[^>]+>/g, '') ?? '';
      figures.set(id, {
        src: `primer/${basename(file)}`,
        alt: '',
        caption: '',
        source: credit.replace(/^source:\s*/i, '').trim(),
      });
      return `\n${FIGURE_PREFIX}${id}\n`;
    },
  );
  return { source, figures };
}

/** Replaces placeholder paragraphs with figure nodes. */
export function restoreFigures(nodes, figures) {
  return nodes.flatMap((node) => {
    if (node.type !== 'paragraph' || node.content.length !== 1) return [node];
    const text = node.content[0]?.text ?? '';
    const figureId = text.match(new RegExp(`^${FIGURE_PREFIX}(\\S+)$`))?.[1];
    const figure = figureId ? figures.get(figureId) : null;
    return figure ? [{ type: 'figure', ...figure }] : [node];
  });
}
