import tokens from './tokens.json';

type Leaf = { $value: string; $description?: string };
type Group = { [key: string]: Leaf | Group | string };

const isLeaf = (node: unknown): node is Leaf =>
  typeof node === 'object' && node !== null && '$value' in node;

/** Flatten a token group into `[name, value]` pairs, skipping `$`-prefixed metadata. */
function flatten(group: Group, prefix: string[]): [string, string][] {
  return Object.entries(group).flatMap(([key, node]) => {
    if (key.startsWith('$') || typeof node === 'string') return [];
    if (isLeaf(node)) return [[[...prefix, key].join('-'), node.$value] as [string, string]];
    return flatten(node, [...prefix, key]);
  });
}

const declarations = (pairs: [string, string][]) =>
  pairs.map(([name, value]) => `--${name}:${value};`).join('');

const { color, ...rest } = tokens as unknown as { color: { light: Group; dark: Group } } & Group;

const hex = (group: Group, key: string) => (group[key] as Leaf).$value;

/** An SVG tile as a CSS image. Built here so that its colours stay tokens. */
const tile = (size: number, body: string) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${body}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
};

/** Light wallpaper: paper-cup confetti, faint enough to read over. */
const confetti = (c: Group) =>
  tile(
    260,
    `<g fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.2">` +
      `<path d="M22 44 q10 -16 20 0 t20 0 t20 0" stroke="${hex(c, 'teal')}" stroke-width="6"/>` +
      `<path d="M156 168 l9 -16 l9 16 l9 -16 l9 16 l9 -16" stroke="${hex(c, 'purple')}" stroke-width="3.5"/>` +
      `<path d="M188 34 l15 26 h-30 z" stroke="${hex(c, 'pink')}" stroke-width="4"/>` +
      `<path d="M112 98 h14 M119 91 v14" stroke="${hex(c, 'ink')}" stroke-width="3"/>` +
      `<circle cx="58" cy="184" r="9" fill="${hex(c, 'yellow')}" stroke="${hex(c, 'ink')}" stroke-width="2.5"/>` +
      `<path d="M226 222 q8 -12 16 0 t16 0" stroke="${hex(c, 'teal')}" stroke-width="4"/>` +
      `<g fill="${hex(c, 'ink')}" stroke="none"><circle cx="30" cy="118" r="2.5"/><circle cx="42" cy="118" r="2.5"/><circle cx="36" cy="128" r="2.5"/></g>` +
      `</g>`,
  );

/** Dark wallpaper: a tiled starfield, as seen behind a great many home pages. */
const starfield = (c: Group) => {
  const stars: [number, number, number, string, number][] = [
    [18, 26, 3, 'ink', 0.9],
    [96, 14, 2, 'teal', 0.8],
    [178, 40, 2, 'ink', 0.6],
    [236, 22, 3, 'yellow', 0.9],
    [54, 92, 2, 'pink', 0.8],
    [132, 108, 3, 'ink', 0.7],
    [214, 120, 2, 'teal', 0.7],
    [26, 170, 2, 'yellow', 0.7],
    [88, 206, 3, 'ink', 0.8],
    [160, 186, 2, 'pink', 0.7],
    [232, 214, 2, 'ink', 0.6],
    [118, 244, 2, 'teal', 0.6],
  ];
  return tile(
    260,
    stars
      .map(([x, y, size, key, opacity]) => `<rect x="${x}" y="${y}" width="${size}" height="${size}" fill="${hex(c, key)}" opacity="${opacity}"/>`)
      .join('') +
      `<path d="M196 76 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3 z" fill="${hex(c, 'yellow')}" opacity="0.5"/>`,
  );
};

const light = declarations(flatten(color.light, ['color'])) + `--pattern-page:${confetti(color.light)};`;
const dark = declarations(flatten(color.dark, ['color'])) + `--pattern-page:${starfield(color.dark)};`;
const base = declarations(flatten(rest, []));

/**
 * The stylesheet every page and every PDF starts from.
 * Dark values apply when the visitor prefers dark, unless they chose light.
 * Print always uses the light values.
 */
export const tokensCss = [
  `:root{${base}${light}color-scheme:light dark;}`,
  `@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){${dark}}}`,
  `:root[data-theme="dark"]{${dark}}`,
  `@media print{:root,:root[data-theme="dark"]{${light}}}`,
].join('');

export type Swatch = { name: string; light: string; dark: string; description?: string };

/** Colour tokens as data, for the token strip in the footer. */
export const swatches: Swatch[] = Object.entries(color.light)
  .filter(([key]) => !key.startsWith('$'))
  .map(([key, node]) => ({
    name: `color.${key}`,
    light: (node as Leaf).$value,
    dark: ((color.dark as Group)[key] as Leaf).$value,
    description: (node as Leaf).$description,
  }));

export const tokenCount =
  flatten(color.light, []).length + flatten(color.dark, []).length + flatten(rest, []).length;
