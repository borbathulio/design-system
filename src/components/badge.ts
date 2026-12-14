import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { baseStyles } from './shared.js';

export type BadgeVariant = 'neutral' | 'accent' | 'success' | 'warning' | 'danger';

/**
 * A small status label.
 *
 * @summary Compact status or category label.
 * @slot - Badge text.
 */
@customElement('ds-badge')
export class DsBadge extends LitElement {
  static styles = [
    baseStyles,
    css`
      :host {
        display: inline-flex;
        align-items: center;
        gap: var(--ds-space-1);
        padding: 0.125rem var(--ds-space-2);
        border-radius: var(--ds-radius-full);
        font-size: var(--ds-font-size-xs);
        font-weight: var(--ds-font-weight-semibold);
        line-height: var(--ds-line-height-normal);
        white-space: nowrap;
        background: var(--ds-color-neutral-subtle);
        color: var(--ds-color-text);
      }
      :host([variant='accent']) { background: var(--ds-color-accent-subtle); color: var(--ds-color-accent); }
      :host([variant='success']) { background: var(--ds-color-success-subtle); color: var(--ds-color-success); }
      :host([variant='warning']) { background: var(--ds-color-warning-subtle); color: var(--ds-color-warning); }
      :host([variant='danger']) { background: var(--ds-color-danger-subtle); color: var(--ds-color-danger); }
    `,
  ];

  @property({ reflect: true }) variant: BadgeVariant = 'neutral';

  render() {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-badge': DsBadge;
  }
}
