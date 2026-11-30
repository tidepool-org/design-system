import React, { useState } from 'react';

import RadioGroup from './RadioGroup';

const radioOptions = [
  { value: '', label: 'None' },
  { value: 'one', label: 'One' },
  { value: 'two', label: 'Two' },
  { value: 'three', label: 'Three' },
];

export default {
  title: 'Radios',
};

export const RadioGroupStory = {
  args: {
    label: 'Group Label',
    defaultValue: 'two',
    disabled: false,
    error: false,
    required: false,
    orientation: 'vertical',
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
    orientation: {
      name: 'Orientation',
      control: { type: 'inline-radio', labels: { horizontal: 'Horizontal', vertical: 'Vertical' } },
      options: ['horizontal', 'vertical'],
    },
  },

  render: ({ label, defaultValue, disabled, error, required, orientation }) => {
    const [selected, setSelected] = useState(defaultValue);

    const handleChange = (event) => {
      setSelected(event.target.value);
    };

    return (
      <RadioGroup
        disabled={disabled}
        id="my-radio-group"
        label={label}
        name="mySelect"
        options={radioOptions}
        value={selected}
        onChange={handleChange}
        variant={orientation}
        required={required}
        error={error ? 'Invalid selection' : null}
      />
    );
  },

  name: 'Radio Group',

  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/iuXkrpuLTXExSnuPJE3Jtn/Tidepool-Design-System---Sprint-1?node-id=51%3A153',
    },
  },
};
