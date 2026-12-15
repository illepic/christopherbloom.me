/**
 * How a message reaches its reader. `contact.ts` knows only the `Delivery`
 * type, so another way of sending means one more function like `byEmail`.
 */
import type { Fields } from './fields';

/** Resolves once the message has been accepted for delivery. Throws if it was not. */
export type Delivery = (message: Fields) => Promise<void>;

/** The part of Cloudflare's `send_email` binding that is used here. */
export interface EmailBinding {
  send(email: {
    to: string;
    from: { email: string; name: string };
    replyTo: string;
    subject: string;
    text: string;
  }): Promise<unknown>;
}

/** Cloudflare Email Sending. The body is plain text, so nothing in a message can act as markup. */
export const byEmail =
  (binding: EmailBinding, to: string, from: string): Delivery =>
  async ({ name, email, message }) => {
    await binding.send({
      to,
      from: { email: from, name: 'Website contact form' },
      replyTo: email,
      subject: `Message from ${name}`,
      text: `From: ${name}\nEmail: ${email}\n\n${message}\n\n--\nSent with the contact form on christopherbloom.me. Reply to this email to answer.\n`,
    });
  };
