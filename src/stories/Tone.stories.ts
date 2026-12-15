import Grid from '../components/layout/Grid.astro';
import Window from '../components/window/Window.astro';
import { TONES } from '../tokens/types';

/**
 * A component takes a `tone` and writes it to `data-tone`. The token stylesheet then sets its fill,
 * the text colour that can be read on that fill, and both edges of its bevel. Components never pick
 * those colours themselves.
 */
export default { title: 'Foundations/Tones', component: Grid, tags: ['!autodocs'] };

export const Four = {
  args: {
    gap: '5',
    slots: {
      default: TONES.map((tone) => ({
        component: Window,
        props: { title: `${tone}.exe`, tone },
        slots: { default: `tone="${tone}"` },
      })),
    },
  },
};
