/**
 * Checks the rules this component library is built on. `bun run check` runs it.
 *
 *   1. Pages only put components together: no plain elements, classes or styles of their own.
 *   2. Every component says what it is, and takes typed props if it takes any.
 *   3. Every component has a story, or is listed in the story of the component it is a part of.
 *   4. Styles take their values from the design tokens: no colours, lengths or times written by
 *      hand, and media queries only at the widths in the `breakpoint` tokens.
 *   5. Every custom property that is used exists.
 *
 * Sizes relative to the text or the screen (em, ch, %, fr, vw) are fine: they are proportions.
 * A value that cannot be a token carries a comment on its line that starts with `raw:` and says why.
 */
import { join } from 'node:path';
import { resolver, type Tokens } from '../src/tokens/build/tokens.js';

const root = join(import.meta.dir, '..');
const problems: string[] = [];
const files = (pattern: string) => Array.from(new Bun.Glob(pattern).scanSync({ cwd: root })).sort();
const text = (file: string) => Bun.file(join(root, file)).text();

/** Comments out, line numbers kept. */
const bare = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, ' '));
const lineOf = (source: string, index: number) => source.slice(0, index).split('\n').length;

const components = files('src/components/**/*.astro');
const stories = files('src/components/**/*.stories.ts');
const pages = files('src/pages/**/*.astro');
const sources = [...components, ...pages, ...files('src/layouts/*.astro'), ...files('src/stories/*.astro')];

/* ---------- 1. Pages ---------- */

for (const file of [...pages, 'src/layouts/ResumePage.astro']) {
  const source = await text(file);
  const markup = source.replace(/^---[\s\S]*?\n---/, (front) => front.replace(/[^\n]/g, ' '));
  // <main> is the page's one landmark, and a link inside a sentence is just text.
  for (const match of markup.matchAll(/<([a-z][\w-]*)/g)) {
    if (!['main', 'a'].includes(match[1])) problems.push(`${file}:${lineOf(markup, match.index)}  <${match[1]}> is not a component`);
  }
  for (const match of markup.matchAll(/\s(class|class:list|style)=/g)) {
    problems.push(`${file}:${lineOf(markup, match.index)}  ${match[1]} on a page: styles belong to a component`);
  }
}

/* ---------- 2. Props, 3. Stories ---------- */

const shown = new Set<string>();
for (const file of stories) {
  // The published Storybook renders the file's own component and ignores one named by a story.
  if (/^export const \w+ = \{\s*component:/m.test(await text(file))) problems.push(`${file}  a story names another component`);
  for (const match of (await text(file)).matchAll(/import (\w+) from '\.\/\1\.astro'/g)) shown.add(`${file.replace(/[^/]+$/, '')}${match[1]}.astro`);
}

for (const file of components) {
  const source = await text(file);
  const front = source.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
  if (!front.includes('/**')) problems.push(`${file}  has no comment that says what it is`);
  if (/Astro\.props/.test(source) && !/(interface|type) Props\b/.test(front)) problems.push(`${file}  takes props without a type`);
  if (/:\s*any\b|as any\b/.test(front)) problems.push(`${file}  uses "any"`);
  if (!shown.has(file)) problems.push(`${file}  is in no story`);
}

/* ---------- 4. Values, 5. Custom properties ---------- */

const tokens = resolver.apply({ theme: 'light', surface: 'screen' });
const names = Object.keys(tokens);
const widths = new Set(
  names
    .filter((name): name is Extract<keyof Tokens, `breakpoint.${string}`> => name.startsWith('breakpoint.'))
    .flatMap((name) => {
      const { value, unit } = tokens[name].$value;
      return [`${value}${unit}`, `${value - 0.01}${unit}`];
    }),
);
const declared = (css: string) => Array.from(css.matchAll(/(--[\w-]+)\s*:/g), (match) => match[1]);
const defined = new Set([
  ...declared(await text('src/tokens/build/tokens.css')),
  ...declared(await text('src/styles/global.css')),
  // Astro writes the variable of each typeface it loads (astro.config.mjs).
  ...names.filter((name) => name.startsWith('font.family.')).map((name) => `--${name.replaceAll('.', '-')}`),
]);
const used: { name: string; at: string }[] = [];

const sheets: { file: string; css: string; offset: number }[] = [{ file: 'src/styles/global.css', css: await text('src/styles/global.css'), offset: 0 }];
for (const file of sources) {
  const source = await text(file);
  for (const match of source.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)) {
    sheets.push({ file, css: match[1], offset: lineOf(source, match.index + match[0].indexOf('>')) - 1 });
  }
  for (const match of source.matchAll(/(--[\w-]+)\s*:/g)) defined.add(match[1]);
  for (const match of source.matchAll(/var\((--[\w-]+)/g)) used.push({ name: match[1], at: `${file}:${lineOf(source, match.index)}` });
}
for (const file of files('src/scripts/*.ts')) {
  for (const match of (await text(file)).matchAll(/setProperty\('(--[\w-]+)'/g)) defined.add(match[1]);
}

for (const { file, css, offset } of sheets) {
  const original = css.split('\n');
  bare(css)
    .split('\n')
    .forEach((line, index) => {
      const at = `${file}:${index + 1 + offset}`;
      if (original[index].includes('raw:')) return;
      if (/@media/.test(line)) {
        for (const [, width] of line.matchAll(/width\s*(?::|[<>]=?)\s*([^)]+)\)/g)) {
          if (!widths.has(width.trim())) problems.push(`${at}  ${width.trim()} is not a breakpoint token`);
        }
        return;
      }
      // A container query asks about the sheet of paper, not the screen.
      if (/@container|@supports/.test(line)) return;
      if (/#[0-9a-f]{3,8}\b(?![^(]*\{)|\b(rgba?|hsla?|oklch)\(/i.test(line.replace(/^.*\{$/, ''))) problems.push(`${at}  a colour written by hand: ${line.trim()}`);
      for (const [value] of line.matchAll(/(?<![\w.-])\d*\.?\d+(px|rem|pt|in|ms|s)\b/g)) {
        if (parseFloat(value) !== 0) problems.push(`${at}  ${value} is not a token: ${line.trim()}`);
      }
    });
  for (const match of bare(css).matchAll(/var\((--[\w-]+)/g)) {
    if (file.endsWith('.css')) used.push({ name: match[1], at: `${file}:${lineOf(css, match.index)}` });
  }
}

for (const { name, at } of used) {
  // A name that is put together in a template ends where the variable part starts.
  if (!defined.has(name) && !name.endsWith('-')) problems.push(`${at}  ${name} is not defined`);
}

/* ---------- Result ---------- */

if (problems.length > 0) {
  console.error(problems.map((problem) => `FAIL  ${problem}`).join('\n'));
  console.error(`\n${problems.length} to fix. The rules are at the top of scripts/check-components.ts.`);
  process.exit(1);
}
console.log(`pass  ${components.length} components, each with typed props, token values and a story; ${pages.length} pages made only of components`);
