import { describe, it, expect } from 'vitest';
import { fixture, shadow } from '../test/fixture.js';
import './alert.js';
import type { DsAlert } from './alert.js';

describe('ds-alert', () => {
  it('uses polite status role for info', async () => {
    const el = await fixture<DsAlert>('<ds-alert>Saved</ds-alert>');
    expect(shadow(el, '.alert').getAttribute('role')).toBe('status');
  });

  it('uses assertive alert role for danger', async () => {
    const el = await fixture<DsAlert>('<ds-alert variant="danger">Failed</ds-alert>');
    expect(shadow(el, '.alert').getAttribute('role')).toBe('alert');
  });

  it('hides itself when dismissed', async () => {
    const el = await fixture<DsAlert>('<ds-alert dismissible>Hi</ds-alert>');
    shadow<HTMLButtonElement>(el, '.close').click();
    expect(el.hidden).toBe(true);
  });

  it('stays visible when ds-close is canceled', async () => {
    const el = await fixture<DsAlert>('<ds-alert dismissible>Hi</ds-alert>');
    el.addEventListener('ds-close', (e) => e.preventDefault());
    shadow<HTMLButtonElement>(el, '.close').click();
    expect(el.hidden).toBe(false);
  });
});
