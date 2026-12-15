import Glyph from './Glyph.astro';

/** The drawings for window buttons, title bars and the tray. They are decorative, so the button around one carries the name. */
export default { title: 'Display/Glyph', component: Glyph };

export const Minimize = { args: { name: 'minimize', size: 'large' } };

export const Maximize = { args: { name: 'maximize', size: 'large' } };

export const Restore = { args: { name: 'restore', size: 'large' } };

export const Unroll = { args: { name: 'unroll', size: 'large' } };

export const Close = { args: { name: 'close', size: 'large' } };

export const File = { args: { name: 'file', size: 'large' } };

export const Bin = { args: { name: 'bin', size: 'large' } };

export const Pause = { args: { name: 'pause', size: 'large' } };

export const Play = { args: { name: 'play', size: 'large' } };

export const Sun = { args: { name: 'sun', size: 'large' } };
