import Chips from '@components/display/Chips.astro';
import Sidebar from './Sidebar.astro';

export default { title: 'Layout/Sidebar', component: Sidebar };

const text =
  '<p>From 60rem up, the panel sits beside the text. Below that it drops underneath and loses its frame. Make the window narrower to see it move.</p>';

export const WithPanel = {
  args: { slots: { default: text, aside: { component: Chips, props: { items: ['React', 'Effect', 'Bun'], small: true } } } },
};

export const TextOnly = { args: { slots: { default: text } } };
