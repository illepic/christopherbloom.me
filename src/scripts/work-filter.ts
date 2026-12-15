/**
 * Filters the cards on the work page. One choice per group, and a card has to match them all.
 * Pressing a choice again lets it go. The choices are kept in the address.
 */

const GROUPS = ['area', 'where', 'tech'] as const;
type Group = (typeof GROUPS)[number];
type Choices = Partial<Record<Group, string>>;
type Index = Record<string, Record<Group, string[]>>;

class WorkExplorer extends HTMLElement {
  #index: Index = {};
  #chosen: Choices = {};
  /** What each choice is called, for the status bar. */
  #names = new Map<string, string>();

  connectedCallback() {
    this.#index = JSON.parse(this.querySelector('[data-index]')!.textContent!);
    for (const button of this.#buttons()) {
      button.disabled = false;
      const key = `${button.dataset.filter}=${button.dataset.value}`;
      if (!this.#names.has(key)) this.#names.set(key, button.textContent!.trim());
    }

    const asked = new URLSearchParams(location.search);
    for (const group of GROUPS) {
      const value = asked.get(group);
      if (value && this.#names.has(`${group}=${value}`)) this.#chosen[group] = value;
    }
    this.#show();

    this.addEventListener('click', (event) => {
      const target = event.target as Element;
      if (target.closest('[data-clear]')) {
        this.#choose({});
        // The button has gone, so keyboard focus moves to the first filter.
        this.#buttons()[0]?.focus({ preventScroll: true });
        return;
      }
      const button = target.closest<HTMLButtonElement>('[data-filter]');
      if (!button || button.getAttribute('aria-disabled') === 'true') return;
      const group = button.dataset.filter as Group;
      const value = button.dataset.value!;
      // Cards above this one may come or go. Keep the button where it was on the screen.
      const before = button.getBoundingClientRect().top;
      this.#choose({ ...this.#chosen, [group]: this.#chosen[group] === value ? undefined : value });
      window.scrollBy({ top: button.getBoundingClientRect().top - before, behavior: 'instant' });
    });
  }

  #buttons = () => Array.from(this.querySelectorAll<HTMLButtonElement>('[data-filter]'));

  #matches = (choices: Choices) =>
    Object.keys(this.#index).filter((id) =>
      GROUPS.every((group) => !choices[group] || this.#index[id][group].includes(choices[group])),
    );

  #choose(choices: Choices) {
    this.#chosen = choices;
    const url = new URL(location.href);
    for (const group of GROUPS) {
      if (choices[group]) url.searchParams.set(group, choices[group]);
      else url.searchParams.delete(group);
    }
    url.hash = '';
    history.replaceState(null, '', url);
    this.#show();
  }

  #show() {
    const found = new Set(this.#matches(this.#chosen));
    const total = Object.keys(this.#index).length;
    for (const card of this.querySelectorAll<HTMLElement>('[data-results] > li')) card.hidden = !found.has(card.id);

    for (const button of this.#buttons()) {
      const group = button.dataset.filter as Group;
      const value = button.dataset.value!;
      const pressed = this.#chosen[group] === value;
      button.setAttribute('aria-pressed', String(pressed));
      const leadsNowhere = !pressed && this.#matches({ ...this.#chosen, [group]: value }).length === 0;
      button.toggleAttribute('aria-disabled', leadsNowhere);
      if (leadsNowhere) button.setAttribute('aria-disabled', 'true');
    }

    const chosen = GROUPS.flatMap((group) => (this.#chosen[group] ? [this.#names.get(`${group}=${this.#chosen[group]}`)!] : []));
    this.querySelector('[data-status]')!.textContent =
      chosen.length > 0 ? `${found.size} of ${total}: ${chosen.join(' + ')}` : `${total} pieces of work`;
    this.querySelector<HTMLElement>('[data-clear]')!.hidden = chosen.length === 0;
    this.querySelector<HTMLElement>('[data-empty]')!.hidden = found.size > 0;
  }
}

if (!customElements.get('work-explorer')) customElements.define('work-explorer', WorkExplorer);
