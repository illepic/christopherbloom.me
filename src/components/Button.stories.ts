import Button from './Button.astro';

export default {
  title: 'Components/Button',
  component: Button,
};

export const Yellow = {
  args: { href: '#', slots: { default: 'Résumé' } },
};

/** Teal marks the main action when two buttons sit side by side. */
export const Teal = {
  args: { href: '#', tone: 'teal', slots: { default: 'See the work' } },
};
