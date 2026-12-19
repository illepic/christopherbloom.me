import { ticker } from '../../stories/examples/home';
import Ticker from './Ticker.astro';

export default { title: 'Display/Ticker', component: Ticker, parameters: { layout: 'fullscreen' } };

/** The marquee on the home page. It scrolls unless the visitor has paused animations or asked their system for less motion. */
export const Default = { args: { words: ticker } };

/** A short list spreads out to fill the width, so the loop never shows a gap. */
export const ShortList = { args: { words: ticker.slice(0, 3) } };
