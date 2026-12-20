import Card from '@components/display/Card.astro';
import Stack from './Stack.astro';

export default { title: 'Layout/Stack', component: Stack };

const cards = ['First', 'Second', 'Third'].map((text) => ({ component: Card, slots: { default: text } }));

/** `gap` takes the name of a space token. Anything else is a type error. */
export const Default = { args: { gap: '4', slots: { default: cards } } };

export const Close = { args: { gap: '2', slots: { default: cards } } };
