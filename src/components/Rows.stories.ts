import Rows from './Rows.astro';
import { cases } from '../data/site';

export default {
  title: 'Components/Rows',
  component: Rows,
};

export const Default = {
  args: { items: cases[0].rows },
};

export const Loose = {
  args: { items: cases[0].rows, loose: true },
};
