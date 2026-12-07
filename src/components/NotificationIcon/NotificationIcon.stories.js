import React from 'react';

import NotificationIcon from './NotificationIcon';

export default {
  title: 'Notification Icon',
  component: NotificationIcon,
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2149-179',
    },
  },
};

export const Default = {
  name: 'Default',
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center' }}>
      Messages
      <NotificationIcon />
    </div>
  ),
};
