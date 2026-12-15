/**
 * What the contact form asks for and what it accepts. The browser and the
 * Worker share this file, so both apply the same rules in the same words.
 */
export const LIMITS = { name: 100, email: 254, message: 5000 } as const;

/** A field people never see. Only a robot filling in everything gives it a value. */
export const HONEYPOT = 'fax';

/** Where the Turnstile token travels in the form post. */
export const TOKEN_FIELD = 'cf-turnstile-response';

/** Names this form to Turnstile, so a token from any other form is refused. */
export const TURNSTILE_ACTION = 'contact';

export type Fields = { name: string; email: string; message: string };
export type FieldErrors = Partial<Record<keyof Fields, string>>;

// A line break in a name or an address could start a new email header.
const controlCharacters = /[\p{Cc}\p{Zl}\p{Zp}]/u;

// The pattern browsers use for <input type="email">, plus a dot in the domain.
const label = '[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?';
const emailAddress = new RegExp(`^[a-z0-9.!#$%&'*+/=?^_\`{|}~-]+@${label}(?:\\.${label})+$`, 'i');

const count = (value: number) => value.toLocaleString('en-US');

/** Trim the fields and give every line break in the message the same form. */
export const clean = (fields: Fields): Fields => ({
  name: fields.name.trim(),
  email: fields.email.trim(),
  message: fields.message.replace(/\r\n?/g, '\n').trim(),
});

/** Check cleaned fields. No keys in the result means all is well. */
export function check({ name, email, message }: Fields): FieldErrors {
  const errors: FieldErrors = {};

  if (!name) errors.name = 'Please add your name.';
  else if (name.length > LIMITS.name) errors.name = `Please keep your name under ${LIMITS.name} characters.`;
  else if (controlCharacters.test(name)) errors.name = 'Please write your name on one line.';

  if (!email) errors.email = 'Please add your email address, so I can reply.';
  else if (email.length > LIMITS.email || !emailAddress.test(email)) {
    errors.email = 'That email address does not look right. It should look like name@example.com.';
  }

  if (!message) errors.message = 'Please write a message.';
  else if (message.length > LIMITS.message) {
    errors.message = `Please shorten your message to ${count(LIMITS.message)} characters. It has ${count(message.length)}.`;
  }

  return errors;
}
