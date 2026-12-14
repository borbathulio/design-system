import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const meta: Meta = { title: 'Foundations/Tokens', tags: ['!autodocs'], parameters: { a11y: { test: 'off' } } };
export default meta;
type Story = StoryObj;

const semantic = [
  'bg', 'bg-subtle', 'surface', 'surface-raised', 'border', 'border-strong', 'text', 'text-muted',
  'accent', 'accent-hover', 'accent-subtle', 'success', 'success-subtle', 'warning', 'warning-subtle',
  'danger', 'danger-subtle', 'focus-ring',
];

const label = 'font: 500 12px var(--ds-font-family-mono); color: var(--ds-color-text-muted)';

export const Colors: Story = {
  render: () => html`
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:16px">
      ${semantic.map(
        (name) => html`
          <div>
            <div style="height:64px;border-radius:8px;border:1px solid var(--ds-color-border);background:var(--ds-color-${name})"></div>
            <div style="${label};margin-top:6px">--ds-color-${name}</div>
          </div>
        `,
      )}
    </div>
  `,
};

export const Spacing: Story = {
  render: () => html`
    <div style="display:flex;flex-direction:column;gap:10px">
      ${[1, 2, 3, 4, 5, 6, 8, 10, 12].map(
        (n) => html`
          <div style="display:flex;align-items:center;gap:16px">
            <code style="${label};width:120px">--ds-space-${n}</code>
            <div style="height:16px;width:var(--ds-space-${n});background:var(--ds-color-accent);border-radius:2px"></div>
          </div>
        `,
      )}
    </div>
  `,
};

export const Typography: Story = {
  render: () => html`
    <div style="display:flex;flex-direction:column;gap:12px">
      ${['2xl', 'xl', 'lg', 'md', 'sm', 'xs'].map(
        (s) => html`
          <div style="display:flex;align-items:baseline;gap:16px">
            <code style="${label};width:160px">--ds-font-size-${s}</code>
            <span style="font-size:var(--ds-font-size-${s});font-weight:var(--ds-font-weight-medium)">The quick brown fox jumps over the lazy dog</span>
          </div>
        `,
      )}
    </div>
  `,
};

export const RadiusAndShadow: Story = {
  name: 'Radius & Shadow',
  render: () => html`
    <div style="display:flex;gap:24px;flex-wrap:wrap">
      ${['sm', 'md', 'lg', 'full'].map(
        (r) => html`<div style="text-align:center">
          <div style="width:80px;height:80px;background:var(--ds-color-accent-subtle);border:2px solid var(--ds-color-accent);border-radius:var(--ds-radius-${r})"></div>
          <div style="${label};margin-top:6px">radius-${r}</div>
        </div>`,
      )}
      ${['sm', 'md', 'lg'].map(
        (s) => html`<div style="text-align:center">
          <div style="width:80px;height:80px;background:var(--ds-color-surface-raised);border-radius:8px;box-shadow:var(--ds-shadow-${s})"></div>
          <div style="${label};margin-top:6px">shadow-${s}</div>
        </div>`,
      )}
    </div>
  `,
};
