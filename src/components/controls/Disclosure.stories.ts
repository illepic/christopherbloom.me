import Disclosure from './Disclosure.astro';

export default { title: 'Controls/Disclosure', component: Disclosure };

const text = '<p>It opens with a click, with Enter or with Space, and it needs no script.</p>';

export const Default = { args: { label: 'details', slots: { default: text } } };

/** On a desktop the button goes away and the content is simply there. */
export const OpenOnDesktop = { args: { label: 'Read more', openOnDesktop: true, slots: { default: text } } };
