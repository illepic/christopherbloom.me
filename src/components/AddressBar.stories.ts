import AddressBar from './AddressBar.astro';

export default {
  title: 'Components/AddressBar',
  component: AddressBar,
};

export const Short = {
  args: { href: 'https://mush.bike/', label: 'mush.bike' },
};

/** A long address is cut off with an ellipsis. It never wraps. */
export const Long = {
  args: {
    href: 'https://github.com/infinity-keys/ik-landing',
    label: 'github.com/infinity-keys/ik-landing/tree/main/web/src/components',
  },
};
