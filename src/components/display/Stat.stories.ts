import { facts } from '../../stories/examples/home';
import { TONES } from '../../tokens/types';
import Stat from './Stat.astro';

export default {
  title: 'Display/Stat',
  component: Stat,
  argTypes: { tone: { control: 'select', options: TONES } },
};

const tile = (index: number, tone: (typeof TONES)[number]) => ({ args: { as: 'div', ...facts[index], tone } });

export const Teal = tile(0, 'teal');
export const Pink = tile(1, 'pink');
export const Yellow = tile(2, 'yellow');
export const Purple = tile(3, 'purple');
