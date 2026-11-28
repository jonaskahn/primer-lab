/**
 * Generates the typed content data from the English System Design Primer sources.
 *
 * Usage: node scripts/build-content.mjs [repo-root] [project-root]
 * The generated JSON is committed so the app builds without the source repository.
 */
import { copyFileSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { parseMarkdown, slugify, splitSections } from './lib/markdown.mjs';
import { readDeck } from './lib/anki.mjs';

const repo = resolve(process.argv[2] ?? '..');
const project = resolve(process.argv[3] ?? '.');
const dataDir = join(project, 'src', 'shared', 'content', 'data');
const imageDir = join(project, 'public', 'primer');

const read = (path) => readFileSync(path, 'utf8');
const write = (path, value) => {
  writeFileSync(join(dataDir, path), `${JSON.stringify(value, null, 2)}\n`);
};

rmSync(dataDir, { recursive: true, force: true });
rmSync(imageDir, { recursive: true, force: true });
mkdirSync(dataDir, { recursive: true });
mkdirSync(imageDir, { recursive: true });

const PRIMER = 'https://github.com/donnemartin/system-design-primer';
const readme = read(join(repo, 'README.md'));

// Copy every image referenced in the English README and in the worked solutions. Images are
// addressed by their original file name so the generated nodes need no rewrite table.
const referenced = new Set([...readme.matchAll(/images\/([\w-]+\.(?:png|jpg))/g)].map((m) => m[1]));
const solutionFiles = readdirSync(join(repo, 'solutions', 'system_design'), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);
for (const folder of solutionFiles) {
  const dir = join(repo, 'solutions', 'system_design', folder);
  for (const file of readdirSync(dir)) {
    if (file.endsWith('.png')) {
      copyFileSync(join(dir, file), join(imageDir, file));
      referenced.add(file);
    }
  }
}
for (const file of referenced) {
  const source = join(repo, 'images', file);
  try {
    copyFileSync(source, join(imageDir, file));
  } catch {
    // Solution images were copied above; README images all live in images/.
  }
}

/** Rewrites source links to local routes where possible and keeps external links intact. */
function rewriteHref(href) {
  if (!href) return href;
  if (/^https?:\/\//.test(href) && !href.startsWith(PRIMER)) return href;
  if (/^mailto:/.test(href)) return href;
  const [path, hash] = href.split('#');
  if (hash && (!path || path.startsWith(PRIMER))) return `#/topics?section=${slugify(hash)}`;
  if (path?.includes('solutions/system_design/')) {
    const folder = path.split('/').at(-2);
    if (solutionFiles.includes(folder)) return `#/questions?name=${folder}`;
  }
  if (path?.includes('solutions/object_oriented_design/')) return '#/ood';
  if (path?.startsWith('images/') || path?.endsWith('.png')) {
    return `primer/${basename(path)}`;
  }
  if (path && !path.startsWith('#')) return '#/appendix';
  return href;
}

function rewriteNodes(nodes) {
  return nodes.map((node) => {
    if (node.type === 'paragraph' || node.type === 'quote') {
      return { ...node, content: node.content.map((part) => rewritePart(part)) };
    }
    if (node.type === 'list') {
      return {
        ...node,
        items: node.items.map((items) => items.map((p) => rewritePart(p))),
      };
    }
    if (node.type === 'table') {
      return { ...node, rows: node.rows.map((row) => row.map((p) => rewritePart(p))) };
    }
    if (node.type === 'image') return { ...node, src: `primer/${basename(node.src)}` };
    return node;
  });
}

function rewritePart(part) {
  if (part.type === 'link') return { ...part, href: rewriteHref(part.href) };
  if (part.type === 'image') return { ...part, src: `primer/${basename(part.src)}` };
  return part;
}

// ---------------------------------------------------------------------------
// Topics: every section of the README from "System design topics: start here"
// through "Security", plus the interview approach and the appendix.
// ---------------------------------------------------------------------------
const allSections = splitSections(parseMarkdown(readme), 2);
const topicStart = allSections.findIndex(
  (section) => section.id === 'system-design-topics-start-here',
);
const topicEnd = allSections.findIndex((section) => section.id === 'security');
const topicSections = allSections.slice(topicStart, topicEnd + 1).map((section) => ({
  id: section.id,
  title: section.title,
  nodes: rewriteNodes(section.nodes, 'README.md'),
}));
const approach = allSections.find(
  (section) => section.id === 'how-to-approach-a-system-design-interview-question',
);
const topics = {
  source: `${PRIMER}#index-of-system-design-topics`,
  approach: rewriteNodes(approach?.nodes ?? [], 'README.md'),
  sections: topicSections,
};
write('topics.json', topics);

// ---------------------------------------------------------------------------
// Worked system design questions, in the order used by the primer.
// ---------------------------------------------------------------------------
const questionTable = allSections.find(
  (section) => section.id === 'system-design-interview-questions-with-solutions',
);
const questionOrder = [];
for (const row of questionTable?.nodes.find((n) => n.type === 'table')?.rows ?? []) {
  const link = row.flat().find((part) => part.href?.includes('solutions/system_design/'));
  if (link) questionOrder.push(link.href.split('/').at(-2));
}

const questionTitles = {
  pastebin: 'Design Pastebin.com (or Bit.ly)',
  twitter: 'Design the Twitter timeline and search',
  web_crawler: 'Design a web crawler',
  mint: 'Design Mint.com',
  social_graph: 'Design the data structures for a social network',
  query_cache: 'Design a key-value store for a search engine',
  sales_rank: "Design Amazon's sales ranking by category feature",
  scaling_aws: 'Design a system that scales to millions of users on AWS',
};

/** The solution docs use Imgur URLs; each folder has the same images locally by ordinal. */
function solutionImages(name) {
  const dir = join(repo, 'solutions', 'system_design', name);
  const files = readdirSync(dir)
    .filter((file) => file.endsWith('.png'))
    .sort((a, b) => {
      const rank = (file) =>
        file === `${name}.png`
          ? 99
          : file === `${name}_basic.png`
            ? -1
            : Number(file.match(/_(\d+)\.png/)?.[1] ?? 0);
      return rank(a) - rank(b);
    });
  return files;
}

const questions = questionOrder.map((name) => {
  const path = `solutions/system_design/${name}/README.md`;
  const sections = splitSections(parseMarkdown(read(join(repo, path))), 2);
  const localImages = solutionImages(name);
  let imageIndex = 0;
  const mapImages = (nodes) =>
    nodes.map((node) => {
      const mapped = rewriteNodes([node], path)[0];
      if (node.type === 'paragraph' && node.content.some((part) => part.type === 'image')) {
        return {
          ...mapped,
          content: mapped.content.map((part) =>
            part.type === 'image' && part.src.startsWith('primer/')
              ? { ...part, src: `primer/${localImages[imageIndex++] ?? basename(part.src)}` }
              : part,
          ),
        };
      }
      return mapped;
    });
  return {
    name,
    title: questionTitles[name] ?? name.replaceAll('_', ' '),
    source: `${PRIMER}/blob/master/${path}`,
    sections: sections
      .filter((section) => section.title)
      .map((section) => ({
        id: section.id,
        title: section.title,
        nodes: mapImages(
          section.nodes[0]?.type === 'heading' ? section.nodes.slice(1) : section.nodes,
        ),
      })),
  };
});
write('questions.json', questions);

// ---------------------------------------------------------------------------
// Object-oriented design solutions: readable Python with the source retained.
// ---------------------------------------------------------------------------
const oodNames = [
  ['hash_table', 'hash_map', 'Design a hash map'],
  ['lru_cache', 'lru_cache', 'Design a least recently used cache'],
  ['call_center', 'call_center', 'Design a call center'],
  ['deck_of_cards', 'deck_of_cards', 'Design a deck of cards'],
  ['parking_lot', 'parking_lot', 'Design a parking lot'],
  ['online_chat', 'online_chat', 'Design a chat server'],
];
const ood = oodNames.map(([folder, file, title]) => {
  const path = `solutions/object_oriented_design/${folder}/${file}.py`;
  return {
    id: folder,
    title,
    source: `${PRIMER}/blob/master/${path}`,
    code: read(join(repo, path)),
  };
});
write('ood.json', ood);

// ---------------------------------------------------------------------------
// Appendix: powers of two, latency table, extra questions, architectures, blogs.
// ---------------------------------------------------------------------------
const appendixStart = allSections.findIndex((section) => section.id === 'appendix');
const appendixRoot = allSections[appendixStart];
const appendix = splitSections(appendixRoot?.nodes ?? [], 3, 'appendix').map((section) => ({
  id: section.id,
  title: section.title,
  nodes: rewriteNodes(section.nodes, 'README.md'),
}));
write('appendix.json', appendix);

// ---------------------------------------------------------------------------
// Flashcards: the existing five cards keep their ids; Anki decks are appended.
// ---------------------------------------------------------------------------
const deckDir = join(repo, 'resources', 'flash_cards');
const decks = readdirSync(deckDir)
  .filter((file) => file.endsWith('.apkg'))
  .sort();
const deckCards = decks.flatMap((file) =>
  readDeck(join(deckDir, file)).map((card) => ({
    id: `anki-${slugify(file.replace('.apkg', ''))}-${card.id.replace(/[^a-zA-Z0-9]/g, '').slice(0, 10)}`,
    deck: file.replace('.apkg', ''),
    question: card.question,
    answer: card.answer,
  })),
);
write('cards.json', { decks: decks.map((file) => file.replace('.apkg', '')), cards: deckCards });

// A flat index powers the topbar search without shipping a search library.
function searchableText(nodes) {
  const words = [];
  const walk = (value) => {
    if (typeof value === 'string') words.push(value);
    else if (Array.isArray(value)) value.forEach(walk);
    else if (value && typeof value === 'object') {
      for (const [key, child] of Object.entries(value)) {
        if (key !== 'type' && key !== 'src' && key !== 'href' && key !== 'id') walk(child);
      }
    }
  };
  walk(nodes);
  return words.join(' ').slice(0, 4000);
}
const searchIndex = [
  ...topicSections.map((section) => ({
    title: section.title,
    kind: 'Topic',
    href: `#/topics?section=${section.id}`,
    text: searchableText(section.nodes),
  })),
  ...questions.map((question) => ({
    title: question.title,
    kind: 'Question',
    href: `#/questions?name=${question.name}`,
    text: question.sections
      .map((section) => searchableText(section.nodes))
      .join(' ')
      .slice(0, 4000),
  })),
  ...ood.map((item) => ({
    title: item.title,
    kind: 'Object design',
    href: `#/ood?id=${item.id}`,
    text: item.code.slice(0, 2000),
  })),
  ...appendix.map((section) => ({
    title: section.title,
    kind: 'Appendix',
    href: `#/appendix?section=${section.id}`,
    text: searchableText(section.nodes),
  })),
];
write('search-index.json', searchIndex);

// A coverage manifest is used by a test so a source cannot silently disappear.
write('manifest.json', {
  generatedAt: 'build-content.mjs',
  topics: topicSections.map((section) => section.id),
  questions: questions.map((question) => question.name),
  ood: ood.map((item) => item.id),
  appendix: appendix.map((section) => section.id),
  decks: deckCards.reduce(
    (counts, card) => ({ ...counts, [card.deck]: (counts[card.deck] ?? 0) + 1 }),
    {},
  ),
  images: [...referenced].sort(),
});

console.log(
  `Generated ${topicSections.length} topic sections, ${questions.length} questions, ` +
    `${ood.length} OOD solutions, ${appendix.length} appendix sections, ` +
    `${deckCards.length} Anki cards and ${referenced.size} images.`,
);
