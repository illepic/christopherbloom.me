/** Lets the buttons of a mode switch set the theme of the frame under them. */
class ModeSwitch extends HTMLElement {
  connectedCallback() {
    const frame = this.querySelector<HTMLElement>('[data-theme]')!;
    const buttons = Array.from(this.querySelectorAll<HTMLButtonElement>('[data-mode]'));
    for (const button of buttons) {
      button.disabled = false;
      button.addEventListener('click', () => {
        frame.dataset.theme = button.dataset.mode;
        for (const other of buttons) other.setAttribute('aria-pressed', String(other === button));
      });
    }
  }
}

if (!customElements.get('mode-switch')) customElements.define('mode-switch', ModeSwitch);
