/**
 * Fails when generated content has links that land on the wrong page, outbound links, missing
 * figures or stranded source credits. Only the footer may hold an outbound link.
 *
 * Usage: node scripts/check-content-integrity.mjs [project-root]
 */
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import {
  allImages,
  allLinks,
  brokenLinks,
  orphanCredits,
  parseLocalHref,
} from './lib/content-integrity.mjs';

const root = resolve(process.argv[2] ?? '.');
const data = (name) =>
  JSON.parse(readFileSync(join(root, 'src', 'shared', 'content', 'data', name), 'utf8'));

const topics = data('topics.json');
const questions = data('questions.json');
const appendix = data('appendix.json');
const manifest = data('manifest.json');
const path = data('path.json');

const sectionIds = topics.sections.map((section) => section.id);
const sourceIds = [...manifest.topics, ...manifest.appendix];
const headingIds = topics.sections.flatMap((section) =>
  section.nodes.filter((node) => node.type === 'heading').map((node) => node.id),
);
const questionNames = questions.map((question) => question.name);
const targets = {
  routes: new Set([
    '/',
    '/path',
    '/topics',
    '/learn',
    '/practice',
    '/object',
    '/reference',
    '/lesson',
    '/lab',
    '/questions',
    '/ood',
    '/review',
    '/appendix',
  ]),
  sections: new Set([...sectionIds, ...headingIds]),
  questions: new Set(questionNames),
  sources: new Set(sourceIds),
  lessons: new Set(
    path.chapters.flatMap((chapter) =>
      chapter.lessons.flatMap((lesson) =>
        (lesson.blocks ?? []).map((block) => `${lesson.id}/${block.id}`),
      ),
    ),
  ),
};

const groups = [
  ...topics.sections.map((section) => [`topics/${section.id}`, section.nodes]),
  ['topics/approach', topics.approach],
  ...questions.flatMap((question) =>
    question.sections.map((section) => [`questions/${question.name}/${section.id}`, section.nodes]),
  ),
  ...appendix.map((section) => [`appendix/${section.id}`, section.nodes]),
  ...path.chapters.flatMap((chapter) =>
    chapter.lessons.flatMap((lesson) =>
      (lesson.blocks ?? []).map((block) => [`path/${lesson.id}/${block.id}`, block.nodes]),
    ),
  ),
];

const problems = [];
for (const [name, nodes] of groups) {
  const bad = brokenLinks(nodes, targets);
  if (bad.length) problems.push(`${name}: ${bad.length} unresolved links (${bad[0].href})`);
  const outbound = allLinks(nodes).filter((link) => !link.href.startsWith('#/'));
  if (outbound.length) problems.push(`${name}: ${outbound.length} outbound links`);
  const credits = orphanCredits(nodes);
  if (credits.length) problems.push(`${name}: ${credits.length} stranded source credits`);
  const images = allImages(nodes).filter(
    (image) => !image.src.startsWith('primer/') || !manifest.images.includes(image.src.slice(7)),
  );
  if (images.length) problems.push(`${name}: ${images.length} unported images`);
}

const appendixLinks = allLinks(appendix.flatMap((section) => section.nodes));
const emptyAppendix = appendixLinks.filter((link) => {
  const parsed = parseLocalHref(link.href);
  return parsed?.path === '/appendix' && parsed.params.get('section') === null;
});
if (emptyAppendix.length)
  problems.push(`appendix: ${emptyAppendix.length} links without a section`);

if (problems.length > 0) {
  console.error(problems.join('\n'));
  console.error(`\n${problems.length} content integrity problem(s).`);
  process.exit(1);
}
console.log(`Content integrity check passed (${groups.length} content groups).`);
