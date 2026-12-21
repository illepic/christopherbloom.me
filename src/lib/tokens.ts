/**
 * What the tokens page shows about the tokens: pieces of the real files, the CSS that is built
 * from them, and how often the components use each one. All of it is read when the site is
 * built, so the page cannot say something the files do not.
 */
import base from '@tokens/base.tokens.json';
import builtCss from '@tokens/build/tokens.css?raw';
import { tokens, variable } from '@tokens/data';

type Group = Record<string, unknown>;
type Leaf = { $value: unknown; $description?: string };

/** The members of a group that are tokens or groups themselves, without its own `$type` and `$description`. */
const members = (group: object) => Object.entries(group).filter(([key]) => !key.startsWith('$')) as [string, Leaf][];

/** How many tokens a token file holds. */
export const countIn = (file: object): number =>
  members(file).reduce((sum, [, member]) => sum + ('$value' in member ? 1 : countIn(member)), 0);

/** The token files and the resolver file. */
export const fileCount = Object.keys(import.meta.glob('/src/tokens/*.json')).length;

/** The typefaces: the token, the name of the face, and what it is for. */
export const typefaces = members(base.font.family).map(([name, { $value, $description }]) => ({
  token: `font.family.${name}`,
  face: ($value as string[])[0],
  job: $description,
}));

type Length = { value: number; unit: string };
const written = ({ value, unit }: Length) => `${value}${unit}`;

/** The steps of space, smallest first, without the page's fluid margin. */
export const spaces = members(base.space)
  .filter(([, { $value }]) => $value)
  .map(([name, { $value }]) => ({ name: `space.${name}`, value: written($value as Length) }));

/** The widths where the layout changes, narrowest first, in px for a browser whose text is the usual 16px. */
export const breakpoints = members(base.breakpoint).map(([name, { $value, $description }]) => ({
  name,
  width: ($value as Length).value * 16,
  description: $description ?? '',
}));

/**
 * A token or a group from a token file, as JSON, inside the groups that lead to it.
 * `only` keeps some of a group's members.
 */
export function excerpt(file: object, path: string, only?: string[]) {
  const keys = path.split('.');
  let found: unknown = file;
  for (const key of keys) found = (found as Group)[key];
  if (only) found = Object.fromEntries(Object.entries(found as Group).filter(([key]) => only.includes(key)));
  return pretty(keys.reduceRight((inner, key) => ({ [key]: inner }), found));
}

/** JSON with an indent of two spaces, where a short list or group of plain values stays on one line. */
function pretty(value: unknown, depth = 0): string {
  if (value === null || typeof value !== 'object') return JSON.stringify(value);
  const isList = Array.isArray(value);
  const parts = isList
    ? value.map((item) => pretty(item, depth + 1))
    : Object.entries(value).map(([key, item]) => `${JSON.stringify(key)}: ${pretty(item, depth + 1)}`);
  const line = isList ? `[${parts.join(', ')}]` : `{ ${parts.join(', ')} }`;
  const plain = Object.values(value).every((item) => item === null || typeof item !== 'object');
  if (plain && line.length <= 48) return line;
  const indent = '  '.repeat(depth + 1);
  return `${isList ? '[' : '{'}\n${parts.map((part) => indent + part).join(',\n')}\n${'  '.repeat(depth)}${isList ? ']' : '}'}`;
}

/**
 * Every rule in a stylesheet that sets a variable, one line each, with what the rule is inside.
 * The stylesheet is the built tokens unless another is given.
 */
export function rulesThatSet(name: string, css = builtCss) {
  const open: string[] = [];
  const found: string[] = [];
  let selector = '';
  let inValue = false;
  for (const text of css.split('\n')) {
    const line = text.trim();
    if (line.endsWith('{')) {
      open.push(`${selector}${line.slice(0, -1).trim()}`);
      selector = '';
    } else if (line === '}') open.pop();
    else if (line.startsWith(`${name}:`)) found.push(`${open.join(' { ')} { ${line}${' }'.repeat(open.length)}`);
    // A selector that runs over several lines ends each one with a comma. So does a long value.
    else if (line.endsWith(',') && !inValue && !line.includes(': ')) selector += `${line} `;
    if (line.includes(': ') || inValue) inValue = !line.endsWith(';');
  }
  return found.join('\n');
}

/** The rules in a component's own styles that use a variable, as they are written there. */
export function rulesThatUse(source: string, name: string) {
  const css = source.match(/<style>\n([\s\S]*?)<\/style>/)?.[1] ?? '';
  return Array.from(css.matchAll(/^ {2}[^\s@}][^{}]*\{[^{}]*\}/gm), ([rule]) => rule.replace(/^ {2}/gm, ''))
    .filter((rule) => rule.includes(`var(${name})`))
    .join('\n\n');
}

const sources = import.meta.glob<string>(['/src/components/**/*.astro', '/src/layouts/*.astro'], {
  query: '?raw',
  import: 'default',
  eager: true,
});
const names = new Map(Object.keys(tokens).map((name) => [variable(name), name]));

/** How the components and layouts use the tokens: how often in all, in how many files, and which ones most. */
export const usage = (() => {
  const counts = new Map<string, { uses: number; files: number }>();
  let files = 0;
  for (const source of Object.values(sources)) {
    const seen = new Set<string>();
    for (const [, used] of source.matchAll(/var\((--[\w-]+)/g)) {
      const name = names.get(used);
      if (!name) continue;
      const count = counts.get(name) ?? { uses: 0, files: 0 };
      count.uses += 1;
      if (!seen.has(name)) count.files += 1;
      seen.add(name);
      counts.set(name, count);
    }
    if (seen.size > 0) files += 1;
  }
  const ranked = Array.from(counts, ([name, count]) => ({ name, ...count })).sort((a, b) => b.uses - a.uses || a.name.localeCompare(b.name));
  return { uses: ranked.reduce((sum, { uses }) => sum + uses, 0), files, of: Object.keys(sources).length, ranked };
})();
