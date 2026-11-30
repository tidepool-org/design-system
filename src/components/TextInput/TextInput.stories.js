import React, { useState } from 'react';

import TextInput from './TextInput';
import SearchIcon from '@material-ui/icons/Search';

export default {
  title: 'Text Input',
  component: TextInput,
  args: {
    disabled: false,
    hideLabel: false,
    variant: 'default',
  },
  argTypes: {
    disabled: { name: 'Disabled', control: 'boolean' },
    hideLabel: { name: 'Hide Label', control: 'boolean' },
    variant: {
      name: 'Variant',
      control: { type: 'inline-radio', labels: { default: 'Default', condensed: 'Condensed' } },
      options: ['default', 'condensed'],
    },
  },
};

export const BasicInput = {
  args: {
    label: 'Name',
    width: undefined,
    placeholder: 'Your name',
    error: false,
    warning: false,
    required: false,
    icon: false,
    suffix: '',
    prefix: '',
  },
  argTypes: {
    label: { name: 'Label', control: 'text' },
    width: { name: 'Width', control: 'number' },
    placeholder: { name: 'Placeholder', control: 'text' },
    error: { name: 'Errored State', control: 'boolean' },
    warning: { name: 'Warning State', control: 'boolean' },
    required: { name: 'Required', control: 'boolean' },
    icon: { name: 'Icon', control: 'boolean' },
    suffix: { name: 'Suffix', control: 'text' },
    prefix: { name: 'Prefix', control: 'text' },
  },

  render: ({
    variant,
    hideLabel,
    placeholder,
    disabled,
    label,
    required,
    error,
    warning,
    width,
    icon,
    prefix,
    suffix,
  }) => (
    <TextInput
      variant={variant}
      hideLabel={hideLabel}
      placeholder={placeholder}
      disabled={disabled}
      label={label}
      required={required}
      error={error ? 'Please enter your name' : null}
      warning={warning ? 'You can do better' : null}
      {...(width ? { width } : [])}
      {...(icon ? { icon: SearchIcon } : [])}
      prefix={prefix}
      suffix={suffix}
      name="name"
    />
  ),

  name: 'Basic Input',

  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/iuXkrpuLTXExSnuPJE3Jtn/Tidepool-Design-System---Sprint-1?node-id=51%3A153',
    },
  },
};

export const NumberInput = {
  args: {
    step: '5',
    min: -10,
    max: 50,
  },
  argTypes: {
    step: {
      name: 'Step Increment',
      control: { type: 'inline-radio', labels: { 1: '1', 5: '5', 10: '10' } },
      options: ['1', '5', '10'],
    },
    min: { name: 'Min', control: { type: 'range', min: -10, max: 50, step: 1 } },
    max: { name: 'Max', control: { type: 'range', min: -10, max: 50, step: 1 } },
  },

  render: ({ min, max, step, variant, hideLabel, disabled }) => {
    const [value, setValue] = useState(10);

    return (
      <TextInput
        min={min}
        max={max}
        step={step}
        variant={variant}
        hideLabel={hideLabel}
        value={value}
        disabled={disabled}
        label={'Number Input'}
        width={100}
        type="number"
        name="name"
        onChange={(e) => setValue(e.target.value)}
      />
    );
  },

  name: 'Number Input',

  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/iuXkrpuLTXExSnuPJE3Jtn/Tidepool-Design-System---Sprint-1?node-id=51%3A153',
    },
  },
};
