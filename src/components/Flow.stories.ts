import Flow from './Flow.astro';

export default {
  title: 'Components/Flow',
  component: Flow,
};

export const Pipeline = {
  args: { steps: ['Figma Variables', 'validate', 'collections + modes', 'CSS · SCSS · Less'] },
};

export const Numbers = {
  args: { steps: ['240 s', '60 s', '5 s'], label: 'Build time, before and after' },
};
