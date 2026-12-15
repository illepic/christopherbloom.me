import Sticker from './Sticker.astro';

export default { title: 'Display/Sticker', component: Sticker };

/** It stops flashing when animations are paused. */
export const Default = { args: { text: 'New!' } };
