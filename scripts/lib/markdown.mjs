/**
 * Minimal Markdown reader for the primer's English source files. It produces a small node tree
 * that the app renders with Svelte components, so no HTML is injected at runtime.
 */
export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function inline(text) {
  // The primer uses a few inline HTML superscripts for source links. Keep the link text only.
  text = text
    .replace(/<sup[^>]*>\s*<a[^>]*href=([^>\s]+)[^>]*>([^<]*)<\/a>\s*<\/sup>/gi, '[$2]($1)')
    .replace(/<[^>]+>/g, '');
  const parts = [];
  const pattern =
    /!\[([^\]]*)\]\(([^)\s]+)\)|\[([^\]]+)\]\(([^)\s]+)\)|`([^`]+)`|\*\*([^*]+)\*\*|\*([^*]+)\*/g;
  let last = 0;
  let match;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) parts.push({ type: 'text', text: text.slice(last, match.index) });
    if (match[1] !== undefined) {
      parts.push({ type: 'image', alt: match[1], src: match[2] });
    } else if (match[3] !== undefined) {
      parts.push({ type: 'link', text: match[3], href: match[4] });
    } else if (match[5] !== undefined) {
      parts.push({ type: 'code', text: match[5] });
    } else if (match[6] !== undefined) {
      parts.push({ type: 'strong', text: match[6] });
    } else {
      parts.push({ type: 'emphasis', text: match[7] });
    }
    last = pattern.lastIndex;
  }
  if (last < text.length) parts.push({ type: 'text', text: text.slice(last) });
  return parts;
}

function tableRow(line) {
  return line
    .replace(/^\s*\|/, '')
    .replace(/\|\s*$/, '')
    .split('|')
    .map((cell) => inline(cell.trim()));
}

function isSeparator(line) {
  return /^\s*\|?[\s:-]+\|[\s|:-]+$/.test(line) && line.includes('-');
}

/**
 * Parses a Markdown document into nodes. Each heading node carries an anchor and its level.
 */
export function parseMarkdown(markdown) {
  const lines = markdown.split(/\r?\n/);
  const nodes = [];
  let paragraph = [];
  let list = null;
  let code = null;
  let quote = [];

  const flushParagraph = () => {
    if (paragraph.length) {
      nodes.push({ type: 'paragraph', content: inline(paragraph.join(' ')) });
      paragraph = [];
    }
  };
  const flushList = () => {
    if (list) {
      nodes.push(list);
      list = null;
    }
  };
  const flushQuote = () => {
    if (quote.length) {
      nodes.push({ type: 'quote', content: inline(quote.join(' ')) });
      quote = [];
    }
  };
  const flushAll = () => {
    flushParagraph();
    flushList();
    flushQuote();
  };

  for (const line of lines) {
    if (code) {
      if (/^```/.test(line.trim())) {
        nodes.push({ type: 'code', language: code.language, text: code.lines.join('\n') });
        code = null;
      } else {
        code.lines.push(line);
      }
      continue;
    }
    const fence = line.match(/^\s*```(\w*)\s*$/);
    if (fence) {
      flushAll();
      code = { language: fence[1] || '', lines: [] };
      continue;
    }
    if (!line.trim()) {
      flushAll();
      continue;
    }
    const heading = line.match(/^(#{1,6})\s+(.+?)\s*#*\s*$/);
    if (heading) {
      flushAll();
      const text = heading[2];
      nodes.push({
        type: 'heading',
        level: heading[1].length,
        text,
        id: slugify(text.replace(/<[^>]+>/g, '')),
      });
      continue;
    }
    if (/^\s*\|/.test(line)) {
      flushAll();
      if (isSeparator(line)) continue;
      const row = tableRow(line);
      const previous = nodes[nodes.length - 1];
      if (previous?.type === 'table') previous.rows.push(row);
      else nodes.push({ type: 'table', rows: [row] });
      continue;
    }
    const item = line.match(/^\s*[*+-]\s+(.+)$/) ?? line.match(/^\s*\d+\.\s+(.+)$/);
    if (item) {
      flushParagraph();
      flushQuote();
      const depth = Math.floor((line.match(/^\s*/)?.[0].length ?? 0) / 4);
      if (!list || list.depth !== depth) {
        flushList();
        list = { type: 'list', depth, items: [] };
      }
      list.items.push(inline(item[1]));
      continue;
    }
    if (/^>\s?/.test(line)) {
      flushParagraph();
      flushList();
      quote.push(line.replace(/^>\s?/, ''));
      continue;
    }
    flushList();
    flushQuote();
    paragraph.push(line.trim());
  }
  flushAll();
  if (code) nodes.push({ type: 'code', language: code.language, text: code.lines.join('\n') });
  return nodes;
}

/** Splits a node list at headings of the given level. The preamble is returned under `id`. */
export function splitSections(nodes, level, rootId = 'overview') {
  const result = [];
  let current = {
    id: rootId,
    title: rootId === 'overview' ? '' : rootId,
    level: level - 1,
    nodes: [],
  };
  for (const node of nodes) {
    if (node.type === 'heading' && node.level === level) {
      result.push(current);
      current = { id: node.id, title: node.text, level, nodes: [] };
    } else {
      current.nodes.push(node);
    }
  }
  result.push(current);
  return result.filter((section) => section.nodes.length > 0 || section.title);
}
