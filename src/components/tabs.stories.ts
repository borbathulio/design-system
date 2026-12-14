import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './tabs.js';

const meta: Meta = {
  title: 'Components/Tabs',
  component: 'ds-tabs',
  subcomponents: { TabPanel: 'ds-tab-panel' },
  args: { selected: 0 },
  render: (a) => html`
    <ds-tabs label="Account settings" selected=${a.selected} style="max-width:560px">
      <ds-tab-panel label="Profile">Update your name, avatar and bio.</ds-tab-panel>
      <ds-tab-panel label="Security">Manage your password and two-factor authentication.</ds-tab-panel>
      <ds-tab-panel label="Billing">View invoices and change your plan.</ds-tab-panel>
    </ds-tabs>
  `,
};
export default meta;
type Story = StoryObj;

export const Default: Story = {};
