import FilterButton from './FilterButton.astro';

export default { title: 'Controls/FilterButton', component: FilterButton };

/** In the filter window of the work page. */
export const Default = { args: { group: 'area', value: 'agents', label: 'AI agents' } };

/** On a card, where pressing a technology shows everything else that used it. */
export const Small = { args: { group: 'tech', value: 'react', label: 'React', small: true } };
