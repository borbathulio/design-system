import { LitElement, html, css, nothing, type PropertyValues } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { baseStyles, focusRing, nextId } from './shared.js';

/**
 * A modal dialog built on the native `<dialog>` element, which provides focus trapping,
 * `Escape` to close, an inert background and focus restoration.
 *
 * @summary Modal dialog.
 * @slot - Dialog body.
 * @slot footer - Actions, e.g. Cancel / Confirm buttons.
 * @fires ds-close - Fired when the dialog closes (Escape, close button, backdrop click or `hide()`).
 * @csspart panel - The dialog panel.
 */
@customElement('ds-dialog')
export class DsDialog extends LitElement {
  static styles = [
    baseStyles,
    css`
      dialog {
        width: min(32rem, calc(100vw - 2rem));
        max-height: calc(100vh - 4rem);
        padding: 0;
        border: none;
        border-radius: var(--ds-radius-lg);
        background: var(--ds-color-surface-raised);
        color: var(--ds-color-text);
        box-shadow: var(--ds-shadow-lg);
      }
      dialog::backdrop {
        background: var(--ds-color-backdrop);
      }
      dialog[open] {
        animation: enter var(--ds-duration-normal) var(--ds-easing);
      }
      @keyframes enter {
        from { opacity: 0; transform: translateY(0.5rem) scale(0.98); }
      }
      header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--ds-space-4);
        padding: var(--ds-space-5) var(--ds-space-6) 0;
      }
      h2 {
        margin: 0;
        font-size: var(--ds-font-size-xl);
        font-weight: var(--ds-font-weight-semibold);
      }
      .body {
        padding: var(--ds-space-4) var(--ds-space-6);
        color: var(--ds-color-text-muted);
        line-height: var(--ds-line-height-normal);
      }
      footer {
        display: flex;
        justify-content: flex-end;
        gap: var(--ds-space-2);
        padding: 0 var(--ds-space-6) var(--ds-space-5);
      }
      .close {
        display: grid;
        place-items: center;
        width: 2rem;
        height: 2rem;
        padding: 0;
        border: none;
        border-radius: var(--ds-radius-sm);
        background: transparent;
        color: var(--ds-color-text-muted);
        font-size: 1.5rem;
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

  @property({ type: Boolean, reflect: true }) open = false;
  /** Dialog title. Also used as its accessible name. */
  @property() heading = '';
  /** Close when the backdrop is clicked. */
  @property({ type: Boolean, attribute: 'close-on-backdrop' }) closeOnBackdrop = true;

  @query('dialog') private dialog!: HTMLDialogElement;
  private readonly headingId = nextId('ds-dialog-title');

  show() {
    this.open = true;
  }

  hide() {
    this.open = false;
  }

  protected updated(changed: PropertyValues<this>) {
    if (!changed.has('open')) return;
    if (this.open && !this.dialog.open) this.dialog.showModal();
    else if (!this.open && this.dialog.open) this.dialog.close();
  }

  // Native close (Escape, form method=dialog, close()) — keep `open` in sync and notify.
  private onClose() {
    this.open = false;
    this.dispatchEvent(new CustomEvent('ds-close', { bubbles: true, composed: true }));
  }

  private onClick(e: MouseEvent) {
    if (this.closeOnBackdrop && e.target === this.dialog) this.hide();
  }

  render() {
    return html`
      <dialog
        part="panel"
        aria-labelledby=${this.heading ? this.headingId : nothing}
        @close=${this.onClose}
        @click=${this.onClick}
      >
        <header>
          <h2 id=${this.headingId}>${this.heading}</h2>
          <button class="close" type="button" aria-label="Close dialog" @click=${this.hide}>&times;</button>
        </header>
        <div class="body"><slot></slot></div>
        <footer><slot name="footer"></slot></footer>
      </dialog>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-dialog': DsDialog;
  }
}
