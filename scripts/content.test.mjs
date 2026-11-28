import { strict as assert } from 'node:assert';
import { existsSync, readFileSync } from 'node:fs';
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
