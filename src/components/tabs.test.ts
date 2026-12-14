import { describe, it, expect, vi } from 'vitest';
import { fixture } from '../test/fixture.js';
import './tabs.js';
import type { DsTabs } from './tabs.js';

const markup = `
  <ds-tabs label="Settings">
    <ds-tab-panel label="Profile">Profile content</ds-tab-panel>
    <ds-tab-panel label="Security">Security content</ds-tab-panel>
    <ds-tab-panel label="Billing">Billing content</ds-tab-panel>
  </ds-tabs>`;

async function setup() {
  const el = await fixture<DsTabs>(markup.trim());
  await new Promise((r) => setTimeout(r)); // let slotchange fire
  await el.updateComplete;
  const tabs = () => [...el.shadowRoot!.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const panels = [...el.querySelectorAll('ds-tab-panel')];
  return { el, tabs, panels };
}

describe('ds-tabs', () => {
  it('renders one tab per panel and shows only the selected panel', async () => {
    const { tabs, panels } = await setup();
    expect(tabs().map((t) => t.textContent!.trim())).toEqual(['Profile', 'Security', 'Billing']);
    expect(panels.map((p) => p.hidden)).toEqual([false, true, true]);
    expect(panels[0].getAttribute('role')).toBe('tabpanel');
  });

  it('uses roving tabindex', async () => {
    const { tabs } = await setup();
    expect(tabs().map((t) => t.tabIndex)).toEqual([0, -1, -1]);
    expect(tabs()[0].getAttribute('aria-selected')).toBe('true');
  });

  it('moves with arrow keys, wraps, and supports Home/End', async () => {
    const { el, tabs, panels } = await setup();
    const handler = vi.fn();
    el.addEventListener('ds-tab-change', handler);
    const press = async (key: string) => {
      el.shadowRoot!.querySelector('[role="tablist"]')!.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
      await el.updateComplete;
    };
    await press('ArrowRight');
    expect(el.selected).toBe(1);
    expect(panels[1].hidden).toBe(false);
    await press('ArrowLeft');
    await press('ArrowLeft');
    expect(el.selected).toBe(2);
    await press('Home');
    expect(el.selected).toBe(0);
    await press('End');
    expect(el.selected).toBe(2);
    expect(tabs()[2].tabIndex).toBe(0);
    expect(handler).toHaveBeenCalledTimes(5);
  });

  it('selects a tab on click', async () => {
    const { el, tabs } = await setup();
    tabs()[1].click();
    await el.updateComplete;
    expect(el.selected).toBe(1);
  });
});
