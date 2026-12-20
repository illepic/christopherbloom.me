import ReadMore from '@components/controls/ReadMore.astro';
import Text from '@components/text/Text.astro';
import { projects } from '@stories/examples/work';
import ProjectCard from './ProjectCard.astro';

export default { title: 'Patterns/ProjectCard', component: ProjectCard, subcomponents: { ReadMore } };

const [mush, addons] = projects;
const paragraph = (text: string) => ({ component: Text, slots: { default: text } });

/** The first paragraph is always shown. On a phone the rest waits behind a button. */
const words = ({ name, text: [first, ...rest] }: (typeof projects)[number]) => [
  paragraph(first),
  { component: ReadMore, props: { about: name }, slots: { default: rest.map(paragraph) } },
];

/** A featured card fills its row of the grid. On a wide screen the stack moves into a panel beside the text. */
export const Featured = { args: { project: mush, file: 'mush.exe', tone: 'pink', slots: { default: words(mush) } } };

/** Without a picture, in half a row. */
export const Compact = {
  args: {
    project: { ...addons, featured: false },
    file: 'world_of_warcraft_addons.exe',
    tone: 'purple',
    slots: { default: words(addons) },
  },
};
