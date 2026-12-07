import React from 'react';

import Avatar from './Avatar';

export default {
  title: 'Avatar',
};

export const AvatarStory = {
  render: () => (
    <React.Fragment>
      <Avatar initials="JJ" my={2} />
      <Avatar initials="PP" my={2} variant="inverse" />
      <Avatar initials="OO" my={2} backgroundColor="oranges.2" />
    </React.Fragment>
  ),

  name: 'Basic Avatar',

  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2149-185',
    },
  },
};
