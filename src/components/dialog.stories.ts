import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './dialog.js';
import './button.js';
import type { DsDialog } from './dialog.js';

const open = (e: Event) => ((e.currentTarget as HTMLElement).nextElementSibling as DsDialog).show();
const close = (e: Event) => ((e.currentTarget as HTMLElement).closest('ds-dialog') as DsDialog).hide();

const meta: Meta = {
  title: 'Components/Dialog',
  component: 'ds-dialog',
  args: { heading: 'Delete project?', open: false },
  render: (a) => html`
    <ds-button variant="danger" @click=${open}>Delete project</ds-button>
    <ds-dialog heading=${a.heading} ?open=${a.open}>
      This will permanently delete the project and all of its files. This action cannot be undone.
      <ds-button slot="footer" variant="secondary" @click=${close}>Cancel</ds-button>
      <ds-button slot="footer" variant="danger" @click=${close}>Delete</ds-button>
    </ds-dialog>
  `,
};
export default meta;
type Story = StoryObj;

export const Default: Story = {};
export const Open: Story = { args: { open: true }, parameters: { docs: { story: { inline: false, iframeHeight: 360 } } } };
