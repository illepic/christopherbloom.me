import Stats from './Stats.astro';
import { hero } from '../data/site';

export default {
  title: 'Components/Stats',
  component: Stats,
};

export const Four = {
  args: { items: hero.stats },
};

export const Two = {
  args: { items: hero.stats.slice(0, 2) },
};
