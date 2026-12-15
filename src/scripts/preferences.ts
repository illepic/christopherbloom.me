/**
 * The visitor's two choices: light or dark, and whether things move. They are kept
 * on the root element, where the stylesheet reads them, and saved for the next visit.
 * `Base.astro` puts saved choices back before the first paint.
 */
const root = document.documentElement;
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
const prefersLess = window.matchMedia('(prefers-reduced-motion: reduce)');

function choose(name: 'theme' | 'motion', value: string) {
  root.dataset[name] = value;
  try {
    localStorage.setItem(name, value);
  } catch {
    // Storage can be blocked; the choice then lasts for this page view only.
  }
  document.dispatchEvent(new Event('preferences'));
}

export const isDark = () => (root.dataset.theme ?? (prefersDark.matches ? 'dark' : 'light')) === 'dark';
export const setDark = (dark: boolean) => choose('theme', dark ? 'dark' : 'light');

/** Visitors who ask their system for less motion start paused, and can still press play. */
export const isPaused = () => root.dataset.motion === 'off' || (root.dataset.motion !== 'on' && prefersLess.matches);
export const setPaused = (paused: boolean) => choose('motion', paused ? 'off' : 'on');

/** Called after either choice is made, from whichever button or menu it was. */
export const onPreferences = (listener: () => void) => document.addEventListener('preferences', listener);
