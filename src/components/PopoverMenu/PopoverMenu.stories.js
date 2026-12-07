import React from 'react';
import { action } from 'storybook/actions';
import { screen } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import DeleteForeverRoundedIcon from '@material-ui/icons/DeleteForeverRounded';
import EditRoundedIcon from '@material-ui/icons/EditRounded';

import PopoverMenu from './PopoverMenu';

export default {
  title: 'Popover Menu',
  component: PopoverMenu,
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2134-253',
    },
  },
};

const items = [
  {
    icon: EditRoundedIcon,
    iconLabel: 'Edit',
    iconPosition: 'left',
    id: 'edit',
    variant: 'actionListItem',
    onClick: action('"Edit" called'),
    text: 'Edit patient details',
  },
  {
    icon: DeleteForeverRoundedIcon,
    iconLabel: 'Delete',
    iconPosition: 'left',
    id: 'delete',
    variant: 'actionListItemDanger',
    onClick: action('"Delete" called'),
    text: 'Remove patient',
  },
];

const argTypes = {
  id: { control: 'text' },
  iconLabel: { control: 'text' },
  popoverWidth: { control: 'text' },
  anchorOrigin: { control: 'object' },
  transformOrigin: { control: 'object' },
};

const render = (args) => <PopoverMenu {...args} />;

export const Closed = {
  args: { id: 'action-menu', items },
  argTypes,
  render,
  name: 'Closed',
};

export const Open = {
  args: { id: 'action-menu', items },
  argTypes,
  render,
  play: async () => {
    await userEvent.click(await screen.findByLabelText('more actions'));
    await screen.findByText('Edit patient details');
  },
  name: 'Open',
};

export const ItemStates = {
  args: {
    id: 'action-menu',
    items: [
      items[0],
      { ...items[0], id: 'archive', text: 'Archive patient', disabled: true },
      { ...items[0], id: 'resend', text: 'Resending invite', processing: true },
      items[1],
    ],
  },
  argTypes,
  render,
  play: Open.play,
  name: 'Item States',
};
