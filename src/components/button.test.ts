import { describe, it, expect, vi } from 'vitest';
import { fixture, shadow } from '../test/fixture.js';
import './button.js';
import type { DsButton } from './button.js';

describe('ds-button', () => {
  it('renders a native button with defaults', async () => {
    const el = await fixture<DsButton>('<ds-button>Save</ds-button>');
    const btn = shadow<HTMLButtonElement>(el, 'button');
    expect(btn).toBeTruthy();
    expect(btn.className).toContain('primary');
    expect(btn.className).toContain('md');
    expect(el.getAttribute('variant')).toBe('primary');
  });

  it('applies variant and size', async () => {
    const el = await fixture<DsButton>('<ds-button variant="danger" size="lg">Delete</ds-button>');
    expect(shadow(el, 'button').className).toBe('danger lg');
  });

  it('disables the inner button', async () => {
    const el = await fixture<DsButton>('<ds-button disabled>Save</ds-button>');
    expect(shadow<HTMLButtonElement>(el, 'button').disabled).toBe(true);
  });

  it('marks loading state as busy and blocks clicks', async () => {
    const el = await fixture<DsButton>('<ds-button loading>Save</ds-button>');
    const onClick = vi.fn();
    el.addEventListener('click', onClick);
    const btn = shadow<HTMLButtonElement>(el, 'button');
    expect(btn.getAttribute('aria-busy')).toBe('true');
    expect(shadow(el, '.spinner')).toBeTruthy();
    btn.click();
    expect(onClick).not.toHaveBeenCalled();
  });

  it('uses label as accessible name for icon-only buttons', async () => {
    const el = await fixture<DsButton>('<ds-button label="Close">×</ds-button>');
    expect(shadow(el, 'button').getAttribute('aria-label')).toBe('Close');
  });

  it('submits the parent form when type="submit"', async () => {
    document.body.innerHTML = '<form><ds-button type="submit">Send</ds-button></form>';
    const form = document.querySelector('form')!;
    const el = form.querySelector('ds-button')!;
    await el.updateComplete;
    const requestSubmit = vi.spyOn(form, 'requestSubmit').mockImplementation(() => {});
    shadow<HTMLButtonElement>(el, 'button').click();
    expect(requestSubmit).toHaveBeenCalledOnce();
  });
});
