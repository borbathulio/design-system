import { LitElement, html, css, type PropertyValues } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { live } from 'lit/directives/live.js';
import { baseStyles, focusRing } from './shared.js';

/**
 * A checkbox built on the native input, so keyboard and screen reader support come for free.
 *
 * @summary Binary choice with a label.
 * @slot - Label text.
 * @fires ds-change - Fired when toggled. `detail: { checked }`.
 * @csspart control - The native checkbox.
 */
@customElement('ds-checkbox')
export class DsCheckbox extends LitElement {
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
        gap: var(--ds-space-2);
        font-size: var(--ds-font-size-md);
        cursor: pointer;
      }
      input {
        appearance: none;
        margin: 0;
        width: 1.125rem;
        height: 1.125rem;
        flex: none;
        border: 1.5px solid var(--ds-color-border-strong);
        border-radius: var(--ds-radius-sm);
        background: var(--ds-color-surface) no-repeat center / 0.75rem;
        cursor: pointer;
        transition: background-color var(--ds-duration-fast) var(--ds-easing);
      }
      input:checked,
      input:indeterminate {
        background-color: var(--ds-color-accent);
        border-color: var(--ds-color-accent);
      }
      input:checked {
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='white' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3 8.5l3.5 3.5L13 4.5'/%3E%3C/svg%3E");
      }
      input:indeterminate {
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' stroke='white' stroke-width='2.5' stroke-linecap='round'%3E%3Cpath d='M4 8h8'/%3E%3C/svg%3E");
      }
      input:focus-visible {
        ${focusRing}
      }
      :host([disabled]) label {
        color: var(--ds-color-text-muted);
        cursor: not-allowed;
      }
      :host([disabled]) input {
        opacity: 0.5;
      }
      :host([disabled]) input {
        cursor: not-allowed;
      }
    `,
  ];

  @property({ type: Boolean, reflect: true }) checked = false;
  /** Mixed state, e.g. for a "select all" checkbox. */
  @property({ type: Boolean }) indeterminate = false;
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: Boolean, reflect: true }) required = false;
  @property() name = '';
  @property() value = 'on';

  @query('input') private input!: HTMLInputElement;
  private readonly internals: ElementInternals | undefined;

  constructor() {
    super();
    this.internals = this.attachInternals?.();
  }

  protected updated(changed: PropertyValues<this>) {
    if (changed.has('checked') || changed.has('required') || changed.has('value')) {
      this.internals?.setFormValue(this.checked ? this.value : null);
      if (this.required && !this.checked)
        this.internals?.setValidity({ valueMissing: true }, 'Please check this box.', this.input);
      else this.internals?.setValidity({});
    }
  }

  formResetCallback() {
    this.checked = false;
  }

  override focus(options?: FocusOptions) {
    this.input?.focus(options);
  }

  private onChange(e: Event) {
    const input = e.target as HTMLInputElement;
    this.checked = input.checked;
    this.indeterminate = false;
    this.dispatchEvent(new CustomEvent('ds-change', { detail: { checked: this.checked }, bubbles: true, composed: true }));
  }

  render() {
    return html`
      <label>
        <input
          part="control"
          type="checkbox"
          .checked=${live(this.checked)}
          .indeterminate=${this.indeterminate}
          ?disabled=${this.disabled}
          ?required=${this.required}
          @change=${this.onChange}
        />
        <slot></slot>
      </label>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-checkbox': DsCheckbox;
  }
}
