import ErrorMessage from './ErrorMessage.astro';

export default { title: 'Patterns/ErrorMessage', component: ErrorMessage };

export const NotFound = {
  args: { code: '404', text: 'There is no page at this address.', action: { label: 'Go to the home page', href: '/' } },
};
