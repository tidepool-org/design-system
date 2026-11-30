import React from 'react';
import { action } from 'storybook/actions';

import HoverButton from './HoverButton';

export default {
  title: 'Hover Button',
  component: HoverButton,
  args: {
    buttonText: 'View',
    hideChildrenOnHover: false,
    buttonProps: { onClick: action('onClick'), variant: 'textSecondary' },
  },
  argTypes: {
    buttonText: { control: 'text' },
    hideChildrenOnHover: { control: 'boolean' },
    buttonProps: { control: 'object' },
  },
  render: (args) => (
    <HoverButton {...args}>
      <span>Last reviewed 2024-03-15</span>
    </HoverButton>
  ),
};

export const Default = { name: 'Default' };

export const HideChildrenOnHover = {
  name: 'Hide Children On Hover',
  args: { hideChildrenOnHover: true },
};
