import Chips from './Chips.astro';

export default {
  title: 'Components/Chips',
  component: Chips,
};

const items = ['React', 'TanStack Start', 'TanStack Query', 'Tailwind CSS', 'XState', 'Next.js', 'shadcn/ui', 'Astro', 'Vite'];

export const Plain = {
  args: { items },
};

/** Starred chips move to the front, whatever order the list is in. */
export const Starred = {
  args: { items, starred: ['XState', 'React', 'TanStack Start'] },
};
