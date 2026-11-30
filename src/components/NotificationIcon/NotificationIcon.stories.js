import React from 'react';

import NotificationIcon from './NotificationIcon';

export default {
  title: 'Notification Icon',
  component: NotificationIcon,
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
