import { describe, it, expect, vi } from 'vitest';
import { fixture, shadow } from '../test/fixture.js';
import './dialog.js';
import type { DsDialog } from './dialog.js';

describe('ds-dialog', () => {
  it('is labelled by its heading', async () => {
    const el = await fixture<DsDialog>('<ds-dialog heading="Delete file?">Body</ds-dialog>');
    const dialog = shadow(el, 'dialog');
    const h2 = shadow(el, 'h2');
    expect(dialog.getAttribute('aria-labelledby')).toBe(h2.id);
    expect(h2.textContent).toBe('Delete file?');
  });

  it('opens and closes the native dialog', async () => {
    const el = await fixture<DsDialog>('<ds-dialog heading="Hi">Body</ds-dialog>');
    const dialog = shadow<HTMLDialogElement>(el, 'dialog');
    el.show();
    await el.updateComplete;
    expect(dialog.open).toBe(true);
    el.hide();
    await el.updateComplete;
    expect(dialog.open).toBe(false);
  });

  it('closes from the close button and emits ds-close', async () => {
    const el = await fixture<DsDialog>('<ds-dialog heading="Hi" open>Body</ds-dialog>');
    const handler = vi.fn();
    el.addEventListener('ds-close', handler);
    shadow<HTMLButtonElement>(el, '.close').click();
    await el.updateComplete;
    await new Promise((r) => setTimeout(r));
    expect(el.open).toBe(false);
    expect(handler).toHaveBeenCalledOnce();
  });
});
