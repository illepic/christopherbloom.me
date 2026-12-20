/** The built tokens as data, for the places a page shows them: the strip of colors in the footer, and a count. */
import { resolver, type Tokens } from './build/tokens.js';

const light = resolver.apply({ theme: 'light', surface: 'screen' });
const dark = resolver.apply({ theme: 'dark', surface: 'screen' });

type ColorName = Extract<keyof Tokens, `color.${string}`>;
const colors = Object.keys(light).filter((name): name is ColorName => name.startsWith('color.'));

/** How many tokens there are. A color counts once, however many themes give it a value. */
export const tokenCount = Object.keys(light).length;

export type Swatch = { name: string; light: string; dark: string; description?: string };

export const swatches: Swatch[] = colors.map((name) => ({
  name,
  light: light[name].$value.hex ?? '',
  dark: dark[name].$value.hex ?? '',
  description: light[name].$description,
}));
