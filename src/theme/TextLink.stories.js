import React from 'react';

import { Link } from 'theme-ui';

export default {
  title: 'Text Link',
  component: Link,
  args: {
    linkText: 'Link Text',
    url: '',
  },
  argTypes: {
    linkText: { name: 'Link Text', control: 'text' },
    url: { name: 'URL', control: 'text' },
  },
};

export const TextLinkStory = {
  render: ({ linkText, url }) => <Link to={url}>{linkText}</Link>,

  name: 'Basic Link',

  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=7-9',
    },
  },
};
