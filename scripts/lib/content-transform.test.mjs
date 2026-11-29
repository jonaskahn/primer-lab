import { strict as assert } from 'node:assert';
import test from 'node:test';
import { cleanInner, cleanParts, cleanText } from './content-transform.mjs';

test('cleanInner collapses whitespace but keeps the edges', () => {
  assert.equal(cleanInner('  a  b  '), ' a b ');
  assert.equal(cleanInner('a\n\tb'), 'a b');
});

test('cleanText collapses and trims', () => {
  assert.equal(cleanText('  a  b  '), 'a b');
});

test('cleanParts keeps the seam space between adjacent text runs', () => {
  const parts = cleanParts([
    { type: 'text', text: 'Keep in mind that ' },
    { type: 'strong', text: 'everything' },
    { type: 'text', text: ' is a trade-off.' },
  ]);
  assert.deepEqual(parts, [
    { type: 'text', text: 'Keep in mind that ' },
    { type: 'strong', text: 'everything' },
    { type: 'text', text: ' is a trade-off.' },
  ]);
});

test('cleanParts trims only the first and last text-bearing parts', () => {
  const parts = cleanParts([
    { type: 'text', text: '  Lead in  ' },
    { type: 'strong', text: ' bold ' },
    { type: 'text', text: '  tail. ' },
  ]);
  assert.deepEqual(parts, [
    { type: 'text', text: 'Lead in ' },
    { type: 'strong', text: ' bold ' },
    { type: 'text', text: ' tail.' },
  ]);
});

test('cleanParts drops empty parts and keeps images', () => {
  const parts = cleanParts([
    { type: 'text', text: '   ' },
    { type: 'image', alt: 'a', src: 'primer/a.png' },
    { type: 'text', text: '' },
  ]);
  assert.deepEqual(parts, [{ type: 'image', alt: 'a', src: 'primer/a.png' }]);
});

test('cleanParts leaves a single text part trimmed', () => {
  assert.deepEqual(cleanParts([{ type: 'text', text: '  only  ' }]), [
    { type: 'text', text: 'only' },
  ]);
});
