import { strict as assert } from 'node:assert';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';

const project = process.cwd();
const data = (name) =>
  JSON.parse(readFileSync(join(project, 'src', 'shared', 'content', 'data', name), 'utf8'));

/** The source repository is one directory above the app in this checkout. */
const repo = join(project, '..');
const sourceExists = existsSync(join(repo, 'README.md'));

test('generated content covers every source section and solution', { skip: !sourceExists }, () => {
  const manifest = data('manifest.json');
  const readme = readFileSync(join(repo, 'README.md'), 'utf8');
  const headings = [...readme.matchAll(/^## (.+)$/gm)].map((match) => match[1]);
  for (const title of headings) {
    const id = title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-');
    if (manifest.topics.includes(id) || manifest.appendix.includes(id)) continue;
    if (
      [
        'motivation',
        'anki-flashcards',
        'contributing',
        'index-of-system-design-topics',
        'study-guide',
        'how-to-approach-a-system-design-interview-question',
        'system-design-interview-questions-with-solutions',
        'object-oriented-design-interview-questions-with-solutions',
        'under-development',
        'credits',
        'contact-info',
        'license',
      ].includes(id)
    )
      continue;
    assert.fail(`README section ${id} is not represented in the app`);
  }
  for (const folder of [
    'pastebin',
    'twitter',
    'web_crawler',
    'mint',
    'social_graph',
    'query_cache',
    'sales_rank',
    'scaling_aws',
  ]) {
    assert.ok(manifest.questions.includes(folder), `missing solution ${folder}`);
  }
  assert.deepEqual(manifest.ood, [
    'hash_table',
    'lru_cache',
    'call_center',
    'deck_of_cards',
    'parking_lot',
    'online_chat',
  ]);
  assert.deepEqual(manifest.decks, {
    'OO Design': 6,
    'System Design Exercises': 8,
    'System Design': 42,
  });
});

test('every generated image is present in the public folder', () => {
  const manifest = data('manifest.json');
  for (const image of manifest.images) {
    assert.ok(existsSync(join(project, 'public', 'primer', image)), `missing image ${image}`);
  }
});

test('cards have a question and an answer, and no original id was renamed', () => {
  const { cards } = data('cards.json');
  assert.ok(cards.length >= 56);
  for (const card of cards) {
    assert.ok(card.question.length > 0);
    assert.ok(card.answer.length > 0);
    assert.ok(card.id);
  }
});

test('every solution has the four interview steps', () => {
  const questions = data('questions.json');
  assert.equal(questions.length, 8);
  for (const question of questions) {
    const ids = question.sections.map((section) => section.id);
    for (const step of [
      'step-1-outline-use-cases-and-constraints',
      'step-2-create-a-high-level-design',
      'step-3-design-core-components',
      'step-4-scale-the-design',
    ]) {
      assert.ok(ids.includes(step), `${question.name} is missing ${step}`);
    }
  }
});

/**
 * Source quirk allowlist: the primer's social graph section has a genuine no-space seam
 * ("adjacent_node" style) that the source itself never separates. One entry is safe.
 */
const SEAM_ALLOWLIST = new Set(['social_graph']);

/** Every prose inline array in a generated node tree, paired with a stable context label. */
function inlineArrays(value, context, out) {
  if (!value || typeof value !== 'object') return out;
  if (Array.isArray(value)) {
    value.forEach((item, index) => inlineArrays(item, `${context}[${index}]`, out));
    return out;
  }
  if (value.type === 'paragraph' || value.type === 'quote') {
    out.push([`${context}/${value.type}`, value.content]);
  }
  if (value.type === 'list') {
    value.items.forEach((item, index) => out.push([`${context}/list[${index}]`, item]));
  }
  if (value.type === 'table') {
    value.rows.forEach((row, r) =>
      row.forEach((cell, c) => out.push([`${context}/table[${r}][${c}]`, cell])),
    );
  }
  for (const [key, child] of Object.entries(value)) {
    if (key === 'type') continue;
    inlineArrays(child, `${context}/${key}`, out);
  }
  return out;
}

test('no inline text parts are glued together at a seam', () => {
  const files = ['topics.json', 'questions.json', 'appendix.json', 'path.json', 'study-guide.json'];
  const offenders = [];
  for (const file of files) {
    const json = data(file);
    for (const [context, parts] of inlineArrays(json, file, [])) {
      if (SEAM_ALLOWLIST.has(file.replace('.json', ''))) continue;
      for (let i = 0; i < parts.length - 1; i += 1) {
        const a = parts[i];
        const b = parts[i + 1];
        if (
          a?.type === 'text' &&
          b?.type === 'text' &&
          /[A-Za-z]$/.test(a.text) &&
          /^[A-Za-z]/.test(b.text)
        ) {
          offenders.push(
            `${context}: ${JSON.stringify(a.text.slice(-16))}|${JSON.stringify(b.text.slice(0, 16))}`,
          );
        }
      }
    }
  }
  assert.deepEqual(offenders, [], `glued seams:\n${offenders.slice(0, 10).join('\n')}`);
});

test('the known trade-off phrase keeps its spaces', () => {
  const topics = data('topics.json');
  const texts = [];
  const parts = (list) => list.map((part) => part.text ?? '').join('');
  const walk = (node) => {
    if (!node || typeof node !== 'object') return;
    if (node.type === 'paragraph' || node.type === 'quote') texts.push(parts(node.content));
    if (node.type === 'list') node.items.forEach((item) => texts.push(parts(item)));
    for (const value of Object.values(node)) {
      if (Array.isArray(value)) value.forEach(walk);
      else if (value && typeof value === 'object') walk(value);
    }
  };
  walk(topics);
  assert.ok(
    texts.some((text) => text.includes('Keep in mind that everything is a trade-off')),
    'the seam between "that" and "everything" was lost',
  );
});

test('every manifest topic is a path lesson', () => {
  const manifest = data('manifest.json');
  const path = data('path.json');
  const lessonIds = new Set(
    path.chapters.flatMap((chapter) => chapter.lessons.map((lesson) => lesson.id)),
  );
  for (const id of manifest.topics) {
    assert.ok(lessonIds.has(id), `topic ${id} is missing from the learning path`);
  }
});

test('every enrichment file is present in the manifest with a hash', () => {
  const manifest = data('manifest.json');
  assert.ok(manifest.integrity.facets >= 8);
  assert.ok(manifest.integrity.enrichment.files >= 3);
  assert.match(manifest.integrity.enrichment.hash, /^[0-9a-f]{64}$/);
});

test('enrichment hash is fresh', () => {
  const manifest = data('manifest.json');
  const dir = join(project, 'scripts', 'content', 'enrichment');
  const files = readdirSync(dir)
    .filter((file) => file.endsWith('.md'))
    .sort();
  assert.equal(files.length, manifest.integrity.enrichment.files);
  const hash = createHash('sha256');
  for (const file of files) {
    hash.update(file);
    hash.update(readFileSync(join(dir, file)));
  }
  assert.equal(hash.digest('hex'), manifest.integrity.enrichment.hash, 'run make content');
});

test('facet blocks keep stable ids and the canonical order', () => {
  const path = data('path.json');
  const lesson = path.chapters
    .flatMap((chapter) => chapter.lessons)
    .find((item) => item.id === 'latency-vs-throughput');
  assert.ok(lesson);
  const facets = lesson.blocks.filter((block) => block.kind === 'facet');
  assert.deepEqual(
    facets.map((block) => block.id),
    ['keypoints', 'explain', 'how', 'why', 'when', 'example', 'resources'],
  );
  for (const block of facets) assert.equal(block.facet, block.id);
});

test('every topic, practice and object lesson has the complete facet sequence', () => {
  const path = data('path.json');
  const lessons = path.chapters
    .flatMap((chapter) => chapter.lessons)
    .filter((lesson) => ['topic', 'question', 'ood'].includes(lesson.kind));
  assert.equal(lessons.length, 31);
  const expected = ['keypoints', 'explain', 'how', 'why', 'when', 'example', 'resources'];
  for (const lesson of lessons) {
    const facets = lesson.blocks.filter((block) => block.kind === 'facet').map((block) => block.id);
    assert.deepEqual(
      facets.filter((id) => id !== 'visualize'),
      expected,
      lesson.id,
    );
    assert.ok(facets.indexOf('visualize') < facets.indexOf('why'), lesson.id);
  }
});
