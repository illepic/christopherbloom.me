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

const light = declarations(flatten(color.light, ['color']));
const dark = declarations(flatten(color.dark, ['color']));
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
