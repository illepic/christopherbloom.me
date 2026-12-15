import { swatches } from '../../tokens/css';
import Swatches from './Swatches.astro';

export default { title: 'Display/Swatches', component: Swatches };

/** The strip in the site's footer. Switch the theme to see every colour change. */
export const Default = { args: { items: swatches } };
