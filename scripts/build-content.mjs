/**
 * Generates the typed content data from the English System Design Primer sources.
 *
 * Usage: node scripts/build-content.mjs [repo-root] [project-root]
 * The generated JSON is committed so the app builds without the source repository.
 */
import { copyFileSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { basename, join, resolve } from 'node:path';
import { blocksFor, wordCount } from './lib/blocks.mjs';
import { extractFigures, restoreFigures } from './lib/figures.mjs';
import { readDeck } from './lib/anki.mjs';
import {
  attachCredit,
  citation,
  cleanParts,
  cleanText,
  rewriteAnchor,
  takeCredit,
} from './lib/content-transform.mjs';
import { CHAPTERS, VIDEO_NOTES, BLOCK_BOUNDARIES, FACETS } from './path.data.mjs';
import { loadEnrichment } from './lib/enrichment.mjs';
import { parseMarkdown, slugify, splitSections } from './lib/markdown.mjs';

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
const readmeSource = read(join(repo, 'README.md'));
const withFigures = extractFigures(readmeSource);
const readme = withFigures.source;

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

function rewriteHref(href, anchors = true) {
  if (!href) return href;
  if (/^mailto:/.test(href)) return href;
  const [path, hash] = href.split('#');
  if (hash && (!path || path.startsWith(PRIMER))) {
    if (!anchors) return null;
    const anchor = slugify(hash.replace(/^.*?system-design-primer#/, ''));
    return rewriteAnchor(anchor) ?? '#/topics';
  }
  if (path?.includes('solutions/system_design/')) {
    const folder = path.split('/').at(-2);
    if (solutionFiles.includes(folder)) return `#/questions?name=${folder}`;
  }
  if (path?.includes('solutions/object_oriented_design/')) return '#/ood';
  if (path?.startsWith('images/') || path?.endsWith('.png')) {
    return `primer/${basename(path)}`;
  }
  if (path && !path.startsWith('#')) return null;
  return href;
}

function rewritePart(part, anchors = true) {
  if (part.type === 'link') {
    const href = rewriteHref(part.href, anchors);
    if (!anchors) return citation(part.text);
    return href ? { ...part, href } : citation(part.text);
  }
  if (part.type === 'image') return { ...part, src: `primer/${basename(part.src)}` };
  return part;
}

function rewriteAll(nodes, anchors = true) {
  return nodes.map((node) => {
    if (node.type === 'paragraph' || node.type === 'quote') {
      return {
        ...node,
        content: cleanParts(node.content.map((part) => rewritePart(part, anchors))),
      };
    }
    if (node.type === 'list') {
      return {
        ...node,
        items: node.items.map((items) =>
          cleanParts(items.map((part) => rewritePart(part, anchors))),
        ),
      };
    }
    if (node.type === 'table') {
      return {
        ...node,
        rows: node.rows.map((row) =>
          row.map((cell) => cleanParts(cell.map((part) => rewritePart(part, anchors)))),
        ),
      };
    }
    if (node.type === 'image') return { ...node, src: `primer/${basename(node.src)}` };
    return node;
  });
}

/** Restores figures, attaches their source credit and removes stranded credit paragraphs. */
function prepareNodes(nodes, figures = withFigures.figures) {
  const restored = restoreFigures(rewriteAll(nodes), figures);
  const { nodes: withoutCredit, credit } = takeCredit(restored);
  return attachCredit(withoutCredit, credit);
}

// ---------------------------------------------------------------------------
// Study guide: the top of the course, extracted from the source.
// ---------------------------------------------------------------------------
const allSections = splitSections(parseMarkdown(readme), 2);
const studySection = allSections.find((section) => section.id === 'study-guide');
const studyGuide = studySection
  ? { id: 'study-guide', title: 'Study guide', nodes: prepareNodes(studySection.nodes) }
  : null;

// ---------------------------------------------------------------------------
// Topics: every section from "start here" through "Security".
// ---------------------------------------------------------------------------
const topicStart = allSections.findIndex(
  (section) => section.id === 'system-design-topics-start-here',
);
const topicEnd = allSections.findIndex((section) => section.id === 'security');
const topicSections = allSections.slice(topicStart, topicEnd + 1).map((section) => ({
  id: section.id,
  title: cleanText(section.title),
  nodes: prepareNodes(section.nodes),
}));
const approachSection = allSections.find(
  (section) => section.id === 'how-to-approach-a-system-design-interview-question',
);
const approach = {
  id: 'approach',
  title: 'How to approach a system design interview question',
  nodes: prepareNodes(approachSection?.nodes ?? []),
};
write('topics.json', {
  source: `${PRIMER}#index-of-system-design-topics`,
  approach: approach.nodes,
  sections: topicSections,
});

// ---------------------------------------------------------------------------
// Worked system design questions. Figures are replaced by authored diagrams in the app.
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
      const mapped = rewriteAll([node], false)[0];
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
        title: cleanText(section.title),
        nodes: mapImages(
          prepareNodes(
            section.nodes[0]?.type === 'heading' ? section.nodes.slice(1) : section.nodes,
            new Map(),
          ),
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
// Appendix: powers of two, latency table, extra questions and references.
// ---------------------------------------------------------------------------
const appendixStart = allSections.findIndex((section) => section.id === 'appendix');
const appendixRoot = allSections[appendixStart];
const appendix = splitSections(appendixRoot?.nodes ?? [], 3, 'appendix').map((section) => ({
  id: section.id,
  title: cleanText(section.title),
  // Reference tables keep their titles as text; the footer is the only outbound link.
  nodes: rewriteAll(section.nodes, false),
}));
write(
  'appendix.json',
  appendix.map((section) => ({
    ...section,
    nodes: section.nodes.filter(
      (node) =>
        !(
          node.type === 'paragraph' &&
          node.content.some(
            (part) => part.type === 'image' && /^primer\/[0-9a-f]{32,}/.test(part.src),
          )
        ),
    ),
  })),
);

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

// ---------------------------------------------------------------------------
// Learning path: chapters, lessons and small blocks, in one ordered data file.
// ---------------------------------------------------------------------------
const topicById = new Map([...topicSections, approach].map((section) => [section.id, section]));
const questionById = new Map(questions.map((question) => [question.name, question]));
const oodById = new Map(ood.map((item) => [item.id, item]));
const appendixById = new Map(appendix.map((section) => [section.id, section]));

// Hand-authored enrichment: one markdown file per lesson, parsed and validated here. A missing
// required facet fails the build so no lesson ships without its top-down structure.
const enrichmentLessonIds = CHAPTERS.flatMap((chapter) =>
  chapter.lessons
    .filter((lesson) => ['topic', 'question', 'ood'].includes(lesson.kind ?? 'topic'))
    .map((lesson) => lesson.id),
);
const enrichment = loadEnrichment(
  join(project, 'scripts', 'content', 'enrichment'),
  FACETS,
  enrichmentLessonIds,
);

/** Source-derived "Source(s) and further reading" tails, folded into the resources facet. */
function takeSources(nodes) {
  const kept = [];
  const sourceItems = [];
  let inSourceTail = false;
  for (const node of nodes) {
    const isSourceHeading = node.type === 'heading' && /^source\(s\)/i.test(node.text.trim());
    const isSourceParagraph =
      node.type === 'paragraph' &&
      node.content.length === 1 &&
      node.content[0]?.type === 'text' &&
      /^source\(s\)/i.test(node.content[0].text);
    if (isSourceHeading || isSourceParagraph) {
      inSourceTail = true;
      if (isSourceParagraph) sourceItems.push(node.content);
      continue;
    }
    if (inSourceTail && node.type === 'list') {
      sourceItems.push(...node.items);
      continue;
    }
    inSourceTail = false;
    kept.push(node);
  }
  return { nodes: kept, sourceItems };
}

/** Turns one validated facet into a real path block with a stable reserved id. */
function facetBlock(facet, sourceItems = []) {
  let nodes = facet.nodes;
  if (facet.id === 'resources' && sourceItems.length) {
    const existing = new Set(
      facet.nodes
        .filter((node) => node.type === 'list')
        .flatMap((node) => node.items)
        .map((item) =>
          item
            .map((part) => part.text ?? '')
            .join('')
            .trim()
            .toLowerCase(),
        ),
    );
    const extras = sourceItems
      .filter(
        (item) =>
          !existing.has(
            item
              .map((part) => part.text ?? '')
              .join('')
              .trim()
              .toLowerCase(),
          ),
      )
      .map((item) => item.map((part) => ({ ...part })));
    nodes = [...facet.nodes, ...(extras.length ? [{ type: 'list', depth: 0, items: extras }] : [])];
  }
  return {
    id: facet.id,
    title: facet.title,
    kind: 'facet',
    facet: facet.id,
    nodes,
    words: wordCount(nodes),
  };
}

/** Merges a lesson's enrichment facets with its source-derived blocks in canonical order. */
function mergeFacets(lessonId, sourceBlocks) {
  const facets = enrichment.get(lessonId);
  if (!facets) return sourceBlocks;
  const byId = new Map(facets.map((facet) => [facet.id, facet]));
  const { sourceItems } = takeSources(sourceBlocks.flatMap((block) => block.nodes));

  // Canonical top-down order: keypoints, explain, how, [source blocks], visualize, why, when,
  // example, resources. Source blocks keep their position in the middle.
  const before = ['keypoints', 'explain', 'how'].map((id) => byId.get(id)).filter(Boolean);
  const after = ['visualize', 'why', 'when', 'example', 'resources']
    .map((id) => byId.get(id))
    .filter(Boolean);
  const head = before.map((facet) => facetBlock(facet, sourceItems));
  const tail = after.map((facet) => facetBlock(facet, sourceItems));
  const middle = sourceBlocks
    .filter((block) => !/^source\(s\)/i.test(block.title.trim()))
    .map((block) => ({ ...block, nodes: stripSourceTail(block.nodes) }))
    .filter((block) => block.nodes.length > 0);
  return [...head, ...middle, ...tail];
}

/** Removes a trailing "Source(s) and further reading" heading and its list from a block. */
function stripSourceTail(nodes) {
  const kept = [];
  let inSourceTail = false;
  for (const node of nodes) {
    const isSourceHeading = node.type === 'heading' && /^source\(s\)/i.test(node.text.trim());
    if (isSourceHeading) {
      inSourceTail = true;
      continue;
    }
    if (inSourceTail && node.type === 'list') continue;
    inSourceTail = false;
    kept.push(node);
  }
  return kept;
}

const path = {
  version: 1,
  source: PRIMER,
  chapters: CHAPTERS.map((chapter) => ({
    id: chapter.id,
    title: chapter.title,
    lead: chapter.lead,
    lessons: chapter.lessons.map((lesson) => {
      if (lesson.kind === 'lesson' || lesson.kind === 'map') {
        return { id: lesson.id, title: lesson.title, href: `#/${lesson.id}`, kind: lesson.kind };
      }
      if (lesson.kind === 'question') {
        const question = questionById.get(lesson.id);
        if (!question) throw new Error(`Unknown question in path: ${lesson.id}`);
        const facets = enrichment.get(lesson.id);
        return {
          id: lesson.id,
          title: question.title,
          kind: 'question',
          steps: question.sections.map((section) => section.id),
          href: `#/practice/${lesson.id}`,
          blocks: facets
            ? mergeFacets(lesson.id, []).map((block) => ({ ...block, id: block.id }))
            : undefined,
        };
      }
      if (lesson.kind === 'ood') {
        const item = oodById.get(lesson.id);
        if (!item) throw new Error(`Unknown object design in path: ${lesson.id}`);
        const facets = enrichment.get(lesson.id);
        return {
          id: lesson.id,
          title: item.title,
          kind: 'ood',
          href: `#/object/${lesson.id}`,
          blocks: facets
            ? mergeFacets(lesson.id, []).map((block) => ({ ...block, id: block.id }))
            : undefined,
        };
      }
      if (lesson.kind === 'reference') {
        const section = appendixById.get(lesson.id);
        if (!section) throw new Error(`Unknown reference in path: ${lesson.id}`);
        return {
          id: lesson.id,
          title: section.title,
          kind: 'reference',
          href: `#/reference/${lesson.id}`,
        };
      }
      const section = topicById.get(lesson.id);
      if (!section) throw new Error(`Unknown topic in path: ${lesson.id}`);
      const blocks = mergeFacets(
        section.id,
        blocksFor(section, BLOCK_BOUNDARIES).map((block) => ({ ...block, id: block.id })),
      );
      return {
        id: section.id,
        title: section.title,
        kind: 'topic',
        href: `#/learn/${section.id}`,
        blocks: blocks.map((block) => ({ ...block, id: block.id })),
      };
    }),
  })),
};
path.studyGuide = studyGuide;
path.facets = FACETS;
path.videoNotes = Object.fromEntries(
  Object.entries(VIDEO_NOTES).map(([id, note]) => [id, { id, note }]),
);
write('path.json', path);

// ---------------------------------------------------------------------------
// Search index: one entry per block, plus questions, code and reference sections.
// ---------------------------------------------------------------------------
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
  return cleanText(words.join(' ')).slice(0, 4000);
}
const blockEntries = path.chapters.flatMap((chapter) =>
  chapter.lessons.flatMap((lesson) =>
    (lesson.blocks ?? []).map((block) => ({
      title: `${lesson.title}: ${block.title}`,
      kind: 'Lesson',
      href: `${lesson.href}/${block.id}`,
      text: searchableText(block.nodes),
    })),
  ),
);
const searchIndex = [
  ...blockEntries,
  ...questions.map((question) => ({
    title: question.title,
    kind: 'Question',
    href: `#/practice/${question.name}`,
    text: question.sections
      .map((section) => searchableText(section.nodes))
      .join(' ')
      .slice(0, 4000),
  })),
  ...ood.map((item) => ({
    title: item.title,
    kind: 'Object design',
    href: `#/object/${item.id}`,
    text: item.code.slice(0, 2000),
  })),
  ...appendix.map((section) => ({
    title: section.title,
    kind: 'Reference',
    href: `#/reference/${section.id}`,
    text: searchableText(section.nodes),
  })),
  ...(studyGuide
    ? [
        {
          title: 'Study guide',
          kind: 'Lesson',
          href: '#/path',
          text: searchableText(studyGuide.nodes),
        },
      ]
    : []),
];
write('search-index.json', searchIndex);

// Video references become notes in the app, never outbound links in the data.
const videos = [];
for (const [id, note] of Object.entries(VIDEO_NOTES)) {
  videos.push({ id, note, title: note.split('.')[0] });
}
write('videos.json', videos);
write('study-guide.json', studyGuide);

// A coverage manifest is used by a test so a source cannot silently disappear.
const enrichmentDir = join(project, 'scripts', 'content', 'enrichment');
const enrichmentFiles = (() => {
  try {
    return readdirSync(enrichmentDir)
      .filter((file) => file.endsWith('.md'))
      .sort();
  } catch {
    return [];
  }
})();
const enrichmentHash = createHash('sha256');
for (const file of enrichmentFiles) {
  enrichmentHash.update(file);
  enrichmentHash.update(readFileSync(join(enrichmentDir, file)));
}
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
  integrity: {
    figures: [...withFigures.figures.values()].length,
    videos: Object.keys(VIDEO_NOTES).length,
    blocks: blockEntries.length,
    facets: FACETS.length,
    enrichment: { files: enrichmentFiles.length, hash: enrichmentHash.digest('hex') },
  },
});

console.log(
  `Generated ${topicSections.length} topic sections, ${questions.length} questions, ` +
    `${ood.length} OOD solutions, ${appendix.length} appendix sections, ` +
    `${deckCards.length} Anki cards, ${blockEntries.length} blocks and ${referenced.size} images.`,
);
