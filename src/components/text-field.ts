import { LitElement, html, css, nothing, type PropertyValues } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { live } from 'lit/directives/live.js';
import { baseStyles, focusRing, nextId } from './shared.js';

/**
 * A labelled single-line text input that participates in native forms.
 *
 * @summary Text input with label, hint and error message.
 * @fires ds-input - Fired on every keystroke. `detail: { value }`.
 * @fires ds-change - Fired when the value is committed. `detail: { value }`.
 * @csspart input - The native input element.
 */
@customElement('ds-text-field')
export class DsTextField extends LitElement {
  static formAssociated = true;

  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
      }
      .field {
        display: flex;
        flex-direction: column;
        gap: var(--ds-space-1);
      }
      label {
        font-size: var(--ds-font-size-sm);
        font-weight: var(--ds-font-weight-medium);
      }
      .required {
        color: var(--ds-color-danger);
      }
      input {
        font: inherit;
        font-size: var(--ds-font-size-md);
        color: var(--ds-color-text);
        background: var(--ds-color-surface);
        border: 1px solid var(--ds-color-border-strong);
        border-radius: var(--ds-radius-md);
        padding: var(--ds-space-2) var(--ds-space-3);
        min-height: 2.5rem;
        transition: border-color var(--ds-duration-fast) var(--ds-easing);
      }
      input::placeholder {
        color: var(--ds-color-text-muted);
      }
      input:hover:not(:disabled) {
        border-color: var(--ds-color-text-muted);
      }
      input:focus-visible {
        ${focusRing}
        outline-offset: 0;
        border-color: var(--ds-color-focus-ring);
      }
      input:disabled {
        opacity: 0.5;
        cursor: not-allowed;
        background: var(--ds-color-bg-subtle);
      }
      input[aria-invalid='true'] {
        border-color: var(--ds-color-danger);
      }
      .hint,
      .error {
        font-size: var(--ds-font-size-sm);
        margin: 0;
      }
      .hint {
        color: var(--ds-color-text-muted);
      }
      .error {
        color: var(--ds-color-danger);
      }
    `,
  ];

  /** Visible label. Required for accessibility. */
  @property() label = '';
  @property() name = '';
  @property() value = '';
  @property() type: 'text' | 'email' | 'password' | 'search' | 'tel' | 'url' | 'number' = 'text';
  @property() placeholder?: string;
  @property() autocomplete?: string;
  /** Helper text shown under the input. */
  @property() hint?: string;
  /** Error message. When set the field is marked invalid and announced to screen readers. */
  @property() error?: string;
  @property({ type: Boolean, reflect: true }) required = false;
  @property({ type: Boolean, reflect: true }) disabled = false;

  @query('input') private input!: HTMLInputElement;

  private readonly internals: ElementInternals | undefined;
  private readonly inputId = nextId('ds-text-field');

  constructor() {
    super();
    // attachInternals is missing in some older browsers and test DOMs.
    this.internals = this.attachInternals?.();
  }

  protected updated(changed: PropertyValues<this>) {
    if (changed.has('value') || changed.has('required') || changed.has('error')) {
      this.internals?.setFormValue(this.value);
      if (this.error) this.internals?.setValidity({ customError: true }, this.error, this.input);
      else if (this.required && !this.value)
        this.internals?.setValidity({ valueMissing: true }, 'Please fill out this field.', this.input);
      else this.internals?.setValidity({});
    }
  }

  /** Called by the browser when the parent form is reset. */
  formResetCallback() {
    this.value = '';
  }

  override focus(options?: FocusOptions) {
    this.input?.focus(options);
  }

  private onInput(e: Event) {
    this.value = (e.target as HTMLInputElement).value;
    this.dispatchEvent(new CustomEvent('ds-input', { detail: { value: this.value }, bubbles: true, composed: true }));
  }

  private onChange() {
    this.dispatchEvent(new CustomEvent('ds-change', { detail: { value: this.value }, bubbles: true, composed: true }));
  }

  render() {
    const hintId = `${this.inputId}-hint`;
    const errorId = `${this.inputId}-error`;
    const describedBy = [this.hint ? hintId : '', this.error ? errorId : ''].filter(Boolean).join(' ');
    return html`
      <div class="field">
        <label for=${this.inputId}>
          ${this.label}${this.required ? html`<span class="required" aria-hidden="true"> *</span>` : nothing}
        </label>
        <input
          part="input"
          id=${this.inputId}
          name=${ifDefined(this.name || undefined)}
          type=${this.type}
          .value=${live(this.value)}
          placeholder=${ifDefined(this.placeholder)}
          autocomplete=${ifDefined(this.autocomplete) as never}
          ?required=${this.required}
          ?disabled=${this.disabled}
          aria-invalid=${this.error ? 'true' : 'false'}
          aria-describedby=${ifDefined(describedBy || undefined)}
          @input=${this.onInput}
          @change=${this.onChange}
        />
        ${this.hint ? html`<p class="hint" id=${hintId}>${this.hint}</p>` : nothing}
        ${this.error ? html`<p class="error" id=${errorId} role="alert">${this.error}</p>` : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-text-field': DsTextField;
  }
}
