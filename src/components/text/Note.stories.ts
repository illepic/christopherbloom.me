import Note from './Note.astro';
import Text from './Text.astro';

export default { title: 'Text/Note', component: Note };

const paragraph = (text: string) => ({ component: Text, slots: { default: text } });

/** The card stops at the width of a comfortable line, however wide the page is. */
export const Default = {
  args: {
    slots: {
      default: [
        paragraph('A design token is a decision with a name on it. A component never writes a color or a size by hand. It asks for the token.'),
        paragraph('That way a change happens in one place, and light and dark are the same components with different values behind the names.'),
      ],
    },
  },
};
