import Card from '@components/display/Card.astro';
import Grid from './Grid.astro';

export default { title: 'Layout/Grid', component: Grid };

const cards = (count: number) =>
  Array.from({ length: count }, (_, index) => ({ component: Card, slots: { default: `Item ${index + 1}` } }));

export const TwoColumns = { args: { slots: { default: cards(4) } } };

export const ThreeColumns = { args: { columns: 3, phoneColumns: 2, slots: { default: cards(6) } } };

/** With an odd number of items, the first one fills its row. */
export const FillFirst = { args: { fillFirst: true, slots: { default: cards(5) } } };
