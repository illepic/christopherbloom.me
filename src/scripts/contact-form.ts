/**
 * The contact form in the browser: checks the fields, runs the Turnstile check
 * and sends the message. What the visitor wrote stays in the form until the
 * server says the message was accepted.
 */
import { check, clean, TOKEN_FIELD, TURNSTILE_ACTION, type Fields } from '../../worker/fields';
import { isDark } from './preferences';

/** The parts of Cloudflare's Turnstile script used here. */
interface Turnstile {
  render(container: HTMLElement, options: Record<string, unknown>): string;
  remove(widget: string): void;
  reset(widget: string): void;
}

type Answer = { ok: boolean; message: string; fields?: Partial<Record<keyof Fields, string>> };

const SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onTurnstileReady';

/** Turnstile's flexible widget is never narrower than this. Below it, the compact one fits. */
const FLEXIBLE_MIN = 300;

const root = document.documentElement;
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
const theme = () => (isDark() ? 'dark' : 'light');

let loading: Promise<Turnstile> | undefined;

/** Fetch Cloudflare's script, once. After a failure the next call tries again. */
function loadTurnstile(): Promise<Turnstile> {
  loading ??= new Promise<Turnstile>((resolve, reject) => {
    const page = window as unknown as { turnstile: Turnstile; onTurnstileReady: () => void };
    page.onTurnstileReady = () => resolve(page.turnstile);
    const script = document.createElement('script');
    script.src = SCRIPT;
    script.async = true;
    script.onerror = () => {
      script.remove();
      loading = undefined;
      reject(new Error('Turnstile did not load'));
    };
    document.head.append(script);
  });
  return loading;
}

function start(contact: HTMLElement) {
  const form = contact.querySelector('form')!;
  const button = form.querySelector('button')!;
  const status = form.querySelector('[data-status]')!;
  const problem = form.querySelector('[data-problem]')!;
  const sent = contact.querySelector<HTMLElement>('[data-sent]')!;
  const holder = form.querySelector<HTMLElement>('[data-turnstile]')!;
  const names = ['name', 'email', 'message'] as const;
  const input = (name: keyof Fields) => form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement;

  // The script writes its own messages. Without it, the browser's checks still run.
  form.noValidate = true;

  /* ---------- Fields ---------- */

  const read = () => clean({ name: input('name').value, email: input('email').value, message: input('message').value });

  const showError = (name: keyof Fields, message = '') => {
    const field = input(name);
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
    document.getElementById(field.getAttribute('aria-describedby')!)!.textContent = message;
  };

  /** Show every error and go to the first. Returns whether there were any. */
  const showErrors = (errors: Partial<Record<keyof Fields, string>>) => {
    for (const name of names) showError(name, errors[name]);
    const first = names.find((name) => errors[name]);
    if (first) input(first).focus();
    return first !== undefined;
  };

  for (const name of names) {
    // Once a field is marked wrong, its error follows what the visitor types.
    input(name).addEventListener('input', () => {
      if (input(name).hasAttribute('aria-invalid')) showError(name, check(read())[name]);
    });
  }

  /* ---------- Turnstile ---------- */

  let turnstile: Turnstile | undefined;
  let widget: string | undefined;
  let size = '';
  let token = '';
  /** Send was pressed. It stays true while waiting for the robot check and for the server. */
  let sending = false;

  const widgetSize = () => (holder.clientWidth >= FLEXIBLE_MIN ? 'flexible' : 'compact');

  /** Draw the widget, or draw it again in another theme or size. Turnstile cannot change either in place. */
  const draw = () => {
    if (!turnstile) return;
    if (widget !== undefined) turnstile.remove(widget);
    token = '';
    size = widgetSize();
    widget = turnstile.render(holder, {
      sitekey: contact.dataset.siteKey,
      action: TURNSTILE_ACTION,
      theme: theme(),
      size,
      'response-field': false,
      callback: (value: string) => {
        token = value;
        if (sending) void send();
      },
      'expired-callback': () => {
        token = '';
      },
      'error-callback': () => {
        token = '';
        if (sending) stop('Your message was not sent, because the robot check did not work. Please try again in a moment.');
        return true;
      },
    });
  };

  let starting: Promise<void> | undefined;

  /** Nothing is asked of Cloudflare until someone uses the form. */
  const startCheck = () => {
    starting ??= loadTurnstile().then(
      (script) => {
        turnstile = script;
        contact.dataset.checking = '';
        draw();
      },
      () => {
        starting = undefined;
        if (sending) {
          stop('Your message was not sent, because the robot check could not load. A content blocker may be stopping it. Your text is still here.');
        }
      },
    );
  };

  form.addEventListener('focusin', startCheck, { once: true });
  new MutationObserver(draw).observe(root, { attributeFilter: ['data-theme'] });
  prefersDark.addEventListener('change', draw);
  window.addEventListener('resize', () => {
    if (widgetSize() !== size) draw();
  });

  /* ---------- Sending ---------- */

  /** The button keeps its focus and its name while it waits, so it is marked as disabled and not removed from use. */
  const wait = (message: string) => {
    sending = true;
    button.setAttribute('aria-disabled', 'true');
    status.textContent = message;
    problem.textContent = '';
  };

  const stop = (message: string) => {
    sending = false;
    button.removeAttribute('aria-disabled');
    status.textContent = '';
    problem.textContent = message;
  };

  const post = async (): Promise<Answer> => {
    const body = new URLSearchParams();
    for (const [name, value] of new FormData(form)) body.append(name, String(value));
    body.set(TOKEN_FIELD, token);
    // A token works once, whatever the answer is.
    token = '';

    let response: Response;
    try {
      response = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body,
        signal: AbortSignal.timeout(30_000),
      });
    } catch {
      return {
        ok: false,
        message: 'The connection dropped before I got an answer, so your message may not have been sent. Your text is still here. Please try again.',
      };
    }
    try {
      const answer = (await response.json()) as Answer;
      if (typeof answer.ok === 'boolean' && typeof answer.message === 'string') return answer;
    } catch {
      // Not an answer from the form's Worker.
    }
    return { ok: false, message: 'Your message was not sent. Something went wrong on this side. Please try again in a few minutes.' };
  };

  const send = async () => {
    wait('Sending your message…');
    const answer = await post();
    if (answer.ok) {
      if (widget !== undefined) turnstile?.remove(widget);
      turnstile = undefined;
      form.reset();
      form.hidden = true;
      sent.textContent = answer.message;
      sent.hidden = false;
      sent.focus();
      return;
    }
    stop(answer.message);
    if (answer.fields) showErrors(answer.fields);
    // The next try needs a new token.
    if (widget !== undefined) turnstile?.reset(widget);
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (sending) return;
    problem.textContent = '';
    if (showErrors(check(read()))) return;
    if (token) {
      void send();
      return;
    }
    // The token calls `send` when it arrives.
    wait('Waiting for the robot check. If it shows a box to tick, please tick it.');
    startCheck();
  });
}

/** Start every contact form on the page. */
export function startContactForms() {
  for (const contact of document.querySelectorAll<HTMLElement>('[data-contact]')) start(contact);
}
