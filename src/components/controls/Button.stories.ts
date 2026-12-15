import Button from './Button.astro';

export default { title: 'Controls/Button', component: Button };

export const Yellow = { args: { href: '#', slots: { default: 'Résumé' } } };

/** Teal marks the main action when two buttons sit side by side. */
export const Teal = { args: { href: '#', tone: 'teal', slots: { default: 'See the work' } } };

/** Without an `href` it is a real button, for a form. */
export const Submit = { args: { tone: 'teal', type: 'submit', slots: { default: 'Send' } } };

/** While it waits for an answer it keeps its place and its focus. */
export const Waiting = { args: { tone: 'teal', type: 'submit', 'aria-disabled': 'true', slots: { default: 'Send' } } };
