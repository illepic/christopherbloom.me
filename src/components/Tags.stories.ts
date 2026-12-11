import Tags from './Tags.astro';

export default {
  title: 'Components/Tags',
  component: Tags,
};

export const Default = {
  args: { items: ['TypeScript', 'Design tokens', 'Tokens Studio', 'GraphQL'], label: 'Technologies' },
};

export const Wrapping = {
  args: {
    items: ['TanStack Start', 'Effect', 'Elysia', 'Bun', 'React', 'Drizzle', 'PostgreSQL', 'Better Auth', 'Discord API', 'Tailwind CSS'],
    label: 'Technologies',
  },
};
