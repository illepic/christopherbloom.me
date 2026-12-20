import Button from '@components/controls/Button.astro';
import Section from './Section.astro';

export default { title: 'Layout/Section', component: Section };

export const Default = {
  args: {
    number: '03',
    title: 'Selected work',
    id: 'work',
    slots: { default: '<p>The section holds whatever comes next: windows, cards or a timeline.</p>' },
  },
};

/** The button moves under the heading on a narrow screen. */
export const WithAction = {
  args: {
    ...Default.args,
    slots: {
      ...Default.args.slots,
      action: { component: Button, props: { href: '#', tone: 'teal' }, slots: { default: 'See all my work' } },
    },
  },
};
