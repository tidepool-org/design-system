import React, { useState } from 'react';

import Checkbox from './Checkbox';

export default {
  title: 'Checkbox',
};

export const CheckboxStory = {
  args: {
    defaultChecked: false,
    disabled: false,
    labelText: 'Check Me',
    error: false,
    required: false,
    variant: 'default',
  },
  argTypes: {
    defaultChecked: { name: 'Default Checked', control: 'boolean' },
    disabled: { name: 'Disable', control: 'boolean' },
    labelText: { name: 'Label Text', control: 'text' },
    error: { name: 'Errored', control: 'boolean' },
    required: { name: 'Required', control: 'boolean' },
    variant: {
      name: 'Variant',
      control: { type: 'inline-radio', labels: { default: 'Default', enlarged: 'Enlarged' } },
      options: ['default', 'enlarged'],
    },
  },

  render: ({ defaultChecked, disabled, labelText, error, required, variant }) => {
    const [isChecked, setChecked] = useState(defaultChecked);
    const handleCheckbox = (e) => setChecked(e.target.checked);

    return (
      <>
        <Checkbox
          checked={isChecked}
          disabled={disabled}
          name="my-checkbox"
          label={labelText}
          onChange={handleCheckbox}
          required={required}
          variant={variant}
          error={error ? 'Invalid selection' : null}
        />
        <Checkbox
          checked={isChecked}
          disabled={disabled}
          name="my-checkbox"
          label={
            "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum."
          }
          onChange={handleCheckbox}
          required={required}
          variant={variant}
          error={error ? 'Invalid selection' : null}
        />
      </>
    );
  },

  name: 'Single Checkbox',

  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/iuXkrpuLTXExSnuPJE3Jtn/Tidepool-Design-System---Sprint-1?node-id=51%3A153',
    },
  },
};
