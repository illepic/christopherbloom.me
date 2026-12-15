/** Asks Cloudflare whether a Turnstile token is genuine. The widget alone protects nothing: tokens can be made up. */
import { TURNSTILE_ACTION } from './fields';

const SITEVERIFY = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

/** Tokens are never longer than this. */
const MAX_TOKEN = 2048;

// Cloudflare's published test secrets, which accept a made-up token.
const testSecret = /^[123]x0+AA$/;
const localHosts = ['localhost', '127.0.0.1', '[::1]'];

/**
 * - `passed`: a person, on this site, with this form
 * - `refused`: a missing, forged, used or expired token, or one from another site or form
 * - `unavailable`: no answer from Cloudflare
 * - `misconfigured`: the secret is wrong, or is a test secret on a public address
 */
export type Verdict = 'passed' | 'refused' | 'unavailable' | 'misconfigured';

type Answer = { success?: boolean; hostname?: string; action?: string; 'error-codes'?: string[] };

export async function verify(token: string, secret: string, hostname: string, fetcher: typeof fetch): Promise<Verdict> {
  const testing = testSecret.test(secret);
  if (testing && !localHosts.includes(hostname)) return 'misconfigured';
  if (!token || token.length > MAX_TOKEN) return 'refused';

  let answer: Answer;
  try {
    const response = await fetcher(SITEVERIFY, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret, response: token }),
      signal: AbortSignal.timeout(10_000),
    });
    answer = (await response.json()) as Answer;
  } catch {
    return 'unavailable';
  }

  if (answer.success !== true) {
    const codes = answer['error-codes'] ?? [];
    if (codes.some((code) => code.endsWith('-input-secret'))) return 'misconfigured';
    return codes.includes('internal-error') ? 'unavailable' : 'refused';
  }

  // Test secrets always answer for example.com and leave out the action.
  if (testing) return 'passed';
  return answer.hostname === hostname && answer.action === TURNSTILE_ACTION ? 'passed' : 'refused';
}
