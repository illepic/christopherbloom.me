/**
 * Moves the pretend window of a fluid demo. It starts at the width of the reader's own window.
 * The slider's width goes into one CSS variable, and the demo's own styles work the sizes out
 * from the tokens. This reads back what they came to and marks the breakpoints the width has passed.
 */
class FluidDemo extends HTMLElement {
  connectedCallback() {
    const slider = this.querySelector<HTMLInputElement>('input[type="range"]')!;
    slider.disabled = false;
    // The browser keeps the number inside the slider's two ends.
    slider.valueAsNumber = window.innerWidth;
    slider.addEventListener('input', () => this.#show(slider.valueAsNumber));
    this.#show(slider.valueAsNumber);
  }

  #show(width: number) {
    this.style.setProperty('--window-width', `${width}px`);
    this.querySelector('[data-width]')!.textContent = `${width}px`;

    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    for (const part of this.querySelectorAll<HTMLElement>('[data-fluid]')) {
      const style = getComputedStyle(part);
      // The page shows the margin; everything else shows a type size.
      const size = parseFloat(part.classList.contains('fluid-page') ? style.marginLeft : style.fontSize);
      const output = this.querySelector(`[data-for="${part.dataset.fluid}"]`);
      if (output) output.textContent = `${Math.round((size / rem) * 100) / 100}rem`;
    }

    for (const mark of this.querySelectorAll<HTMLElement>('[data-at]')) {
      mark.toggleAttribute('data-passed', width >= Number(mark.dataset.at));
    }
  }
}

if (!customElements.get('fluid-demo')) customElements.define('fluid-demo', FluidDemo);
