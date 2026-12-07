import React, { useState } from 'react';
import { action } from 'storybook/actions';
import { screen } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';

import MultiSelect from './MultiSelect';

const options = [
  { value: 'diabetesCarers', label: 'Diabetes Carers Foundation' },
  { value: 'glucoseResearch', label: 'Glucose Research Alliance' },
  { value: 'type1Network', label: 'Type 1 Network' },
];

export default {
  title: 'Multi Select',
  component: MultiSelect,
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2101-394',
    },
  },
};

const argTypes = {
  label: { control: 'text' },
  placeholder: { control: 'text' },
  value: { control: 'text' },
  disabled: { control: 'boolean' },
  required: { control: 'boolean' },
  error: { control: 'text' },
  selectMenuHeight: { control: 'number' },
};

const render = ({ value: initialValue, ...args }) => {
  const [value, setValue] = useState(initialValue);

  return (
    <MultiSelect
      {...args}
      name="supportedOrganizations"
      options={options}
      value={value}
      setFieldValue={(name, newValue) => {
        action('setFieldValue')(name, newValue);
        setValue(newValue);
      }}
    />
  );
};

const baseArgs = {
  label: 'Donate data to these organizations',
  value: '',
  onChange: action('onChange'),
  onMenuOpen: action('onMenuOpen'),
  onMenuClose: action('onMenuClose'),
};

export const Default = { args: baseArgs, argTypes, render, name: 'Default' };

export const WithSelection = {
  args: { ...baseArgs, value: 'diabetesCarers,type1Network' },
  argTypes,
  render,
  name: 'With Selection',
};

export const Required = { args: { ...baseArgs, required: true }, argTypes, render, name: 'Required' };

export const WithError = {
  args: { ...baseArgs, required: true, error: 'Select at least one organization' },
  argTypes,
  render,
  name: 'With Error',
};

export const Disabled = {
  args: { ...baseArgs, disabled: true, value: 'glucoseResearch' },
  argTypes,
  render,
  name: 'Disabled',
};

export const MenuOpen = {
  args: baseArgs,
  argTypes,
  render,
  play: async () => {
    await userEvent.click(await screen.findByText('Select one or more'));
    await screen.findByText('Type 1 Network');
  },
  name: 'Menu Open',
};
