import React from 'react';
import { screen } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { Box } from 'theme-ui';

import PopoverLabel from './PopoverLabel';
import { Paragraph1, Subheading } from '../FontStyles/FontStyles';

export default {
  title: 'Popover Label',
  component: PopoverLabel,
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2133-158',
    },
  },
};

const popoverContent = (
  <Box>
    <Subheading>Insulin Sensitivity Factor</Subheading>
    <Paragraph1>
      The insulin sensitivity factor (ISF) governs the expected drop in blood glucose given
      one unit of insulin.
    </Paragraph1>
  </Box>
);

const argTypes = {
  id: { control: 'text' },
  label: { control: 'text' },
  iconLabel: { control: 'text' },
  triggerOnHover: { control: 'boolean' },
};

const baseArgs = { id: 'isf-popover', label: 'Insulin Sensitivity', popoverContent };

const render = (args) => <PopoverLabel {...args} />;

export const Closed = { args: baseArgs, argTypes, render, name: 'Closed' };

export const Open = {
  args: baseArgs,
  argTypes,
  render,
  play: async () => {
    await userEvent.click(await screen.findByLabelText('more info'));
    await screen.findByText('Insulin Sensitivity Factor');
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
    await userEvent.hover(await screen.findByLabelText('more info'));
    await screen.findByText('Insulin Sensitivity Factor');
  },
  name: 'Hover Open',
};
