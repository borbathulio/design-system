import { LitElement, html, css, type PropertyValues } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { baseStyles, focusRing } from './shared.js';

/**
 * An on/off toggle that takes effect immediately. Uses `role="switch"` with `aria-checked`.
 *
 * @summary On/off toggle for settings.
 * @slot - Label text.
 * @fires ds-change - Fired when toggled. `detail: { checked }`.
 * @csspart track - The switch track (the focusable control).
 */
@customElement('ds-switch')
export class DsSwitch extends LitElement {
  static formAssociated = true;

  static styles = [
    baseStyles,
    css`
      :host {
        display: inline-block;
      }
      label {
        display: inline-flex;
        align-items: center;
        gap: var(--ds-space-3);
        font-size: var(--ds-font-size-md);
        cursor: pointer;
      }
      button {
        position: relative;
        flex: none;
        width: 2.75rem;
        height: 1.5rem;
        padding: 0;
        border: none;
        border-radius: var(--ds-radius-full);
        background: var(--ds-color-border-strong);
        cursor: pointer;
        transition: background-color var(--ds-duration-normal) var(--ds-easing);
      }
      button::after {
        content: '';
        position: absolute;
        top: 0.1875rem;
        left: 0.1875rem;
        width: 1.125rem;
        height: 1.125rem;
        border-radius: 50%;
        background: var(--ds-gray-0);
        box-shadow: var(--ds-shadow-sm);
        transition: transform var(--ds-duration-normal) var(--ds-easing);
      }
      button[aria-checked='true'] {
        background: var(--ds-color-accent);
      }
      button[aria-checked='true']::after {
        transform: translateX(1.25rem);
      }
      button:focus-visible {
        ${focusRing}
      }
      :host([disabled]) label {
        color: var(--ds-color-text-muted);
        cursor: not-allowed;
      }
      :host([disabled]) button {
        opacity: 0.5;
      }
      button:disabled {
        cursor: not-allowed;
      }
    `,
  ];

  @property({ type: Boolean, reflect: true }) checked = false;
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property() name = '';
  @property() value = 'on';

  private readonly internals: ElementInternals | undefined;

  constructor() {
    super();
    this.internals = this.attachInternals?.();
  }

  protected updated(changed: PropertyValues<this>) {
    if (changed.has('checked') || changed.has('value')) this.internals?.setFormValue(this.checked ? this.value : null);
  }

  formResetCallback() {
    this.checked = false;
  }

  override focus(options?: FocusOptions) {
    this.renderRoot.querySelector('button')?.focus(options);
  }

  /** Toggles the switch. Native button gives Space/Enter support. */
  toggle() {
    if (this.disabled) return;
    this.checked = !this.checked;
    this.dispatchEvent(new CustomEvent('ds-change', { detail: { checked: this.checked }, bubbles: true, composed: true }));
  }

  render() {
    return html`
      <label>
        <button
          part="track"
          type="button"
          role="switch"
          aria-checked=${this.checked ? 'true' : 'false'}
          ?disabled=${this.disabled}
          @click=${this.toggle}
        ></button>
        <slot></slot>
      </label>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-switch': DsSwitch;
  }
}
