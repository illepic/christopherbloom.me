import { cases } from '../../stories/examples/work';
import Chips from './Chips.astro';
import Row from './Row.astro';
import Rows from './Rows.astro';

export default { title: 'Display/Rows', component: Rows, subcomponents: { Row } };

export const Default = { args: { items: cases[1].rows } };

export const Loose = { args: { items: cases[1].rows, loose: true } };

/** A Row can hold anything. */
export const WithChips = {
  args: {
    loose: true,
    slots: {
      default: [
        { component: Row, props: { label: 'Front end' }, slots: { default: { component: Chips, props: { items: ['React', 'XState'] } } } },
        { component: Row, props: { label: 'Back end' }, slots: { default: { component: Chips, props: { items: ['Effect', 'Elysia'] } } } },
      ],
    },
  },
};
