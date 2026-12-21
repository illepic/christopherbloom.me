import Specimen from './Specimen.astro';

export default { title: 'Tokens/Specimen', component: Specimen };

export const Display = { args: { as: 'div', token: 'font.family.display', face: 'Dela Gothic One', job: 'Headlines: a heavy poster face' } };

export const Script = { args: { as: 'div', token: 'font.family.script', face: 'Knewave', job: 'The brush: one phrase at a time' } };

/** A typeface whose token has no description. */
export const WithoutJob = { args: { as: 'div', token: 'font.family.body', face: 'Space Grotesk' } };
