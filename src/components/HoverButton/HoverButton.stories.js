import React from 'react';
import { action } from 'storybook/actions';

import HoverButton from './HoverButton';

export default {
  title: 'Hover Button',
  component: HoverButton,
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2134-212',
    },
  },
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
