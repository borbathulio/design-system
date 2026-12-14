import { css } from 'lit';

/** Base host styles shared by every component. */
export const baseStyles = css`
  :host {
    box-sizing: border-box;
    font-family: var(--ds-font-family);
    color: var(--ds-color-text);
  }
  :host([hidden]) {
    display: none !important;
  }
  *,
  *::before,
  *::after {
    box-sizing: inherit;
  }
`;

/** Visible keyboard focus indicator (WCAG 2.4.7). */
export const focusRing = css`
  outline: 2px solid var(--ds-color-focus-ring);
  outline-offset: 2px;
`;

let uid = 0;
/** Unique id for wiring label/description relationships inside a shadow root. */
export const nextId = (prefix: string) => `${prefix}-${++uid}`;
