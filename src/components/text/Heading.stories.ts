import Heading from './Heading.astro';

export default { title: 'Text/Heading', component: Heading };

export const One = { args: { level: 1, slots: { default: 'Design systems' } } };

export const Two = { args: { level: 2, slots: { default: 'Selected work' } } };

export const Three = { args: { level: 3, slots: { default: "Knapsack's design-token engine" } } };

/** The body face in bold, for a heading inside some text. */
export const Four = { args: { level: 4, slots: { default: 'Technical leadership' } } };

/** The level is for the outline of the page. The size can be another one. */
export const SizeApart = { args: { level: 2, size: 'h3', slots: { default: 'A level 2 heading at the size of a level 3' } } };
