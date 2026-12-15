/**
 * POST /api/contact: checks a message from the contact form and delivers it.
 *
 * It fails closed. With a key or a binding missing, nothing is accepted and the
 * visitor is told so. A message is reported as sent only after the delivery
 * service has accepted it. Logs name the step that failed, never who wrote or
 * what they said.
 */
import { byEmail, type EmailBinding } from './delivery';
import { check, clean, HONEYPOT, TOKEN_FIELD, type FieldErrors } from './fields';
import { page } from './page';
import { verify } from './turnstile';

/** Everything is optional here, because any of it can be missing from the Cloudflare account. */
export interface ContactEnv {
  EMAIL?: EmailBinding;
  CONTACT_LIMIT?: { limit(options: { key: string }): Promise<{ success: boolean }> };
  CONTACT_FROM?: string;
  /** Secret: where messages go. */
  CONTACT_TO?: string;
  /** Secret: from the Turnstile widget. */
  TURNSTILE_SECRET_KEY?: string;
}

/** Room for the longest message with every character percent-encoded, plus the token. */
const MAX_BYTES = 64 * 1024;

type Failure = { status: number; error: string; message: string; fields?: FieldErrors };

const notSetUp: Failure = {
  status: 503,
  error: 'not-set-up',
  message: 'Your message was not sent. The form is not working right now. Sorry about that.',
};

/** Read the body as text, giving up as soon as it passes the limit. */
async function read(request: Request): Promise<string | undefined> {
  if (Number(request.headers.get('Content-Length')) > MAX_BYTES) return undefined;
  if (!request.body) return '';
  const decoder = new TextDecoder();
  const reader = request.body.getReader();
  let text = '';
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return text + decoder.decode();
    size += value.byteLength;
    if (size > MAX_BYTES) {
      await reader.cancel();
      return undefined;
    }
    text += decoder.decode(value, { stream: true });
  }
}

export async function handleContact(request: Request, env: ContactEnv, fetcher: typeof fetch = fetch): Promise<Response> {
  // The form's script asks for JSON. A plain form post gets a small page instead.
  const wantsPage = request.headers.get('Accept')?.includes('text/html') ?? false;
  let written = '';

  const respond = (status: number, body: { ok: boolean; message: string; error?: string; fields?: FieldErrors }) => {
    const headers: Record<string, string> = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };
    if (status === 405) headers.Allow = 'POST';
    if (!wantsPage) return Response.json(body, { status, headers });
    headers['Content-Type'] = 'text/html; charset=utf-8';
    headers['Content-Security-Policy'] = "default-src 'none'; style-src 'unsafe-inline'";
    const details = [body.message, ...Object.values(body.fields ?? {})];
    return new Response(page(body.ok, details, body.ok ? '' : written), { status, headers });
  };
  const fail = ({ status, ...rest }: Failure) => respond(status, { ok: false, ...rest });

  if (request.method !== 'POST') {
    return fail({ status: 405, error: 'method', message: 'This address only takes messages from the contact form.' });
  }

  const { EMAIL, CONTACT_LIMIT, CONTACT_FROM, CONTACT_TO, TURNSTILE_SECRET_KEY } = env;
  if (!EMAIL || !CONTACT_LIMIT || !CONTACT_FROM || !CONTACT_TO || !TURNSTILE_SECRET_KEY) {
    const needed = { EMAIL, CONTACT_LIMIT, CONTACT_FROM, CONTACT_TO, TURNSTILE_SECRET_KEY };
    const missing = Object.entries(needed).filter(([, value]) => !value);
    console.error(`contact: not set up, missing ${missing.map(([name]) => name).join(', ')}`);
    return fail(notSetUp);
  }

  // Browsers name the page a post comes from. Only this site's own pages may send one.
  const url = new URL(request.url);
  if (request.headers.get('Origin') !== url.origin) {
    return fail({ status: 403, error: 'origin', message: 'Your message was not sent. Please use the form on this site.' });
  }

  try {
    const visitor = request.headers.get('CF-Connecting-IP') ?? 'unknown';
    const { success } = await CONTACT_LIMIT.limit({ key: visitor });
    if (!success) {
      return fail({
        status: 429,
        error: 'rate-limit',
        message: 'Your message was not sent, because there were too many tries in a row. Please wait a minute and try again.',
      });
    }
  } catch {
    console.error('contact: the rate limiter did not answer');
    return fail({
      status: 503,
      error: 'unavailable',
      message: 'Your message was not sent. Something went wrong on this side. Please try again in a few minutes.',
    });
  }

  if (!request.headers.get('Content-Type')?.toLowerCase().startsWith('application/x-www-form-urlencoded')) {
    return fail({ status: 415, error: 'content-type', message: 'Your message was not sent. Please use the form on this site.' });
  }
  const body = await read(request);
  if (body === undefined) {
    return fail({ status: 413, error: 'too-large', message: 'Your message was not sent, because it is too long. Please shorten it and try again.' });
  }

  const form = new URLSearchParams(body);
  const value = (name: string) => form.get(name) ?? '';
  const fields = clean({ name: value('name'), email: value('email'), message: value('message') });
  written = fields.message;

  // Software can fill in the hidden field for a real person, so this never pretends to have worked.
  if (value(HONEYPOT)) {
    return fail({
      status: 400,
      error: 'honeypot',
      message:
        'Your message was not sent, because a hidden field meant for robots was filled in. Please copy your message, reload the page and try again without autofill.',
    });
  }

  const errors = check(fields);
  if (Object.keys(errors).length > 0) {
    return fail({ status: 422, error: 'fields', message: 'Your message was not sent yet. Please check the form.', fields: errors });
  }

  const verdict = await verify(value(TOKEN_FIELD), TURNSTILE_SECRET_KEY, url.hostname, fetcher);
  if (verdict === 'misconfigured') {
    console.error('contact: TURNSTILE_SECRET_KEY is wrong, or is a test key on a public address');
    return fail(notSetUp);
  }
  if (verdict === 'unavailable') {
    console.error('contact: Turnstile did not answer');
    return fail({
      status: 503,
      error: 'verification-unavailable',
      message: 'Your message was not sent, because the robot check did not answer. Please try again in a few minutes.',
    });
  }
  if (verdict === 'refused') {
    return fail({
      status: 403,
      error: 'verification',
      message: wantsPage
        ? 'Your message was not sent, because the robot check was not completed. The check needs JavaScript. Please go back, reload the page and try again.'
        : 'Your message was not sent, because the robot check did not pass. It has started again, so please give it another try.',
    });
  }

  try {
    await byEmail(EMAIL, CONTACT_TO, CONTACT_FROM)(fields);
  } catch (error) {
    // Only the code is logged: the text of an error can hold an address.
    const code = (error as { code?: unknown } | null)?.code;
    console.error(`contact: delivery failed, ${typeof code === 'string' && /^E_[A-Z_]+$/.test(code) ? code : 'no code'}`);
    return fail({
      status: 502,
      error: 'delivery',
      message: 'Your message was not sent. The mail service would not take it. Please try again in a few minutes.',
    });
  }

  return respond(200, { ok: true, message: 'Thanks for writing. Your message is on its way to my inbox.' });
}
