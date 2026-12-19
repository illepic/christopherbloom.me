import { badges } from '../../stories/examples/home';
import { swatches } from '../../tokens/css';
import HomePageCorner from './HomePageCorner.astro';
import SiteFooter from './SiteFooter.astro';

export default {
  title: 'Footer/SiteFooter',
  component: SiteFooter,
  subcomponents: { HomePageCorner },
  parameters: { layout: 'fullscreen' },
};

/** Hazard tape, a corner of the web as it was in 1997, and the design tokens the site is built from. */
export const Default = {
  args: {
    sign: 'Always under construction',
    corner: {
      title: 'Thanks for visiting my home page!',
      counter: { value: 10210, label: 'days since I made my first webpage in 1999' },
      links: [
        { label: 'Top', href: '#' },
        { label: 'Work', href: '#' },
        { label: 'Résumé', href: '#' },
      ],
      badges,
      note: 'Best viewed with any browser, at any size.',
    },
    swatches,
    slots: { default: 'Built with Astro.' },
  },
};
