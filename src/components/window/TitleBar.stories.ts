import IconButton from '@components/controls/IconButton.astro';
import TitleBar from './TitleBar.astro';

/** The tone comes from the window around it. On its own it has none, so see the colours in the Window stories. */
export default { title: 'Windows/TitleBar', component: TitleBar };

export const Default = {
  args: {
    title: 'about_me.html',
    icon: true,
    slots: { controls: { component: IconButton, props: { variant: 'raised', glyph: 'close', label: 'Close' } } },
  },
};
