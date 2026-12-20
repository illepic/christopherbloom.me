import Button from '@components/controls/Button.astro';
import { hero } from '@stories/examples/home';
import Hero from './Hero.astro';

export default { title: 'Patterns/Hero', component: Hero };

export const Default = {
  args: {
    ...hero,
    slots: { default: { component: Button, props: { href: '#', tone: 'teal' }, slots: { default: 'See the work' } } },
  },
};
