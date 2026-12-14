import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './switch.js';

const meta: Meta = {
  title: 'Components/Switch',
  component: 'ds-switch',
  args: { checked: false, disabled: false },
  render: (a) => html`<ds-switch ?checked=${a.checked} ?disabled=${a.disabled}>Email notifications</ds-switch>`,
};
export default meta;
type Story = StoryObj;

export const Default: Story = {};
export const States: Story = {
  render: () => html`
    <div style="display:flex;flex-direction:column;gap:12px">
      <ds-switch>Off</ds-switch>
      <ds-switch checked>On</ds-switch>
      <ds-switch disabled>Disabled</ds-switch>
    </div>
  `,
};
