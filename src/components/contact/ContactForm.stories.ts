import ContactForm from './ContactForm.astro';

/** Cloudflare's published test key. Its widget always passes. */
const siteKey = '1x00000000000000000000AA';

const values = {
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  message: 'Hello! I enjoyed the part about design tokens. Which tool would you start with today?',
};

/**
 * The contact form. It needs a Turnstile site key, and renders nothing without
 * one. The robot check loads when someone first uses the form. Storybook has no
 * server behind it, so a message sent from here ends in the error message.
 */
export default { title: 'Contact/ContactForm', component: ContactForm };

export const Empty = { args: { id: 'empty', siteKey } };

/** Each error sits under its field and is tied to it for assistive technology. */
export const FieldErrors = {
  args: {
    id: 'field-errors',
    siteKey,
    values: { name: 'Ada Lovelace', email: 'ada@example' },
    errors: {
      email: 'That email address does not look right. It should look like name@example.com.',
      message: 'Please write a message.',
    },
  },
};

/** The button keeps its place and its focus, and ignores more presses. */
export const Sending = { args: { id: 'sending', siteKey, values, state: 'sending' } };

/** The message did not go out. The visitor is told, and their text stays in the form. */
export const NotSent = {
  args: {
    id: 'not-sent',
    siteKey,
    values,
    problem: 'Your message was not sent. The mail service would not take it. Please try again in a few minutes.',
  },
};

/** The thank-you takes the place of the form. */
export const Sent = { args: { id: 'sent', siteKey, state: 'sent' } };
