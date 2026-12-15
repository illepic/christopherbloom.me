import { defineMain } from '@storybook-astro/framework/node';

export default defineMain({
  // The sidebar follows this order: the welcome page, the tokens, then components and patterns.
  stories: ['../src/stories/*.mdx', '../src/stories/*.stories.ts', '../src/components/**/*.stories.ts'],
  addons: ['@storybook/addon-a11y', '@storybook/addon-docs'],
  framework: '@storybook-astro/framework',
  core: { disableTelemetry: true },
});
