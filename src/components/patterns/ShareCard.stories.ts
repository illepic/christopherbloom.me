import { shareCard } from '../../stories/examples/home';
import ShareCard from './ShareCard.astro';

/** Seen in full at 800 by 420, the size `bun run share` draws it at. */
export default { title: 'Patterns/ShareCard', component: ShareCard, parameters: { layout: 'fullscreen' } };

export const Default = { args: shareCard };
