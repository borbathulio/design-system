import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './checkbox.js';

const meta: Meta = {
  title: 'Components/Checkbox',
  component: 'ds-checkbox',
  args: { checked: false, indeterminate: false, disabled: false },
  render: (a) => html`<ds-checkbox ?checked=${a.checked} .indeterminate=${a.indeterminate} ?disabled=${a.disabled}>Accept terms and conditions</ds-checkbox>`,
};
export default meta;
type Story = StoryObj;

export const Default: Story = {};
export const States: Story = {
  render: () => html`
    <div style="display:flex;flex-direction:column;gap:12px">
      <ds-checkbox>Unchecked</ds-checkbox>
      <ds-checkbox checked>Checked</ds-checkbox>
      <ds-checkbox .indeterminate=${true}>Indeterminate</ds-checkbox>
      <ds-checkbox disabled>Disabled</ds-checkbox>
    </div>
  `,
};
