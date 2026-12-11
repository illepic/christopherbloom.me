import Counter from './Counter.astro';

export default {
  title: 'Components/Counter',
  component: Counter,
};

export const Days = {
  args: { value: 7284, label: 'days on the web, counting from 2007' },
};

/** Short numbers are padded with zeros to six digits. */
export const Padded = {
  args: { value: 42, label: 'cups of coffee' },
};
