import Chip from './Chip.astro';

export default { title: 'Display/Chip', component: Chip };

export const Default = { args: { as: 'span', slots: { default: 'Storybook' } } };

export const Starred = { args: { as: 'span', starred: true, slots: { default: 'TypeScript' } } };

export const Small = { args: { as: 'span', small: true, slots: { default: 'Design tokens' } } };
