import Card from './Card.astro';

export default { title: 'Display/Card', component: Card };

const text = 'A white box with a heavy outline.';

export const Flat = { args: { slots: { default: text } } };

/** The shadow is deeper on a desktop than on a phone. */
export const Shadow = { args: { shadow: true, slots: { default: text } } };
