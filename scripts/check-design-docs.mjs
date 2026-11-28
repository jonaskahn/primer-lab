/**
 * Fails when the design documentation drifts from the code: a component without a document, a
 * document without a component, a missing section or prop, an unlisted document, or tokens in
 * DESIGN.md that differ from tokens.css.
 *
 * Usage: node scripts/check-design-docs.mjs [project-root]
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, join, relative, resolve, sep } from 'node:path';

const root = resolve(process.argv[2] ?? '.');
const designs = join(root, 'docs', 'designs');
const problems = [];

const read = (path) => readFileSync(path, 'utf8');
const toPosix = (path) => path.split(sep).join('/');

function filesIn(directory, extension) {
  if (!existsSync(directory)) return [];
  return readdirSync(directory, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(extension))
    .map((entry) => join(entry.parentPath, entry.name));
}

function documentFor(source) {
  const name = basename(source, '.svelte');
  if (name.endsWith('Page')) return `pages/${name}.md`;
  const [, layer, folder] = toPosix(relative(root, source)).split('/');
  const group = layer === 'app' ? 'app' : layer === 'shared' ? `shared-${folder}` : folder;
  return `components/${group}/${name}.md`;
}

function propNames(source) {
  const body = read(source).match(/interface Props \{\n([\s\S]*?)\n {2}\}/)?.[1] ?? '';
  return [...body.matchAll(/^ {4}(\w+)\??:/gm)].map((match) => match[1]);
}

function checkComponent(source, document) {
  const path = join(designs, document);
  const sourceName = toPosix(relative(root, source));
  if (!existsSync(path)) {
    problems.push(`${sourceName}: missing docs/designs/${document}`);
    return;
  }
  const text = read(path);
  const shape = document.startsWith('pages/') ? 'Layout' : 'Anatomy';
  for (const heading of ['Purpose', shape, 'Props', 'States', 'Accessibility', 'Tests']) {
    if (!text.includes(`\n## ${heading}\n`)) {
      problems.push(`docs/designs/${document}: missing section "## ${heading}"`);
    }
  }
  if (!text.includes(`\`${sourceName}\``)) {
    problems.push(`docs/designs/${document}: must name its source \`${sourceName}\``);
  }
  for (const prop of propNames(source)) {
    if (!text.includes(`\`${prop}\``)) {
      problems.push(`docs/designs/${document}: prop \`${prop}\` is not described`);
    }
  }
}

function checkDocuments() {
  const sources = filesIn(join(root, 'src'), '.svelte');
  const expected = new Set(sources.map(documentFor));
  sources.forEach((source) => checkComponent(source, documentFor(source)));

  const index = existsSync(join(designs, 'README.md')) ? read(join(designs, 'README.md')) : '';
  for (const folder of ['pages', 'components']) {
    for (const path of filesIn(join(designs, folder), '.md')) {
      const document = toPosix(relative(designs, path));
      if (!expected.has(document)) problems.push(`docs/designs/${document}: no matching component`);
      if (!index.includes(`(${document})`)) {
        problems.push(`docs/designs/README.md: does not link ${document}`);
      }
    }
  }
  return sources.length;
}

function frontMatter(section) {
  const header = read(join(root, 'DESIGN.md')).split(/^---$/m)[1] ?? '';
  const block = header.match(new RegExp(`^${section}:\\n((?: {2}.*\\n)+)`, 'm'))?.[1] ?? '';
  return new Map(
    [...block.matchAll(/^ {2}'?([\w-]+)'?: '?([^'\n]+?)'?$/gm)].map(([, key, value]) => [
      key,
      value,
    ]),
  );
}

function cssTokens(selector, prefix) {
  const css = read(join(root, 'src', 'shared', 'styles', 'tokens.css'));
  const start = css.indexOf(`${selector} {`);
  const rule = css.slice(start, css.indexOf('}', start));
  return [...rule.matchAll(new RegExp(`${prefix}([\\w-]+): ([^;]+);`, 'g'))].map(
    ([, key, value]) => [key, value],
  );
}

function compare(section, expected) {
  const documented = frontMatter(section);
  const normalise = (value) => value?.replace(/\s+/g, '').toLowerCase();
  for (const [key, value] of expected) {
    if (normalise(documented.get(key)) !== normalise(value)) {
      problems.push(
        `DESIGN.md ${section}.${key} is ${documented.get(key) ?? 'missing'}, tokens.css has ${value}`,
      );
    }
  }
  for (const key of documented.keys()) {
    if (!expected.has(key)) problems.push(`DESIGN.md ${section}.${key} is not in tokens.css`);
  }
}

function checkTokens() {
  const paper = new Map(cssTokens(':root', '--color-'));
  const night = cssTokens(":root[data-theme='night']", '--color-');
  compare(
    'colors',
    new Map([
      ['primary', paper.get('action')],
      ...paper,
      ...night.map(([key, value]) => [`night-${key}`, value]),
    ]),
  );
  compare('rounded', new Map(cssTokens(':root', '--radius-')));
  compare('spacing', new Map(cssTokens(':root', '--space-')));
}

const count = checkDocuments();
checkTokens();

if (problems.length > 0) {
  console.error(problems.join('\n'));
  console.error(`\n${problems.length} documentation problem(s). See docs/designs/README.md.`);
  process.exit(1);
}
console.log(`Design docs check passed (${count} components and pages, tokens in step).`);
