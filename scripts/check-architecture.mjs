/**
 * Fails when an import crosses a boundary of the vertical-slice layout described in AGENTS.md.
 *
 * Usage: node scripts/check-architecture.mjs [project-root]
 */
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';

const root = resolve(process.argv[2] ?? '.');
const source = join(root, 'src');
const aliases = { $shared: join(source, 'shared'), $features: join(source, 'features') };
const importPattern = /(?:\bfrom\s+|\bimport\s*\(\s*|\bimport\s+)['"]([^'"]+)['"]/g;
const uiPackages = /^(svelte($|\/)|@threlte\/|three($|\/))/;

const files = readdirSync(source, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile() && /\.(ts|svelte)$/.test(entry.name))
  .map((entry) => join(entry.parentPath, entry.name));

function sliceOf(path) {
  const [layer, feature, folder] = relative(source, path).split(sep);
  return layer === 'features' ? { layer, feature, folder } : { layer };
}

function targetOf(file, specifier) {
  if (specifier.startsWith('.')) return resolve(dirname(file), specifier);
  const [head, ...rest] = specifier.split('/');
  return aliases[head] ? join(aliases[head], ...rest) : null;
}

function brokenRule(file, specifier) {
  const from = sliceOf(file);
  const isModel = from.folder === 'model';
  const isTest = file.endsWith('.test.ts');

  if (isModel && !isTest && (uiPackages.test(specifier) || specifier.endsWith('.svelte'))) {
    return 'model/ is plain TypeScript: no Svelte, Threlte or three.js';
  }

  const target = targetOf(file, specifier);
  if (!target) return null;
  const to = sliceOf(target);

  if (from.layer === 'shared' && (to.layer === 'features' || to.layer === 'app')) {
    return 'shared/ must not depend on features/ or app/';
  }
  if (from.layer === 'features' && to.layer === 'app') {
    return 'features/ must not depend on app/';
  }
  if (from.layer === 'features' && to.layer === 'features' && from.feature !== to.feature) {
    return 'a feature must not import another feature';
  }
  if (isModel && (to.folder === 'components' || to.folder === 'state')) {
    return 'model/ must not depend on components/ or state/';
  }
  return null;
}

const violations = files.flatMap((file) =>
  [...readFileSync(file, 'utf8').matchAll(importPattern)].flatMap(([, specifier]) => {
    const rule = brokenRule(file, specifier);
    return rule ? [`${relative(root, file)} -> ${specifier}: ${rule}`] : [];
  }),
);

if (violations.length > 0) {
  console.error(violations.join('\n'));
  console.error(`\n${violations.length} boundary violation(s). See AGENTS.md, "Architecture".`);
  process.exit(1);
}
console.log(`Architecture check passed (${files.length} files).`);
