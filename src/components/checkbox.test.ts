import { describe, it, expect, vi } from 'vitest';
import { fixture, shadow } from '../test/fixture.js';
import './checkbox.js';
import type { DsCheckbox } from './checkbox.js';

describe('ds-checkbox', () => {
  it('toggles on click and emits ds-change', async () => {
    const el = await fixture<DsCheckbox>('<ds-checkbox>Accept terms</ds-checkbox>');
    const handler = vi.fn();
    el.addEventListener('ds-change', handler);
    shadow<HTMLInputElement>(el, 'input').click();
    await el.updateComplete;
    expect(el.checked).toBe(true);
    expect(el.hasAttribute('checked')).toBe(true);
    expect(handler.mock.calls[0][0].detail).toEqual({ checked: true });
  });

  it('reflects the checked property to the native input', async () => {
    const el = await fixture<DsCheckbox>('<ds-checkbox checked>Hi</ds-checkbox>');
    expect(shadow<HTMLInputElement>(el, 'input').checked).toBe(true);
  });

  it('supports indeterminate state', async () => {
    const el = await fixture<DsCheckbox>('<ds-checkbox>All</ds-checkbox>');
    el.indeterminate = true;
    await el.updateComplete;
    expect(shadow<HTMLInputElement>(el, 'input').indeterminate).toBe(true);
  });

  it('disables the native input', async () => {
    const el = await fixture<DsCheckbox>('<ds-checkbox disabled>Hi</ds-checkbox>');
    expect(shadow<HTMLInputElement>(el, 'input').disabled).toBe(true);
  });
});
