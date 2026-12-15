import Label from './Label.astro';

export default { title: 'Text/Label', component: Label };

export const Muted = { args: { slots: { default: 'Knapsack · 2024' } } };

export const Accent = { args: { tone: 'accent', slots: { default: 'Built with' } } };

/** The pixel face, for the desktop itself: buttons, the clock and the hazard tape. */
export const Pixel = { args: { tone: 'ink', face: 'pixel', slots: { default: 'Details' } } };
