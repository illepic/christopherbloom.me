import Heading from './Heading.astro';
import WordArt from './WordArt.astro';

export default { title: 'Text/WordArt', component: WordArt, subcomponents: { Heading } };

/** Its size follows the text around it, so it belongs inside a heading. */
export const Default = { args: { text: 'put them to work.' } };
