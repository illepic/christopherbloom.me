import tokens from '@tokens/base.tokens.json';
import FluidDemo from './FluidDemo.astro';

export default { title: 'Tokens/FluidDemo', component: FluidDemo };

const breakpoints = Object.entries(tokens.breakpoint)
  .filter(([name]) => !name.startsWith('$'))
  .map(([name, token]) => {
    const { $value, $description } = token as { $value: { value: number }; $description: string };
    return { name, width: $value.value * 16, description: $description };
  });

/** Drag the slider. The sizes come out of the same three tokens the site uses, and the ruler marks the breakpoint tokens. */
export const Default = {
  args: {
    sizes: [
      { name: 'font.size.h1', variable: '--font-size-h1', sample: 'Design tokens', face: 'display' },
      { name: 'font.size.h2', variable: '--font-size-h2', sample: 'A section heading', face: 'display' },
      { name: 'font.size.numeral', variable: '--font-size-numeral', sample: '05', face: 'numeral' },
    ],
    gutter: { name: 'space.gutter', variable: '--space-gutter' },
    breakpoints,
  },
};
