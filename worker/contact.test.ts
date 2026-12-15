import { afterEach, beforeEach, describe, expect, spyOn, test } from 'bun:test';
import { handleContact, type ContactEnv } from './contact';
import { check, clean, HONEYPOT, LIMITS, TOKEN_FIELD } from './fields';
import worker from './index';

const SITE = 'https://site.example';
const SECRET = 'a-real-looking-secret';
const good = { name: 'Ada', email: 'ada@example.com', message: 'Hello there', [TOKEN_FIELD]: 'token' };

type Sent = { to: string; from: { email: string; name: string }; replyTo: string; subject: string; text: string };

/** A Worker environment that records what it sends. */
function setUp(overrides: Partial<ContactEnv> = {}) {
  const sent: Sent[] = [];
  const keys: string[] = [];
  const env: ContactEnv = {
    EMAIL: { send: async (email) => void sent.push(email) },
    CONTACT_LIMIT: {
      limit: async ({ key }) => {
        keys.push(key);
        return { success: true };
      },
    },
    CONTACT_FROM: 'form@site.example',
    CONTACT_TO: 'owner@example.com',
    TURNSTILE_SECRET_KEY: SECRET,
    ...overrides,
  };
  return { env, sent, keys };
}

/** Stands in for Cloudflare's siteverify. */
function turnstile(answer: unknown = { success: true, hostname: 'site.example', action: 'contact' }) {
  const calls: { secret: string; response: string }[] = [];
  const fetcher = (async (_url: string, init: RequestInit) => {
    calls.push(JSON.parse(String(init.body)));
    if (answer instanceof Error) throw answer;
    return Response.json(answer);
  }) as unknown as typeof fetch;
  return { fetcher, calls };
}

function post(body: Record<string, string> | string = good, headers: Record<string, string> = {}, site = SITE) {
  return new Request(`${site}/api/contact`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      Origin: site,
      'Content-Type': 'application/x-www-form-urlencoded',
      'CF-Connecting-IP': '192.0.2.1',
      ...headers,
    },
    body: typeof body === 'string' ? body : new URLSearchParams(body).toString(),
  });
}

let logged: string[] = [];
let logs: { mockRestore(): void }[] = [];
beforeEach(() => {
  logged = [];
  logs = (['error', 'warn', 'log', 'info'] as const).map((level) =>
    spyOn(console, level).mockImplementation((...args: unknown[]) => void logged.push(args.join(' '))),
  );
});
afterEach(() => logs.forEach((log) => log.mockRestore()));

describe('a good message', () => {
  test('is verified, then delivered as plain text with a reply address', async () => {
    const { env, sent, keys } = setUp();
    const { fetcher, calls } = turnstile();
    const response = await handleContact(post({ ...good, message: '<b>Hi</b>\r\nLine two' }), env, fetcher);

    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ ok: true });
    expect(response.headers.get('Cache-Control')).toBe('no-store');
    expect(calls).toEqual([{ secret: SECRET, response: 'token' }]);
    expect(keys).toEqual(['192.0.2.1']);
    expect(sent).toHaveLength(1);
    expect(sent[0]).toMatchObject({
      to: 'owner@example.com',
      from: { email: 'form@site.example' },
      replyTo: 'ada@example.com',
      subject: 'Message from Ada',
    });
    expect(sent[0].text).toContain('<b>Hi</b>\nLine two');
    expect(Object.keys(sent[0])).not.toContain('html');
    expect(logged).toEqual([]);
  });

  test('may be as long as the limit, in any script', async () => {
    const { env, sent } = setUp();
    const message = '漢'.repeat(LIMITS.message);
    const response = await handleContact(post({ ...good, message, [TOKEN_FIELD]: 't'.repeat(2048) }), env, turnstile().fetcher);
    expect(response.status).toBe(200);
    expect(sent[0].text).toContain(message);
  });
});

describe('requests that are not from the form', () => {
  test('other methods are refused', async () => {
    const response = await handleContact(new Request(`${SITE}/api/contact`), setUp().env);
    expect(response.status).toBe(405);
    expect(response.headers.get('Allow')).toBe('POST');
  });

  test.each(['https://elsewhere.example', 'null', 'http://site.example'])('origin %s is refused', async (Origin) => {
    const { env, sent } = setUp();
    const response = await handleContact(post(good, { Origin }), env, turnstile().fetcher);
    expect(response.status).toBe(403);
    expect(sent).toEqual([]);
  });

  test('a missing origin is refused', async () => {
    const request = post();
    request.headers.delete('Origin');
    expect((await handleContact(request, setUp().env, turnstile().fetcher)).status).toBe(403);
  });

  test('other content types are refused', async () => {
    const request = post('{}', { 'Content-Type': 'application/json' });
    expect((await handleContact(request, setUp().env, turnstile().fetcher)).status).toBe(415);
  });

  test('a large body is refused, whether or not it gives its length', async () => {
    const { env, sent } = setUp();
    const known = post('', { 'Content-Length': '70000' });
    expect((await handleContact(known, env, turnstile().fetcher)).status).toBe(413);

    const stream = new ReadableStream({
      start(controller) {
        for (let i = 0; i < 7; i++) controller.enqueue(new TextEncoder().encode('a'.repeat(10_000)));
        controller.close();
      },
    });
    const { headers } = post();
    const unknown = new Request(`${SITE}/api/contact`, { method: 'POST', headers, body: stream });
    expect(unknown.headers.get('Content-Length')).toBeNull();
    expect((await handleContact(unknown, env, turnstile().fetcher)).status).toBe(413);
    expect(sent).toEqual([]);
  });
});

describe('fields', () => {
  test('missing fields are named', async () => {
    const { env } = setUp();
    const { fetcher, calls } = turnstile();
    const response = await handleContact(post({ name: ' ', email: '', message: '\n' }), env, fetcher);
    expect(response.status).toBe(422);
    const { fields } = (await response.json()) as { fields: object };
    expect(Object.keys(fields)).toEqual(['name', 'email', 'message']);
    expect(calls).toEqual([]);
  });

  test('line breaks cannot reach an email header', async () => {
    const { env, sent } = setUp();
    for (const bad of [
      { name: 'Ada\r\nBcc: everyone@example.com' },
      { name: 'Ada\nBcc: everyone@example.com' },
      { email: 'ada@example.com\r\nBcc: everyone@example.com' },
      { email: 'ada@example.com, everyone@example.com' },
    ]) {
      expect((await handleContact(post({ ...good, ...bad }), env, turnstile().fetcher)).status).toBe(422);
    }
    expect(sent).toEqual([]);
  });

  test.each(['ada@example.com', "o'brien+site@mail.example.co.uk"])('accepts %s', (email) => {
    expect(check({ ...good, email })).toEqual({});
  });

  test.each(['ada', 'ada@example', 'ada@@example.com', '<ada@example.com>', 'ada @example.com', `${'a'.repeat(250)}@example.com`])(
    'refuses %s',
    (email) => {
      expect(check({ ...good, email }).email).toBeString();
    },
  );

  test('lengths are limited', () => {
    expect(check({ ...good, name: 'a'.repeat(101) }).name).toBeString();
    expect(check({ ...good, message: 'a'.repeat(5001) }).message).toBeString();
    expect(check(clean({ ...good, message: `${'a'.repeat(5000)}\r\n` }))).toEqual({});
  });

  test('the hidden field stops a robot, and says so', async () => {
    const { env, sent } = setUp();
    const response = await handleContact(post({ ...good, [HONEYPOT]: '555' }), env, turnstile().fetcher);
    expect(response.status).toBe(400);
    expect(await response.json()).toMatchObject({ ok: false, error: 'honeypot' });
    expect(sent).toEqual([]);
  });
});

describe('verification', () => {
  const refused = async (answer: unknown, token = 'token') => {
    const { env, sent } = setUp();
    const response = await handleContact(post({ ...good, [TOKEN_FIELD]: token }), env, turnstile(answer).fetcher);
    expect(sent).toEqual([]);
    return response.status;
  };

  test('a refused token', async () => {
    expect(await refused({ success: false, 'error-codes': ['invalid-input-response'] })).toBe(403);
    expect(await refused({ success: false, 'error-codes': ['timeout-or-duplicate'] })).toBe(403);
  });

  test('a token from another site', async () => {
    expect(await refused({ success: true, hostname: 'elsewhere.example', action: 'contact' })).toBe(403);
  });

  test('a token from another form', async () => {
    expect(await refused({ success: true, hostname: 'site.example', action: 'login' })).toBe(403);
    expect(await refused({ success: true, hostname: 'site.example' })).toBe(403);
  });

  test('no token, or one that is too long', async () => {
    expect(await refused(undefined, '')).toBe(403);
    expect(await refused(undefined, 'x'.repeat(2049))).toBe(403);
  });

  test('no answer, or a strange one', async () => {
    expect(await refused(new Error('offline'))).toBe(503);
    expect(await refused({ success: false, 'error-codes': ['internal-error'] })).toBe(503);
    expect(await refused({})).toBe(403);
  });

  test('a wrong secret', async () => {
    expect(await refused({ success: false, 'error-codes': ['invalid-input-secret'] })).toBe(503);
  });

  test('a test secret works on this computer only', async () => {
    const testing = { TURNSTILE_SECRET_KEY: '1x0000000000000000000000000000000AA' };
    const answer = { success: true, hostname: 'example.com' };

    const live = setUp(testing);
    expect((await handleContact(post(), live.env, turnstile(answer).fetcher)).status).toBe(503);
    expect(live.sent).toEqual([]);

    const local = setUp(testing);
    const request = post(good, {}, 'http://localhost:8787');
    expect((await handleContact(request, local.env, turnstile(answer).fetcher)).status).toBe(200);
    expect(local.sent).toHaveLength(1);
  });
});

describe('limits and failures', () => {
  test('too many tries', async () => {
    const { env, sent } = setUp({ CONTACT_LIMIT: { limit: async () => ({ success: false }) } });
    const { fetcher, calls } = turnstile();
    expect((await handleContact(post(), env, fetcher)).status).toBe(429);
    expect(calls).toEqual([]);
    expect(sent).toEqual([]);
  });

  test('a broken rate limiter lets nothing through', async () => {
    const { env, sent } = setUp({ CONTACT_LIMIT: { limit: () => Promise.reject(new Error('down')) } });
    expect((await handleContact(post(), env, turnstile().fetcher)).status).toBe(503);
    expect(sent).toEqual([]);
  });

  test('the visitor is told when delivery fails, and the log holds no personal data', async () => {
    const problem = Object.assign(new Error('owner@example.com refused mail from ada@example.com'), { code: 'E_DELIVERY_FAILED' });
    const { env } = setUp({ EMAIL: { send: () => Promise.reject(problem) } });
    const response = await handleContact(post(), env, turnstile().fetcher);
    expect(response.status).toBe(502);
    const answer = await response.text();
    expect(JSON.parse(answer)).toMatchObject({ ok: false, error: 'delivery' });
    expect(answer).not.toContain('@');
    expect(logged).toEqual(['contact: delivery failed, E_DELIVERY_FAILED']);
  });

  test.each(['EMAIL', 'CONTACT_LIMIT', 'CONTACT_FROM', 'CONTACT_TO', 'TURNSTILE_SECRET_KEY'] as const)(
    'nothing is accepted without %s',
    async (name) => {
      const { env, sent } = setUp({ [name]: undefined });
      const { fetcher, calls } = turnstile();
      const response = await handleContact(post(), env, fetcher);
      expect(response.status).toBe(503);
      expect(await response.json()).toMatchObject({ ok: false, error: 'not-set-up' });
      expect(sent).toEqual([]);
      expect(calls).toEqual([]);
      expect(logged).toEqual([`contact: not set up, missing ${name}`]);
    },
  );
});

describe('a form post without the script', () => {
  const asPage = { Accept: 'text/html,application/xhtml+xml' };

  test('gets a page that gives the message back, escaped', async () => {
    const { env, sent } = setUp();
    const body = { ...good, message: '</textarea><script>alert(1)</script>', [TOKEN_FIELD]: '' };
    const response = await handleContact(post(body, asPage), env, turnstile().fetcher);
    expect(response.status).toBe(403);
    expect(response.headers.get('Content-Type')).toContain('text/html');
    const html = await response.text();
    expect(html).toContain('Message not sent');
    expect(html).toContain('needs JavaScript');
    expect(html).toContain('&#60;script&#62;alert(1)');
    expect(html).not.toContain('<script');
    expect(sent).toEqual([]);
  });

  test('gets a page when it worked', async () => {
    const response = await handleContact(post(good, asPage), setUp().env, turnstile().fetcher);
    expect(response.status).toBe(200);
    expect(await response.text()).toContain('Message sent');
  });
});

describe('every other address', () => {
  test('goes to the static files', async () => {
    const asked: string[] = [];
    const ASSETS = {
      fetch: async (request: Request) => {
        asked.push(new URL(request.url).pathname);
        return new Response('page');
      },
    };
    const paths = ['/', '/missing/', '/api/contact/', '/api/other'];
    for (const path of paths) await worker.fetch(new Request(SITE + path), { ...setUp().env, ASSETS });
    expect(asked).toEqual(paths);
  });
});
