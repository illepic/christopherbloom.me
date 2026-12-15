import IconButton from './IconButton.astro';

export default { title: 'Controls/IconButton', component: IconButton };

/** On the tray. */
export const Flat = { args: { label: 'Switch between light and dark', glyph: 'sun' } };

/** On a title bar. */
export const Raised = { args: { variant: 'raised', label: 'Close', glyph: 'close' } };

/** A button that stays pressed can have a second picture. */
export const Pressed = {
  args: { label: 'Pause animations', glyph: 'pause', glyphOn: 'play', 'aria-pressed': 'true' },
};
