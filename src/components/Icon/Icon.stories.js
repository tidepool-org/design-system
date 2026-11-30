import React from 'react';

import { action } from 'storybook/actions';
import CloseRoundedIcon from '@material-ui/icons/CloseRounded';
import MoreHorizRoundedIcon from '@material-ui/icons/MoreHorizRounded';
import NotificationsRoundedIcon from '@material-ui/icons/NotificationsRounded';

import Icon from './Icon';

/* eslint-disable max-len */

export default {
  title: 'Icons',
  args: {
    disabled: false,
    active: false,
  },
  argTypes: {
    disabled: { name: 'Disabled', control: 'boolean' },
    active: { name: 'Active', control: 'boolean' },
  },
};

export const Default = {
  render: ({ disabled, active }) => (
    <React.Fragment>
      <Icon
        sx={{
          mr: '10px',
        }}
        label="Close"
        icon={CloseRoundedIcon}
        onClick={action('onClick called')}
        disabled={disabled}
        active={active}
      />
      <Icon
        color="mediumPurple"
        mr="10px"
        label="More"
        icon={MoreHorizRoundedIcon}
        onClick={action('onClick called')}
        disabled={disabled}
        active={active}
      />
      <Icon
        sx={{
          fontSize: '40px',
        }}
        label="Close"
        icon={NotificationsRoundedIcon}
        onClick={action('onClick called')}
        disabled={disabled}
        active={active}
      />
    </React.Fragment>
  ),

  name: 'Default',

  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/iuXkrpuLTXExSnuPJE3Jtn/Tidepool-Design-System---Sprint-1?node-id=11%3A2',
    },
  },
};

export const Button = {
  render: ({ disabled, active }) => (
    <React.Fragment>
      <Icon
        variant="button"
        sx={{
          mr: '10px',
        }}
        label="Close"
        icon={CloseRoundedIcon}
        onClick={action('onClick called')}
        disabled={disabled}
        active={active}
      />
      <Icon
        variant="button"
        color="mediumPurple"
        mr="10px"
        label="More"
        icon={MoreHorizRoundedIcon}
        onClick={action('onClick called')}
        disabled={disabled}
        active={active}
      />
      <Icon
        variant="button"
        sx={{
          fontSize: '40px',
        }}
        label="Close"
        icon={NotificationsRoundedIcon}
        onClick={action('onClick called')}
        disabled={disabled}
        active={active}
      />
    </React.Fragment>
  ),

  name: 'Button',

  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/iuXkrpuLTXExSnuPJE3Jtn/Tidepool-Design-System---Sprint-1?node-id=11%3A2',
    },
  },
};
