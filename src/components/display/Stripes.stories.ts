import Stripes from './Stripes.astro';

export default { title: 'Display/Stripes', component: Stripes };

/** Under the heading of every section. */
export const Hatch = {};

/** At the top of the footer. */
export const Hazard = { args: { kind: 'hazard', sign: 'Always under construction' } };
