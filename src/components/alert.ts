import { LitElement, html, css, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { baseStyles, focusRing } from './shared.js';

export type AlertVariant = 'info' | 'success' | 'warning' | 'danger';

const icons: Record<AlertVariant, string> = {
  info: 'M12 8h.01M11 12h1v4h1',
  success: 'M8 12.5l2.5 2.5L16 9.5',
  warning: 'M12 8v4m0 4h.01',
  danger: 'M15 9l-6 6m0-6l6 6',
};

/**
 * A message that communicates status. Warnings and errors use `role="alert"` (announced immediately);
 * info and success use `role="status"` (announced politely).
 *
 * @summary Inline status message.
 * @slot - Message body.
 * @fires ds-close - Fired when the dismiss button is pressed. Cancelable: call `preventDefault()` to keep it open.
 * @csspart base - The alert container.
 */
@customElement('ds-alert')
export class DsAlert extends LitElement {
  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
        --_fg: var(--ds-color-accent);
        --_bg: var(--ds-color-accent-subtle);
      }
      :host([variant='success']) { --_fg: var(--ds-color-success); --_bg: var(--ds-color-success-subtle); }
      :host([variant='warning']) { --_fg: var(--ds-color-warning); --_bg: var(--ds-color-warning-subtle); }
      :host([variant='danger']) { --_fg: var(--ds-color-danger); --_bg: var(--ds-color-danger-subtle); }
      .alert {
        display: flex;
        gap: var(--ds-space-3);
        align-items: flex-start;
        padding: var(--ds-space-3) var(--ds-space-4);
        border-radius: var(--ds-radius-md);
        border-left: 4px solid var(--_fg);
        background: var(--_bg);
        line-height: var(--ds-line-height-normal);
      }
      svg {
        flex: none;
        width: 1.5rem;
        height: 1.5rem;
        color: var(--_fg);
      }
      .content {
        flex: 1;
      }
      .heading {
        display: block;
        font-weight: var(--ds-font-weight-semibold);
      }
      .message {
        color: var(--ds-color-text);
        font-size: var(--ds-font-size-sm);
      }
      .close {
        flex: none;
        display: grid;
        place-items: center;
        width: 1.75rem;
        height: 1.75rem;
        padding: 0;
        border: none;
        border-radius: var(--ds-radius-sm);
        background: transparent;
        color: var(--ds-color-text-muted);
        font-size: 1.25rem;
        line-height: 1;
        cursor: pointer;
      }
      .close:hover {
        background: var(--ds-color-neutral-hover);
      }
      .close:focus-visible {
        ${focusRing}
      }
    `,
  ];

  @property({ reflect: true }) variant: AlertVariant = 'info';
  /** Bold title line. */
  @property() heading?: string;
  /** Shows a close button. */
  @property({ type: Boolean }) dismissible = false;

  private dismiss() {
    const event = new CustomEvent('ds-close', { bubbles: true, composed: true, cancelable: true });
    if (this.dispatchEvent(event)) this.hidden = true;
  }

  render() {
    const urgent = this.variant === 'warning' || this.variant === 'danger';
    return html`
      <div part="base" class="alert" role=${urgent ? 'alert' : 'status'}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9"></circle>
          <path d=${icons[this.variant] ?? icons.info}></path>
        </svg>
        <div class="content">
          ${this.heading ? html`<strong class="heading">${this.heading}</strong>` : nothing}
          <div class="message"><slot></slot></div>
        </div>
        ${this.dismissible
          ? html`<button class="close" type="button" aria-label="Dismiss" @click=${this.dismiss}>&times;</button>`
          : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-alert': DsAlert;
  }
}
