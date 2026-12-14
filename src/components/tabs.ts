import { LitElement, html, css } from 'lit';
import { customElement, property, queryAssignedElements, state } from 'lit/decorators.js';
import { baseStyles, focusRing } from './shared.js';

/**
 * A panel inside `<ds-tabs>`. Its `label` becomes the tab text.
 *
 * @slot - Panel content.
 */
@customElement('ds-tab-panel')
export class DsTabPanel extends LitElement {
  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
        padding: var(--ds-space-4) 0;
      }
      :host(:focus-visible) {
        ${focusRing}
      }
    `,
  ];

  /** Text of the tab that controls this panel. */
  @property() label = '';

  connectedCallback() {
    super.connectedCallback();
    this.setAttribute('role', 'tabpanel');
    this.tabIndex = 0;
  }

  render() {
    return html`<slot></slot>`;
  }
}

/**
 * Tabs following the WAI-ARIA tabs pattern: arrow keys move between tabs,
 * Home/End jump to the first/last, and only the active tab is in the tab order.
 *
 * @summary Switch between related views.
 * @slot - `<ds-tab-panel>` elements.
 * @fires ds-tab-change - Fired when the active tab changes. `detail: { index }`.
 * @csspart tablist - The row of tabs.
 */
@customElement('ds-tabs')
export class DsTabs extends LitElement {
  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
      }
      [role='tablist'] {
        display: flex;
        gap: var(--ds-space-1);
        border-bottom: 1px solid var(--ds-color-border);
      }
      [role='tab'] {
        position: relative;
        padding: var(--ds-space-2) var(--ds-space-4);
        border: none;
        border-radius: var(--ds-radius-md) var(--ds-radius-md) 0 0;
        background: transparent;
        color: var(--ds-color-text-muted);
        font: inherit;
        font-weight: var(--ds-font-weight-medium);
        cursor: pointer;
      }
      [role='tab']:hover {
        color: var(--ds-color-text);
        background: var(--ds-color-neutral-subtle);
      }
      [role='tab'][aria-selected='true'] {
        color: var(--ds-color-accent);
      }
      [role='tab'][aria-selected='true']::after {
        content: '';
        position: absolute;
        inset: auto 0 -1px;
        height: 2px;
        background: var(--ds-color-accent);
      }
      [role='tab']:focus-visible {
        ${focusRing}
        outline-offset: -2px;
      }
    `,
  ];

  /** Index of the active tab. */
  @property({ type: Number, reflect: true }) selected = 0;
  /** Accessible name for the tab list. */
  @property() label = '';

  @queryAssignedElements({ selector: 'ds-tab-panel' }) private panels!: DsTabPanel[];
  @state() private labels: string[] = [];

  private onSlotChange() {
    this.labels = this.panels.map((p) => p.label);
    this.syncPanels();
  }

  protected firstUpdated() {
    this.onSlotChange();
  }

  protected updated() {
    this.syncPanels();
  }

  private syncPanels() {
    this.panels.forEach((panel, i) => {
      panel.hidden = i !== this.selected;
      // Shadow DOM ids can't be referenced from light DOM, so name the panel directly.
      panel.setAttribute('aria-label', panel.label);
    });
  }

  private select(index: number, focus = false) {
    const count = this.labels.length;
    if (!count) return;
    const next = (index + count) % count;
    if (next !== this.selected) {
      this.selected = next;
      this.dispatchEvent(new CustomEvent('ds-tab-change', { detail: { index: next }, bubbles: true, composed: true }));
    }
    if (focus) this.updateComplete.then(() => this.renderRoot.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus());
  }

  private onKeyDown(e: KeyboardEvent) {
    const moves: Record<string, number> = {
      ArrowRight: this.selected + 1,
      ArrowLeft: this.selected - 1,
      Home: 0,
      End: this.labels.length - 1,
    };
    if (!(e.key in moves)) return;
    e.preventDefault();
    this.select(moves[e.key], true);
  }

  render() {
    return html`
      <div part="tablist" role="tablist" aria-label=${this.label} @keydown=${this.onKeyDown}>
        ${this.labels.map(
          (label, i) => html`
            <button
              role="tab"
              type="button"
              aria-selected=${i === this.selected ? 'true' : 'false'}
              tabindex=${i === this.selected ? 0 : -1}
              @click=${() => this.select(i)}
            >
              ${label}
            </button>
          `,
        )}
      </div>
      <slot @slotchange=${this.onSlotChange}></slot>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ds-tabs': DsTabs;
    'ds-tab-panel': DsTabPanel;
  }
}
