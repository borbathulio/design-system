import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { baseStyles, focusRing } from './shared.js';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

/**
 * A button for triggering actions.
 *
 * @summary Triggers an action or submits a form.
 * @slot - Button label.
 * @slot prefix - Icon before the label.
 * @slot suffix - Icon after the label.
 * @csspart button - The native button element.
 */
@customElement('ds-button')
export class DsButton extends LitElement {
  static styles = [
    baseStyles,
    css`
      :host {
        display: inline-block;
      }
      button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: var(--ds-space-2);
        width: 100%;
        border: 1px solid transparent;
        border-radius: var(--ds-radius-md);
        font: inherit;
        font-weight: var(--ds-font-weight-semibold);
        line-height: var(--ds-line-height-tight);
        cursor: pointer;
        transition:
          background-color var(--ds-duration-fast) var(--ds-easing),
          border-color var(--ds-duration-fast) var(--ds-easing),
          color var(--ds-duration-fast) var(--ds-easing);
      }
      button:focus-visible {
        ${focusRing}
      }
      button:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .sm { padding: var(--ds-space-1) var(--ds-space-3); font-size: var(--ds-font-size-sm); min-height: 2rem; }
      .md { padding: var(--ds-space-2) var(--ds-space-4); font-size: var(--ds-font-size-md); min-height: 2.5rem; }
      .lg { padding: var(--ds-space-3) var(--ds-space-6); font-size: var(--ds-font-size-lg); min-height: 3rem; }

      .primary { background: var(--ds-color-accent); color: var(--ds-color-text-on-accent); }
      .primary:hover:not(:disabled) { background: var(--ds-color-accent-hover); }
      .secondary { background: var(--ds-color-surface); color: var(--ds-color-text); border-color: var(--ds-color-border-strong); }
      .secondary:hover:not(:disabled) { background: var(--ds-color-neutral-subtle); }
      .ghost { background: transparent; color: var(--ds-color-accent); }
      .ghost:hover:not(:disabled) { background: var(--ds-color-accent-subtle); }
      .danger { background: var(--ds-color-danger); color: var(--ds-color-text-on-accent); }
      .danger:hover:not(:disabled) { background: var(--ds-color-danger-hover); }

      .spinner {
        width: 1em;
        height: 1em;
        border: 2px solid currentColor;
        border-right-color: transparent;
        border-radius: 50%;
        animation: spin 0.7s linear infinite;
      }
      @keyframes spin { to { transform: rotate(360deg); } }
    `,
  ];

  /** Visual style. */
  @property({ reflect: true }) variant: ButtonVariant = 'primary';
  /** Size of the button. */
  @property({ reflect: true }) size: ButtonSize = 'md';
  /** Native button type. `submit` and `reset` act on the closest parent form. */
  @property() type: 'button' | 'submit' | 'reset' = 'button';
  @property({ type: Boolean, reflect: true }) disabled = false;
  /** Shows a spinner, sets `aria-busy` and blocks clicks. */
  @property({ type: Boolean, reflect: true }) loading = false;
  /** Accessible name for icon-only buttons. */
  @property() label?: string;

  private handleClick(e: MouseEvent) {
    if (this.disabled || this.loading) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }
    // A button inside Shadow DOM is not associated with the light-DOM form.
    const form = this.closest('form');
    if (form && this.type === 'submit') form.requestSubmit();
    if (form && this.type === 'reset') form.reset();
  }

  override focus(options?: FocusOptions) {
    this.renderRoot.querySelector('button')?.focus(options);
  }

  render() {
    return html`
      <button
        part="button"
        class="${this.variant} ${this.size}"
        type="button"
        ?disabled=${this.disabled}
        aria-busy=${this.loading ? 'true' : 'false'}
        aria-label=${ifDefined(this.label)}
        @click=${this.handleClick}
      >
        ${this.loading ? html`<span class="spinner" aria-hidden="true"></span>` : html`<slot name="prefix"></slot>`}
        <slot></slot>
        <slot name="suffix"></slot>
      </button>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-button': DsButton;
  }
}
