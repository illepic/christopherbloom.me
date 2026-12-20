/**
 * Makes the desktop windows work: minimize, maximize and close, the menus, and
 * the shelf at the foot of the screen that holds whatever has been put away.
 *
 * A window has one state, and the stylesheet decides what it looks like. On a
 * wide screen a window that is put away leaves the page and waits on the shelf.
 * On a phone the same window is rolled up to its title bar, and there is no shelf.
 * Nothing is stored, so loading the page again brings every window back.
 */

import { isDark, isPaused, setDark, setPaused } from './preferences';

type State = 'open' | 'minimized' | 'closed' | 'maximized';

/** The width at which a window's own styles switch from phone to desktop. */
const wide = window.matchMedia(`(min-width: ${getComputedStyle(document.documentElement).getPropertyValue('--breakpoint-desktop')})`);
const onPaper = window.matchMedia('print');
let printing = false;

const isShown = (element: Element) => element.getClientRects().length > 0;

/* ---------- Menus ---------- */

const ITEMS = '[role^="menuitem"]';
let openButton: HTMLButtonElement | null = null;
/** The open menu was opened by pointing at it, so the click that follows must not close it. */
let byPointing = false;

const listOf = (button: Element) => button.parentElement!.querySelector<HTMLElement>('[role="menu"]')!;
const itemsOf = (list: Element) => Array.from(list.querySelectorAll<HTMLElement>(ITEMS)).filter(isShown);

function closeMenu(returnFocus: boolean) {
  const button = openButton;
  if (!button) return;
  openButton = null;
  if (returnFocus) button.focus({ preventScroll: true });
  listOf(button).hidden = true;
  button.setAttribute('aria-expanded', 'false');
}

function showMenu(button: HTMLButtonElement, focus: 'first' | 'last' = 'first') {
  closeMenu(false);
  const list = listOf(button);
  const check = (name: string, on: boolean) =>
    list.querySelector(`[data-do="${name}"]`)?.setAttribute('aria-checked', String(on));
  check('day', !isDark());
  check('night', isDark());
  check('pause', isPaused());
  openButton = button;
  byPointing = false;
  list.hidden = false;
  button.setAttribute('aria-expanded', 'true');
  itemsOf(list)
    .at(focus === 'first' ? 0 : -1)
    ?.focus();
}

/** Keys inside an open menu, and the down and up arrows on a closed one. */
function menuKey(event: KeyboardEvent) {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const target = event.target as Element;
  const button = target.closest<HTMLButtonElement>('.menu-button');
  if (button && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
    event.preventDefault();
    showMenu(button, event.key === 'ArrowDown' ? 'first' : 'last');
    return;
  }
  if (!openButton) return;
  if (event.key === 'Escape') {
    // Only the menu closes. A maximized window stays as it is until the next press.
    event.preventDefault();
    event.stopImmediatePropagation();
    closeMenu(true);
    return;
  }
  const list = target.closest('[role="menu"]');
  if (!list) return;
  if (event.key === 'Tab') {
    // Focus goes back to the button first, so Tab carries on from there.
    closeMenu(true);
    return;
  }

  const items = itemsOf(list);
  const at = items.indexOf(target.closest<HTMLElement>(ITEMS)!);
  let next: HTMLElement | undefined;
  if (event.key === 'ArrowDown') next = items[(at + 1) % items.length];
  else if (event.key === 'ArrowUp') next = items.at(at - 1);
  else if (event.key === 'Home') next = items[0];
  else if (event.key === 'End') next = items.at(-1);
  else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    // Along the row to the menu next door.
    const row = Array.from(
      openButton.closest('.window-menu')?.querySelectorAll<HTMLButtonElement>('.menu-button') ?? [],
    ).filter(isShown);
    if (row.length === 0) return;
    event.preventDefault();
    const step = event.key === 'ArrowRight' ? 1 : -1;
    showMenu(row.at((row.indexOf(openButton) + step) % row.length)!);
    return;
  } else if (event.key === ' ' && target instanceof HTMLAnchorElement) {
    event.preventDefault();
    target.click();
    return;
  } else if (event.key.length === 1 && event.key !== ' ') {
    // A letter jumps to the next item that starts with it.
    const letter = event.key.toLowerCase();
    next = [...items.slice(at + 1), ...items.slice(0, at + 1)].find((item) =>
      item.textContent!.trim().toLowerCase().startsWith(letter),
    );
  } else return;
  event.preventDefault();
  next?.focus();
}

/* ---------- The shelf ---------- */

/** Windows that are minimized or closed, in the order they were put away. */
const away = new Set<SiteWindow>();
/** The shelf button that brings each of them back. Closed windows share the recycle bin. */
const returns = new Map<SiteWindow, HTMLButtonElement>();

/** The template that Shelf.astro brings: every part the shelf is made of. */
const kit = document.querySelector<HTMLTemplateElement>('template[data-window-kit]')!;

/** A copy of one part, with a name written on it if it has a place for one. */
function part<Kind extends HTMLElement = HTMLElement>(selector: string, name = '') {
  const copy = kit.content.querySelector(selector)!.cloneNode(true) as Kind;
  const label = copy.querySelector('[data-name]');
  if (label) label.textContent = name;
  return copy;
}

const shelf = part('[data-part="shelf"]');

/** The recycle bin: one button, and a menu with every window that was closed. */
function makeBin(closed: SiteWindow[]) {
  const bin = part('[data-part="bin"]', `Recycle bin (${closed.length})`);
  const button = bin.querySelector<HTMLButtonElement>('.menu-button')!;
  const list = listOf(button);
  const addItem = (label: string, onClick: () => void) => {
    const entry = part<HTMLButtonElement>('[data-part="item"]');
    entry.textContent = label;
    entry.addEventListener('click', onClick);
    list.append(entry);
  };
  for (const item of closed) {
    addItem(`Put back ${item.name}`, () => item.bringBack());
    returns.set(item, button);
  }
  if (closed.length > 1) {
    list.append(part('.menu-rule'));
    addItem('Put everything back', () => {
      for (const item of closed.slice(1)) item.setState('open');
      closed[0].bringBack();
    });
  }
  return bin;
}

function drawShelf() {
  returns.clear();
  if (away.size === 0) {
    shelf.remove();
    return;
  }
  const row = shelf.querySelector('.shelf-row')!;
  row.replaceChildren();
  for (const item of away) {
    if (item.state !== 'minimized') continue;
    const button = part<HTMLButtonElement>('[data-part="button"]', item.name);
    button.setAttribute('aria-label', `Bring back ${item.name}`);
    button.addEventListener('click', () => item.bringBack());
    returns.set(item, button);
    row.append(button);
  }
  shelf.replaceChildren(row);
  const closed = [...away].filter((item) => item.state === 'closed');
  if (closed.length > 0) shelf.append(makeBin(closed));
  if (!shelf.isConnected) document.body.append(shelf);
}

/* ---------- Flourishes ---------- */

/** Something to animate, at a place on the screen. With a tone it looks like a title bar. */
function makeGhost(box: { left: number; top: number; width: number; height: number }, tone?: string) {
  const ghost = part('[data-part="ghost"]');
  if (tone) ghost.dataset.tone = tone;
  Object.assign(ghost.style, {
    left: `${box.left}px`,
    top: `${box.top}px`,
    width: `${box.width}px`,
    height: `${box.height}px`,
  });
  document.body.append(ghost);
  return ghost;
}

/** A title bar that flies between two places, as Windows 95 drew it. */
function fly(item: SiteWindow, from: DOMRect | undefined, to: DOMRect | undefined) {
  if (!from || !to || isPaused() || !wide.matches) return;
  const ghost = makeGhost(from, item.tone);
  ghost.textContent = item.name;
  const end = { left: `${to.left}px`, top: `${to.top}px`, width: `${to.width}px`, height: `${to.height}px` };
  ghost.animate([{}, end], { duration: 260, easing: 'steps(9)' }).onfinish = () => ghost.remove();
}

/** The picture folds to a line and then to a dot, as a tube screen did when it was switched off. */
function switchOff(box: DOMRect) {
  if (isPaused() || !wide.matches) return;
  const top = Math.max(box.top, 0);
  const height = Math.min(box.bottom, window.innerHeight) - top;
  if (height <= 0) return;
  const ghost = makeGhost({ left: box.left, top, width: box.width, height });
  ghost.animate(
    [
      { transform: 'scale(1, 1)', easing: 'ease-in' },
      { transform: 'scale(1, 0.01)', offset: 0.5 },
      { transform: 'scale(0.01, 0.01)', offset: 0.9 },
      { transform: 'scale(0.01, 0.01)' },
    ],
    { duration: 380 },
  ).onfinish = () => ghost.remove();
}

/* ---------- A window ---------- */

/** The one window that fills the screen, if any. */
let filling: SiteWindow | null = null;

class SiteWindow extends HTMLElement {
  state: State = 'open';
  /** What was made inert behind this window while it fills the screen. */
  private behind: HTMLElement[] = [];
  private pageTop = 0;
  private statusTimer = 0;

  get name() {
    return this.dataset.title ?? 'window';
  }

  get tone() {
    return this.dataset.tone;
  }

  get bar() {
    return this.querySelector<HTMLElement>(':scope > .window-bar')!;
  }

  get body() {
    return this.querySelector<HTMLElement>(':scope > .window-body')!;
  }

  control(name: 'minimize' | 'maximize') {
    return this.bar.querySelector<HTMLButtonElement>(`[data-do="${name}"]`)!;
  }

  connectedCallback() {
    const parts = this.querySelectorAll<HTMLElement>(':scope > .window-bar > .window-controls, :scope > .window-menu');
    for (const part of parts) part.inert = false;
    this.addEventListener('click', this.onClick);
    this.addEventListener('dblclick', this.onDoubleClick);
  }

  disconnectedCallback() {
    this.removeEventListener('click', this.onClick);
    this.removeEventListener('dblclick', this.onDoubleClick);
    this.setState('open');
  }

  private onClick = (event: MouseEvent) => {
    const target = event.target as Element;
    const action = target.closest<HTMLElement>('[data-do]')?.dataset.do;
    if (action) this.run(action);
    // A rolled-up window opens from anywhere on its title bar.
    else if (away.has(this) && this.bar.contains(target)) this.bringBack();
  };

  private onDoubleClick = (event: MouseEvent) => {
    const target = event.target as Element;
    if (wide.matches && this.bar.contains(target) && !target.closest('button')) this.run('maximize');
  };

  private run(action: string) {
    switch (action) {
      case 'minimize':
        if (away.has(this)) this.bringBack();
        else this.putAway('minimized');
        break;
      case 'close':
        this.putAway('closed');
        break;
      case 'maximize': {
        const from = this.bar.getBoundingClientRect();
        this.setState(this.state === 'maximized' ? 'open' : 'maximized');
        fly(this, from, this.bar.getBoundingClientRect());
        break;
      }
      case 'print':
        window.print();
        break;
      case 'day':
      case 'night':
        setDark(action === 'night');
        break;
      case 'pause':
        setPaused(!isPaused());
        break;
      case 'select-all':
        window.getSelection()?.selectAllChildren(this.body);
        break;
      case 'copy':
        void this.copy();
        break;
      case 'about':
        this.about();
    }
  }

  setState(next: State) {
    const before = this.state;
    if (before === next) return;
    if (next === 'maximized') {
      filling?.setState('open');
      this.pageTop = window.scrollY;
    }
    this.state = next;
    this.reflect();

    const putAway = next === 'minimized' || next === 'closed';
    this.control('minimize').toggleAttribute('data-on', putAway);
    this.control('maximize').toggleAttribute('data-on', next === 'maximized');
    this.control('minimize').setAttribute('aria-label', `${putAway ? 'Open' : 'Minimize'} ${this.name}`);
    this.control('maximize').setAttribute('aria-label', `${next === 'maximized' ? 'Restore' : 'Maximize'} ${this.name}`);

    if (before === 'maximized') this.uncover();
    if (next === 'maximized') this.cover();

    if (putAway) away.add(this);
    else away.delete(this);
    if (putAway || before === 'minimized' || before === 'closed') drawShelf();
    // Anything inside that has to be measured can be, from here on.
    if (next === 'open') this.dispatchEvent(new Event('window-open'));
  }

  /** Show the state to the stylesheet. Put-away windows are laid out in full while the page prints. */
  reflect() {
    if (this.state === 'open' || (printing && away.has(this))) delete this.dataset.state;
    else this.dataset.state = this.state;
  }

  /** Fill the screen: everything behind is out of reach, and the body scrolls by itself. */
  private cover() {
    filling = this;
    for (let element: HTMLElement = this; element !== document.body && element.parentElement; element = element.parentElement) {
      for (const other of element.parentElement.children) {
        if (other === element || other === shelf || !(other instanceof HTMLElement) || other.inert) continue;
        other.inert = true;
        this.behind.push(other);
      }
    }
    this.body.tabIndex = 0;
    this.body.setAttribute('role', 'region');
    this.body.setAttribute('aria-label', this.name);
    this.body.scrollTop = 0;
  }

  private uncover() {
    filling = null;
    for (const element of this.behind) element.inert = false;
    this.behind = [];
    for (const name of ['tabindex', 'role', 'aria-label']) this.body.removeAttribute(name);
    window.scrollTo({ top: this.pageTop, behavior: 'instant' });
  }

  putAway(state: 'minimized' | 'closed') {
    const from = this.bar.getBoundingClientRect();
    const whole = this.getBoundingClientRect();
    this.setState('open');
    this.setState(state);
    // On a phone the button that was pressed is still there, and keeps the focus.
    if (!wide.matches) return;
    const button = returns.get(this);
    button?.focus({ preventScroll: true });
    button?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    if (state === 'closed') switchOff(whole);
    else fly(this, from, button?.getBoundingClientRect());
  }

  /** Back to its own place on the page, with focus on its title bar. */
  bringBack() {
    const from = returns.get(this)?.getBoundingClientRect();
    filling?.setState('open');
    this.setState('open');
    const bar = this.bar.getBoundingClientRect();
    if (bar.top < 0 || bar.bottom > window.innerHeight - shelf.offsetHeight) {
      this.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
    this.control('minimize').focus({ preventScroll: true });
    fly(this, from, this.bar.getBoundingClientRect());
  }

  private async copy() {
    const selection = window.getSelection();
    const selected =
      selection && !selection.isCollapsed && this.body.contains(selection.getRangeAt(0).commonAncestorContainer)
        ? selection.toString()
        : '';
    try {
      await navigator.clipboard.writeText(selected || this.body.innerText);
      this.say(selected ? 'Copied selection' : 'Copied all');
    } catch {
      this.say('Your browser blocked the copy');
    }
  }

  /** A short note at the end of the menu row, which is also read aloud. */
  private say(message: string) {
    const status = this.querySelector('.window-status');
    if (!status) return;
    status.textContent = message;
    window.clearTimeout(this.statusTimer);
    this.statusTimer = window.setTimeout(() => (status.textContent = ''), 4000);
  }

  private about() {
    const dialog = this.querySelector<HTMLDialogElement>(':scope > .about-box');
    if (!dialog) return;
    const line = dialog.querySelector<HTMLElement>('[data-screen]');
    if (line) {
      line.textContent = `Your browser window is ${window.innerWidth} × ${window.innerHeight} pixels.`;
      line.hidden = false;
    }
    dialog.showModal();
  }
}

/* ---------- The page around them ---------- */

/** Bring back the windows that a link to a section is meant to show. Returns the section if anything moved. */
function reveal(hash: string) {
  const target = hash.length > 1 ? document.getElementById(hash.slice(1)) : null;
  if (!target) return;
  let changed = false;
  if (filling && !filling.contains(target)) {
    filling.setState('open');
    changed = true;
  }
  for (const item of [...away]) {
    if (item.closest('section') !== target && !item.contains(target)) continue;
    item.setState('open');
    changed = true;
  }
  return changed ? target : undefined;
}

/** What had the focus last. A button that a narrower screen hides has already lost it by the time anyone can ask. */
let lastFocus: Element | null = null;

function listen() {
  document.addEventListener('focusin', (event) => (lastFocus = event.target as Element));
  document.addEventListener('pointerdown', () => (lastFocus = null));

  // In the capture phase, so the menu is closed and focus is back before an item does its work.
  document.addEventListener(
    'click',
    (event) => {
      const target = event.target as Element;
      const button = target.closest<HTMLButtonElement>('.menu-button');
      if (button) {
        if (button !== openButton) showMenu(button);
        else if (byPointing) byPointing = false;
        else closeMenu(true);
      } else if (openButton) closeMenu(Boolean(target.closest(ITEMS)));
    },
    { capture: true },
  );
  // Opening a menu must not lose the text that was selected for Edit, then Copy.
  document.addEventListener('mousedown', (event) => {
    if ((event.target as Element).closest('.menu')) event.preventDefault();
  });
  // With one menu open, pointing at the next one opens it.
  document.addEventListener('pointerover', (event) => {
    const button = (event.target as Element).closest<HTMLButtonElement>('.window-menu .menu-button');
    if (event.pointerType !== 'mouse' || !openButton || !button || button === openButton) return;
    if (button.closest('.window-menu') !== openButton.closest('.window-menu')) return;
    showMenu(button);
    byPointing = true;
  });
  document.addEventListener('keydown', menuKey);
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !filling || document.querySelector('dialog:modal')) return;
    const item = filling;
    const from = item.bar.getBoundingClientRect();
    const inside = item.contains(document.activeElement) && document.activeElement !== item.body;
    item.setState('open');
    if (!inside) item.control('maximize').focus({ preventScroll: true });
    fly(item, from, item.bar.getBoundingClientRect());
  });

  // A click is heard before the browser moves, so it finds the section at its full height.
  document.addEventListener('click', (event) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[href*="#"]');
    if (link && link.origin === location.origin && link.pathname === location.pathname) reveal(link.hash);
  });
  window.addEventListener('hashchange', () => reveal(location.hash)?.scrollIntoView());

  wide.addEventListener('change', () => {
    // Paper has a width of its own, which says nothing about the screen.
    if (printing || onPaper.matches) return;
    const focused = document.activeElement === document.body ? lastFocus : document.activeElement;
    const item = [...away].find((each) => each.contains(focused) || returns.get(each) === focused);
    closeMenu(false);
    if (!wide.matches) filling?.setState('open');
    if (item) (wide.matches ? returns.get(item) : item.control('minimize'))?.focus();
  });

  // The résumé is measured just before it prints, so it has to be laid out by then, whatever its window is doing.
  window.addEventListener(
    'beforeprint',
    () => {
      printing = true;
      closeMenu(false);
      for (const item of away) item.reflect();
    },
    { capture: true },
  );
  window.addEventListener('afterprint', () => {
    // After the résumé's own listener, which measures it once more.
    window.setTimeout(() => {
      printing = false;
      for (const item of away) item.reflect();
    });
  });
}

if (!customElements.get('site-window')) {
  listen();
  customElements.define('site-window', SiteWindow);
}
