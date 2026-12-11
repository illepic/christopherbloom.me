import Masthead from './Masthead.astro';

export default {
  title: 'Patterns/Taskbar',
  component: Masthead,
  parameters: { layout: 'fullscreen' },
};

/**
 * The site header. The tray on the right holds the only scripts on the site:
 * pause animations, switch light and dark, and a clock.
 */
export const Default = {
  args: { home: '/' },
};
