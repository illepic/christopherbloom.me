import Term from './Term.astro';

export default { title: 'Text/Term', component: Term };

/** It takes the size of the sentence it is in. */
export const Default = { args: { slots: { default: 'color.surface' } } };
