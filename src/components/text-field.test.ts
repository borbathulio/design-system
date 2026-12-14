import { describe, it, expect, vi } from 'vitest';
import { fixture, shadow } from '../test/fixture.js';
import './text-field.js';
import type { DsTextField } from './text-field.js';

describe('ds-text-field', () => {
  it('associates the label with the input', async () => {
    const el = await fixture<DsTextField>('<ds-text-field label="Email"></ds-text-field>');
    const label = shadow<HTMLLabelElement>(el, 'label');
    const input = shadow<HTMLInputElement>(el, 'input');
    expect(label.htmlFor).toBe(input.id);
    expect(label.textContent).toContain('Email');
  });

  it('updates value and emits ds-input on typing', async () => {
    const el = await fixture<DsTextField>('<ds-text-field label="Name"></ds-text-field>');
    const handler = vi.fn();
    el.addEventListener('ds-input', handler);
    const input = shadow<HTMLInputElement>(el, 'input');
    input.value = 'Ada';
    input.dispatchEvent(new Event('input'));
    expect(el.value).toBe('Ada');
    expect(handler.mock.calls[0][0].detail).toEqual({ value: 'Ada' });
  });

  it('links hint and error via aria-describedby and marks invalid', async () => {
    const el = await fixture<DsTextField>(
      '<ds-text-field label="Email" hint="We never share it" error="Invalid email"></ds-text-field>',
    );
    const input = shadow<HTMLInputElement>(el, 'input');
    const ids = input.getAttribute('aria-describedby')!.split(' ');
    expect(ids).toHaveLength(2);
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(shadow(el, '.error').getAttribute('role')).toBe('alert');
    ids.forEach((id) => expect(el.shadowRoot!.getElementById(id)).toBeTruthy());
  });

  it('is not invalid without an error', async () => {
    const el = await fixture<DsTextField>('<ds-text-field label="Name"></ds-text-field>');
    const input = shadow<HTMLInputElement>(el, 'input');
    expect(input.getAttribute('aria-invalid')).toBe('false');
    expect(input.hasAttribute('aria-describedby')).toBe(false);
  });

  it('marks required fields', async () => {
    const el = await fixture<DsTextField>('<ds-text-field label="Name" required></ds-text-field>');
    expect(shadow<HTMLInputElement>(el, 'input').required).toBe(true);
    expect(shadow(el, '.required')).toBeTruthy();
  });
});
