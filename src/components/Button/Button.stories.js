import React from 'react';
import { action } from 'storybook/actions';
import KeyboardArrowDownRoundedIcon from '@material-ui/icons/KeyboardArrowDownRounded';
import OpenInNewRoundedIcon from '@material-ui/icons/OpenInNewRounded';
import { Flex } from 'theme-ui';

import Button from './Button';

/* eslint-disable max-len */

export default {
  title: 'Buttons',
  args: {
    disabled: false,
    processing: false,
  },
  argTypes: {
    disabled: { name: 'Disabled', control: 'boolean' },
    processing: { name: 'Processing', control: 'boolean' },
  },
};

const buttonText = { name: 'Button Text', control: 'text' };

export const Primary = {
  args: { buttonText: 'Primary' },
  argTypes: { buttonText },

  render: ({ buttonText: text, disabled, processing }) => {
    const [selected, setSelected] = React.useState(false);

    return (
      <Button
        variant="primary"
        disabled={disabled}
        processing={processing}
        selected={selected}
        onClick={() => setSelected(!selected)}
        >
        {text}
      </Button>
    );
  },

  name: 'Primary',

  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/iuXkrpuLTXExSnuPJE3Jtn/Tidepool-Design-System-Sprint-1?node-id=3%3A2',
    },
  },
};

export const Secondary = {
  args: { buttonText: 'Secondary' },
  argTypes: { buttonText },

  render: ({ buttonText: text, disabled, processing }) => (
    <Button
      variant="secondary"
      disabled={disabled}
      onClick={action('onClick called')}
      processing={processing}
      >
      {text}
    </Button>
  ),

  name: 'Secondary',

  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/iuXkrpuLTXExSnuPJE3Jtn/Tidepool-Design-System-Sprint-1?node-id=3%3A2',
    },
  },
};

export const Tertiary = {
  args: { buttonText: 'Tertiary' },
  argTypes: { buttonText },

  render: ({ buttonText: text, disabled, processing }) => (
    <Button
      variant="tertiary"
      disabled={disabled}
      onClick={action('onClick called')}
      processing={processing}
      >
      {text}
    </Button>
  ),

  name: 'Tertiary',

  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/iuXkrpuLTXExSnuPJE3Jtn/Tidepool-Design-System-Sprint-1?node-id=3%3A2',
    },
  },
};

export const Text = {
  args: {
    buttonPrimaryText: 'Apply',
    buttonSecondaryText: 'Cancel',
  },
  argTypes: {
    buttonPrimaryText: { name: 'Primary Button Text', control: 'text' },
    buttonSecondaryText: { name: 'Secondary Button Text', control: 'text' },
  },

  render: ({ buttonPrimaryText, buttonSecondaryText, disabled, processing }) => (
    <Flex>
      <Button
        mr={2}
        variant="textSecondary"
        disabled={disabled}
        onClick={action('onClick called')}
        processing={processing}
      >
        {buttonSecondaryText}
      </Button>
      <Button
        variant="textPrimary"
        disabled={disabled}
        onClick={action('onClick called')}
        processing={processing}
      >
        {buttonPrimaryText}
      </Button>
    </Flex>
  ),

  name: 'Text',

  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/iuXkrpuLTXExSnuPJE3Jtn/Tidepool-Design-System-Sprint-1?node-id=3%3A2',
    },
  },
};

export const Filter = {
  args: {
    buttonText: 'Filter',
    selected: false,
    iconPosition: 'right',
  },
  argTypes: {
    buttonText,
    selected: { name: 'Selected', control: 'boolean' },
    iconPosition: {
      name: 'Icon Position',
      control: { type: 'inline-radio', labels: { left: 'Left', right: 'Right' } },
      options: ['left', 'right'],
    },
  },

  render: ({ buttonText: text, selected, iconPosition, disabled, processing }) => (
    <Button
      variant="filter"
      selected={selected}
      disabled={disabled}
      onClick={action('onClick called')}
      processing={processing}
      icon={KeyboardArrowDownRoundedIcon}
      iconPosition={iconPosition}
      iconLabel="Open filters"
      >
      {text}
    </Button>
  ),

  name: 'Filter',

  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/iuXkrpuLTXExSnuPJE3Jtn/Tidepool-Design-System---Sprint-1?node-id=987%3A145',
    },
  },
};

export const Chip = {
  args: {
    button1Text: 'Chip 1',
    button2Text: 'Chip 2',
  },
  argTypes: {
    button1Text: { name: 'Chip 1 Text', control: 'text' },
    button2Text: { name: 'Chip 2 Text', control: 'text' },
  },

  render: ({ button1Text, button2Text, disabled, processing }) => {
    const [selectedChip, setSelectedChip] = React.useState();

    return (
      <Flex>
        <Button
          mr={2}
          variant="chip"
          disabled={disabled}
          selected={selectedChip === 'chip1'}
          onClick={() => setSelectedChip('chip1')}
          processing={processing}
        >
          {button1Text}
        </Button>
        <Button
          variant="chip"
          disabled={disabled}
          selected={selectedChip === 'chip2'}
          onClick={() => setSelectedChip('chip2')}
          processing={processing}
        >
          {button2Text}
        </Button>
      </Flex>
    );
  },

  name: 'Chip',

  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/iuXkrpuLTXExSnuPJE3Jtn/Tidepool-Design-System---Sprint-1?node-id=2517%3A161',
    },
  },
};

export const Icon = {
  args: { buttonText: 'Primary', iconPosition: 'right' },
  argTypes: {
    buttonText,
    iconPosition: {
      name: 'Icon Position',
      control: { type: 'inline-radio', labels: { left: 'Left', right: 'Right' } },
      options: ['left', 'right'],
    },
  },

  render: ({ buttonText: text, iconPosition, disabled, processing }) => {
    const [selected, setSelected] = React.useState(false);

    return (
      <Button
        variant="primary"
        disabled={disabled}
        processing={processing}
        selected={selected}
        onClick={() => setSelected(!selected)}
        icon={OpenInNewRoundedIcon}
        iconPosition={iconPosition}
        iconLabel="Open in new tab"
        >
        {text}
      </Button>
    );
  },

  name: 'Icon',

  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/iuXkrpuLTXExSnuPJE3Jtn/Tidepool-Design-System-Sprint-1?node-id=3%3A2',
    },
  },
};

export const Large = {
  args: { buttonText: 'Large' },
  argTypes: { buttonText },

  render: ({ buttonText: text, disabled, processing }) => {
    const [selected, setSelected] = React.useState(false);

    return (
      <Button
        variant="large"
        disabled={disabled}
        processing={processing}
        selected={selected}
        onClick={() => setSelected(!selected)}
        >
        {text}
      </Button>
    );
  },

  name: 'Large',

  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/iuXkrpuLTXExSnuPJE3Jtn/Tidepool-Design-System-Sprint-1?node-id=3%3A2',
    },
  },
};
