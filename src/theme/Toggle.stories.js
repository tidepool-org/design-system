import React, { useState } from 'react';
import { Switch } from 'theme-ui';

export default {
  title: 'Toggle',
};

export const ToggleStory = {
  args: {
    defaultChecked: true,
    disabled: false,
  },
  argTypes: {
    defaultChecked: { name: 'Default Checked', control: 'boolean' },
    disabled: { name: 'Disable', control: 'boolean' },
  },

  render: ({ defaultChecked, disabled }) => {
    const [isChecked, setChecked] = useState(defaultChecked);
    const handleToggle = () => setChecked(!isChecked);

    return (
      <div>
        <Switch checked={isChecked} disabled={disabled} onChange={handleToggle} />
      </div>
    );
  },

  name: 'Toggle',

  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2097-32',
    },
  },
};
