import Section from './Section.astro';

export default {
  title: 'Components/Section',
  component: Section,
};

export const Default = {
  args: {
    number: '03',
    title: 'Selected work',
    id: 'work',
    slots: { default: '<p>The section holds whatever comes next: windows, cards or a timeline.</p>' },
  },
};
