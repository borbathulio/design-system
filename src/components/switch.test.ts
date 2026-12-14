import { describe, it, expect, vi } from 'vitest';
import { fixture, shadow } from '../test/fixture.js';
import './switch.js';
import type { DsSwitch } from './switch.js';

describe('ds-switch', () => {
  it('exposes role="switch" with aria-checked', async () => {
    const el = await fixture<DsSwitch>('<ds-switch>Wi-Fi</ds-switch>');
    const btn = shadow(el, 'button');
    expect(btn.getAttribute('role')).toBe('switch');
    expect(btn.getAttribute('aria-checked')).toBe('false');
  });

  it('toggles on click and emits ds-change', async () => {
    const el = await fixture<DsSwitch>('<ds-switch>Wi-Fi</ds-switch>');
    const handler = vi.fn();
    el.addEventListener('ds-change', handler);
    shadow<HTMLButtonElement>(el, 'button').click();
    await el.updateComplete;
    expect(el.checked).toBe(true);
    expect(shadow(el, 'button').getAttribute('aria-checked')).toBe('true');
    expect(handler).toHaveBeenCalledOnce();
  });

  it('does not toggle when disabled', async () => {
    const el = await fixture<DsSwitch>('<ds-switch disabled>Wi-Fi</ds-switch>');
    el.toggle();
    expect(el.checked).toBe(false);
  });
});
