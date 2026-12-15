import TextField from './TextField.astro';

export default { title: 'Contact/TextField', component: TextField };

export const Line = { args: { id: 'line', name: 'name', label: 'Your name' } };

export const Box = { args: { id: 'box', name: 'message', label: 'Your message', rows: 4 } };

/** The outline and the mark say it is wrong, so the error does not depend on colour. */
export const WithError = {
  args: {
    id: 'wrong',
    name: 'email',
    label: 'Your email',
    type: 'email',
    value: 'ada@example',
    error: 'That email address does not look right. It should look like name@example.com.',
  },
};
