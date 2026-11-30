import React, { useState } from 'react';

import Select from './Select';

/* eslint-disable max-len */

const selectOptions = [
  { value: '', label: 'None' },
  { value: 'one', label: 'One' },
  { value: 'two', label: 'Two' },
  { value: 'three', label: 'Three' },
];

export default {
  title: 'Selects',
};

export const Simple = {
  args: {
    label: 'Field Label',
    defaultValue: 'two',
    disabled: false,
    error: false,
    required: false,
    variant: 'default',
  },
  argTypes: {
    label: { name: 'Label', control: 'text' },
    defaultValue: {
      name: 'Default Value',
      control: { type: 'inline-radio', labels: { '': 'None', one: 'One', two: 'Two', three: 'Three' } },
      options: ['', 'one', 'two', 'three'],
    },
    disabled: { name: 'Disabled', control: 'boolean' },
    error: { name: 'Errored', control: 'boolean' },
    required: { name: 'Required', control: 'boolean' },
    variant: {
      name: 'Variant',
      control: { type: 'inline-radio', labels: { default: 'Default', condensed: 'Condensed' } },
      options: ['default', 'condensed'],
    },
  },

  render: ({ label, defaultValue, disabled, error, required, variant }) => {
    const [selected, setSelected] = useState(defaultValue);

    const handleChange = (event) => {
      setSelected(event.target.value);
    };

    return (
      <Select
        variant={variant}
        disabled={disabled}
        label={label}
        required={required}
        error={error ? 'Invalid selection' : null}
        name="mySelect"
        options={selectOptions}
        value={selected}
        onChange={handleChange}
      />
    );
  },

  name: 'Simple',

  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/iuXkrpuLTXExSnuPJE3Jtn/Tidepool-Design-System---Sprint-1?node-id=51%3A153',
    },
  },
};
