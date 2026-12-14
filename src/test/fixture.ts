import type { LitElement } from 'lit';

/** Renders markup into the document and waits for the first element to finish rendering. */
export async function fixture<T extends LitElement>(markup: string): Promise<T> {
  document.body.innerHTML = markup;
  const el = document.body.firstElementChild as T;
  await el.updateComplete;
  return el;
}

export const shadow = <E extends Element = HTMLElement>(el: LitElement, selector: string) =>
  el.shadowRoot!.querySelector(selector) as E;
