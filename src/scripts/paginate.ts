/**
 * Lays the résumé out on Letter sheets and sizes the type so the sheets are full.
 *
 * The same sheets are shown on screen and printed to PDF, so what the page shows
 * is what the PDF holds. Content is copied from a template into one sheet after
 * another. A block of work and its technologies move together, jobs and sections
 * carry over between blocks, and a heading never ends a sheet.
 */

/** Blocks that may be divided between two sheets. Everything else moves whole. */
const DIVISIBLE = 'section, .resume-section-body, .resume-job';
/** Blocks that stay with whatever follows them. */
const KEEP_WITH_NEXT = 'h2, .resume-job-head';

/** Type size in points, searched in steps of 0.05. */
const SIZE = { min: 8.4, max: 10, step: 0.05 };
/** Multiplier on the gaps between blocks, searched in steps of 0.02. */
const STRETCH = { min: 1, max: 2, step: 0.02 };
/** A sheet this close to full has its sections spread to reach the bottom margin. */
const FLUSH_WITHIN = 0.08;

/** A box may stand taller than the text beside it by this share of a row of tags. */
const TAG_OVERHANG = 0.75;
/** Rows of tags in a box that has no text beside it. */
const TAG_ROWS = 2;

/**
 * Show as many technology tags as fit. Tags are tried in order, and one that would
 * start a row too many is passed over, so a shorter one after it can fill the gap.
 */
function fitTags(root: HTMLElement, overhang: number) {
  for (const list of root.querySelectorAll<HTMLElement>('.resume-tech')) {
    const tags = Array.from(list.children) as HTMLElement[];
    if (tags.length === 0) continue;
    tags[0].hidden = false;
    const gap = parseFloat(getComputedStyle(list).rowGap) || 0;
    const row = tags[0].getBoundingClientRect().height + gap;

    let allowed = TAG_ROWS;
    const text = list.closest('.resume-work')?.querySelector('.resume-bullets');
    if (text) {
      const box = list.closest<HTMLElement>('.resume-box')!;
      const padding = parseFloat(getComputedStyle(box).paddingBottom);
      const room = text.getBoundingClientRect().bottom - padding - list.getBoundingClientRect().top;
      allowed = Math.max(1, Math.floor((room + gap) / row + overhang));
    }

    const rows = () => new Set(tags.filter((tag) => !tag.hidden).map((tag) => tag.offsetTop)).size;
    for (const tag of tags) {
      if (!tag.hidden) continue;
      tag.hidden = false;
      if (rows() > allowed) tag.hidden = true;
    }
  }
}

/** Copy the template into as many sheets as it needs, and return them. */
function build(template: HTMLElement, host: HTMLElement): HTMLElement[] {
  const sheets: HTMLElement[] = [];
  // The open blocks on the current sheet, outermost first. chain[0] is the sheet's content box.
  let chain: HTMLElement[] = [];
  let filled = false;

  const newSheet = () => {
    const sheet = document.createElement('div');
    sheet.className = 'sheet-page';
    sheet.dataset.theme = 'paper';
    const content = template.cloneNode(false) as HTMLElement;
    sheet.append(content);
    host.append(sheet);
    sheets.push(sheet);
    filled = false;
    return content;
  };

  const overflows = (block: Element) =>
    block.getBoundingClientRect().bottom > chain[0].getBoundingClientRect().bottom + 0.5;

  const nextSheet = () => {
    const before = chain;
    chain = [newSheet()];
    for (const open of before.slice(1)) {
      const shell = open.cloneNode(false) as HTMLElement;
      shell.dataset.continued = '';
      chain.at(-1)!.append(shell);
      chain.push(shell);
    }
    // Headings left at the foot of the old sheet come along, and so does any block left empty.
    for (let depth = before.length - 1; depth >= 1; depth--) {
      const left = before[depth];
      const moved: Element[] = [];
      while (left.lastElementChild?.matches(KEEP_WITH_NEXT)) {
        moved.unshift(left.lastElementChild);
        left.lastElementChild.remove();
      }
      chain[depth].prepend(...moved);
      if (moved.length > 0) filled = true;
      if (left.childElementCount > 0) break;
      left.remove();
      delete chain[depth].dataset.continued;
    }
  };

  const pour = (source: Element, depth: number) => {
    for (const child of Array.from(source.children)) {
      if (child.matches(DIVISIBLE)) {
        const shell = child.cloneNode(false) as HTMLElement;
        chain[depth].append(shell);
        chain.push(shell);
        pour(child, depth + 1);
        const closed = chain.pop()!;
        if (closed.childElementCount === 0) closed.remove();
      } else {
        const block = child.cloneNode(true) as HTMLElement;
        chain[depth].append(block);
        for (const tag of block.querySelectorAll<HTMLElement>('.resume-tech li')) tag.hidden = true;
        fitTags(block, TAG_OVERHANG);
        if (filled && overflows(block)) {
          block.remove();
          nextSheet();
          chain[depth].append(block);
        }
        filled = true;
      }
    }
  };

  host.replaceChildren();
  chain = [newSheet()];
  pour(template, 0);
  return sheets;
}

/** The share of a sheet's height that is left empty under its last block. */
function slack(sheet: HTMLElement): number {
  const content = sheet.firstElementChild!;
  const last = content.lastElementChild;
  if (!last) return 1;
  const box = content.getBoundingClientRect();
  return (box.bottom - last.getBoundingClientRect().bottom) / box.height;
}

/** The largest value on a stepped scale that passes the test, assuming smaller values pass more easily. */
function largest(scale: { min: number; max: number; step: number }, passes: (value: number) => boolean): number {
  const at = (index: number) => Number((scale.min + index * scale.step).toFixed(2));
  let low = 0;
  let high = Math.round((scale.max - scale.min) / scale.step);
  if (passes(at(high))) return at(high);
  while (high - low > 1) {
    const middle = (low + high) >> 1;
    if (passes(at(middle))) low = middle;
    else high = middle;
  }
  return at(low);
}

/**
 * Fill the wanted number of sheets: first the largest type that fits on them, then,
 * sheet by sheet, the widest gaps that still fit, then spread what little is left over.
 */
export function paginate(host: HTMLElement, template: HTMLElement) {
  const wanted = Number(host.dataset.pages) || 2;
  const layOut = (size: number) => {
    host.style.setProperty('--resume-size', `${size}pt`);
    return build(template, host);
  };

  host.dataset.layout = 'paged';
  const size = largest(SIZE, (value) => layOut(value).length <= wanted);
  const sheets = layOut(size);

  for (const sheet of sheets) {
    const fits = (stretch: number) => {
      sheet.style.setProperty('--resume-stretch', String(stretch));
      return slack(sheet) >= 0;
    };
    fits(largest(STRETCH, fits));
    // Wider gaps make the text taller, which can leave room for another row. Never grow the block here.
    fitTags(sheet, 0);
    sheet.toggleAttribute('data-flush', slack(sheet) < FLUSH_WITHIN);
  }

  // Read by the PDF script, which reports how each résumé came out.
  host.dataset.sheets = String(sheets.length);
  host.dataset.size = String(size);
  host.dataset.fill = String(Math.round((1 - slack(sheets.at(-1)!)) * 100));
}

/** Show the résumé as one flowing column, for screens narrower than a sheet. */
export function flow(host: HTMLElement, template: HTMLElement) {
  host.style.removeProperty('--resume-size');
  host.replaceChildren(template.cloneNode(true));
  host.dataset.layout = 'flow';
}
