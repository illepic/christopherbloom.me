/**
 * The choices a component's props may offer, read from the tokens. Asking for a
 * space or a size that is not in tokens.json is a type error.
 */
import type tokens from './tokens.json';

type Names<Group> = Exclude<keyof Group, `$${string}`> & string;

export type Space = Names<typeof tokens.space>;
export type FontSize = Names<typeof tokens.font.size>;

/** The four fills. A component takes one as `tone` and writes it to `data-tone`; `css.ts` does the rest. */
export const TONES = ['purple', 'teal', 'pink', 'yellow'] as const;
export type Tone = (typeof TONES)[number];

/** The tone for the nth item in a list, so neighbours differ. */
export const toneAt = (index: number): Tone => TONES[index % TONES.length];

/** A space token as a CSS value. */
export const space = (step: Space) => `var(--space-${step})`;
