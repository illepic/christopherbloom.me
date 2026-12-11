import Ticker from './Ticker.astro';
import { ticker } from '../data/site';

export default {
  title: 'Components/Ticker',
  component: Ticker,
  parameters: { layout: 'fullscreen' },
};

/** It scrolls unless the visitor has paused animations or asked their system for less motion. */
export const Default = {
  args: { words: ticker },
};
