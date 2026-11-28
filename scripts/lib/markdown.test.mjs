import { strict as assert } from 'node:assert';
import test from 'node:test';
import { parseMarkdown, slugify, splitSections } from './markdown.mjs';

test('slugify creates stable anchors', () => {
  assert.equal(slugify('Performance vs scalability'), 'performance-vs-scalability');
});

test('parseMarkdown reads headings, lists, code, tables and links', () => {
  const nodes = parseMarkdown(
    [
      '# Title',
      '',
      'Some **bold** and [a link](https://example.com) with `code`.',
      '',
      '- first',
      '- second',
      '',
      '```ts',
      'const x = 1;',
      '```',
      '',
      '| A | B |',
      '|---|---|',
      '| 1 | 2 |',
      '![alt](images/x.png)',
    ].join('\n'),
  );
  assert.equal(nodes[0].type, 'heading');
  assert.equal(nodes[0].id, 'title');
  assert.equal(nodes[1].type, 'paragraph');
  assert.ok(nodes[1].content.some((part) => part.type === 'link'));
  assert.equal(nodes[2].type, 'list');
  assert.equal(nodes[2].items.length, 2);
  assert.equal(nodes[3].type, 'code');
  assert.equal(nodes[3].text, 'const x = 1;');
  assert.equal(nodes[4].type, 'table');
  assert.equal(nodes[4].rows.length, 2);
  assert.equal(nodes[5].content[0].type, 'image');
});

test('splitSections groups nodes under headings of one level', () => {
  const nodes = parseMarkdown('## One\n\na\n\n## Two\n\nb\n\n### Sub\n\nc');
  const sections = splitSections(nodes, 2);
  assert.deepEqual(
    sections.map((section) => section.id),
    ['one', 'two'],
  );
  assert.equal(sections[1].nodes.at(-1).type, 'paragraph');
  assert.equal(sections[1].nodes.at(-1).content[0].text, 'c');
});
