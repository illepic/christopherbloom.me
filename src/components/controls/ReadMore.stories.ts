import Text from '@components/text/Text.astro';
import ReadMore from './ReadMore.astro';

export default { title: 'Controls/ReadMore', component: ReadMore };

/** In a narrow window the paragraphs wait behind the button. */
export const Default = {
  args: {
    about: 'Mush',
    slots: {
      default: [
        { component: Text, slots: { default: 'It started in 2025 as an app called Shuttle, on Next.js, tRPC and Prisma.' } },
        { component: Text, slots: { default: 'I wrote most of the first month of the rebuild by hand.' } },
      ],
    },
  },
};
