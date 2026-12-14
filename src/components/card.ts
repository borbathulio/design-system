import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { baseStyles } from './shared.js';

/**
 * A container that groups related content.
 *
 * @summary Surface for grouping content.
 * @slot media - Full-bleed image or media at the top.
 * @slot header - Title area.
 * @slot - Body content.
 * @slot footer - Actions area.
 * @csspart base - The card container.
 */
@customElement('ds-card')
export class DsCard extends LitElement {
  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
      }
      .card {
        display: flex;
        flex-direction: column;
        height: 100%;
        overflow: hidden;
        background: var(--ds-color-surface);
        border: 1px solid var(--ds-color-border);
        border-radius: var(--ds-radius-lg);
      }
      :host([elevated]) .card {
        border-color: transparent;
        background: var(--ds-color-surface-raised);
        box-shadow: var(--ds-shadow-md);
      }
      ::slotted([slot='media']) {
        display: block;
        width: 100%;
      }
      .header,
      .body,
      .footer {
        padding: var(--ds-space-4) var(--ds-space-5);
      }
      .header {
        font-size: var(--ds-font-size-lg);
        font-weight: var(--ds-font-weight-semibold);
        padding-bottom: 0;
      }
      .body {
        flex: 1;
        color: var(--ds-color-text-muted);
        line-height: var(--ds-line-height-normal);
      }
      .footer {
        display: flex;
        gap: var(--ds-space-2);
        justify-content: flex-end;
        border-top: 1px solid var(--ds-color-border);
      }
      .header:not(.has),
      .footer:not(.has) {
        display: none;
      }
    `,
  ];

  /** Uses a shadow instead of a border. */
  @property({ type: Boolean, reflect: true }) elevated = false;

  private onSlotChange(e: Event) {
    const slot = e.target as HTMLSlotElement;
    slot.parentElement!.classList.toggle('has', slot.assignedNodes().length > 0);
  }

  render() {
    return html`
      <div part="base" class="card">
        <slot name="media"></slot>
        <div class="header"><slot name="header" @slotchange=${this.onSlotChange}></slot></div>
        <div class="body"><slot></slot></div>
        <div class="footer"><slot name="footer" @slotchange=${this.onSlotChange}></slot></div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-card': DsCard;
  }
}
