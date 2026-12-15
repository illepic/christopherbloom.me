import Text from './Text.astro';

export default { title: 'Text/Text', component: Text };

const words = 'I started building websites in 2007 and I have stayed between design and engineering ever since.';

export const Body = { args: { slots: { default: words } } };

export const Lede = { args: { size: 'lede', slots: { default: words } } };

export const SmallAndMuted = { args: { size: 'small', tone: 'muted', slots: { default: words } } };

export const Mono = { args: { face: 'mono', slots: { default: words } } };
