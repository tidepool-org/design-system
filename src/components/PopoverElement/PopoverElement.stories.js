import React from 'react';
import { screen } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { Box } from 'theme-ui';

import PopoverElement from './PopoverElement';
import Button from '../Button/Button';
import { Paragraph1 } from '../FontStyles/FontStyles';

export default {
  title: 'Popover Element',
  component: PopoverElement,
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2134-173',
    },
  },
};

const popoverContent = (
  <Box sx={{ width: '213px' }}>
    <Paragraph1 sx={{ fontWeight: 'bold' }}>
      Your workspace has reached the maximum number of patient accounts.
    </Paragraph1>
    <Paragraph1>Please reach out to your administrator.</Paragraph1>
  </Box>
);

const argTypes = {
  id: { control: 'text' },
  disabled: { control: 'boolean' },
  triggerOnHover: { control: 'boolean' },
  keepOpenOnBlur: { control: 'boolean' },
};

const baseArgs = { id: 'limit-reached-popover', popoverContent };

const render = (args) => (
  <PopoverElement {...args}>
    <Button variant="primary">Add new patient</Button>
  </PopoverElement>
);

const triggerText = 'Add new patient';
const contentText = 'Please reach out to your administrator.';

export const Closed = { args: baseArgs, argTypes, render, name: 'Closed' };

export const Open = {
  args: baseArgs,
  argTypes,
  render,
  play: async () => {
    await userEvent.click(await screen.findByText(triggerText));
    await screen.findByText(contentText);
  },
  name: 'Open',
};

export const HoverClosed = {
  args: { ...baseArgs, triggerOnHover: true },
  argTypes,
  render,
  name: 'Hover Closed',
};

export const HoverOpen = {
  args: { ...baseArgs, triggerOnHover: true },
  argTypes,
  render,
  play: async () => {
    await userEvent.hover(await screen.findByText(triggerText));
    await screen.findByText(contentText);
  },
  name: 'Hover Open',
};

export const Disabled = { args: { ...baseArgs, disabled: true }, argTypes, render, name: 'Disabled' };
