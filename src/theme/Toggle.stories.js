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
      url: 'https://www.figma.com/file/iuXkrpuLTXExSnuPJE3Jtn/Tidepool-Design-System---Sprint-1?node-id=2178%3A0',
    },
  },
};
