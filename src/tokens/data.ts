/** The built tokens as data, for the places a page shows them: the strip of colors in the footer, the tokens page, and a count. */
import { resolver, type Tokens } from './build/tokens.js';

/** The themes, in the order they are shown. The resolver file names them. */
export const THEMES = ['light', 'dark', 'paper'] as const;
export type Theme = (typeof THEMES)[number];

const [light, dark, paper] = THEMES.map((theme) => resolver.apply({ theme }));

type ColorName = Extract<keyof Tokens, `color.${string}`>;
const colors = Object.keys(light).filter((name): name is ColorName => name.startsWith('color.'));

/** The CSS variable of a token: `color.surface` is `--color-surface`. */
export const variable = (name: string) => `--${name.replaceAll('.', '-')}`;

/** Every token by name, with the light colors. */
export const tokens = light;

/** How many tokens there are. A color counts once, however many themes give it a value. */
export const tokenCount = Object.keys(light).length;

/** A color token and its value in each theme. */
export type Swatch = { name: string; description?: string } & Record<Theme, string>;

export const swatches: Swatch[] = colors.map((name) => ({
  name,
  light: light[name].$value.hex ?? '',
  dark: dark[name].$value.hex ?? '',
  paper: paper[name].$value.hex ?? '',
  description: light[name].$description,
}));
