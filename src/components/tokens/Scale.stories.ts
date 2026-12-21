import tokens from '@tokens/base.tokens.json';
import Scale from './Scale.astro';

export default { title: 'Tokens/Scale', component: Scale };

const steps = ['1', '2', '3', '4', '5', '6', '7', '8', '9'] as const;

/** The nine steps of space. */
export const Space = {
  args: {
    label: 'The steps of space',
    items: steps.map((step) => ({ name: `space.${step}`, value: `${tokens.space[step].$value.value}${tokens.space[step].$value.unit}` })),
  },
};
