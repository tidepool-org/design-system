import React from 'react';
import { action } from 'storybook/actions';

import Container from './Container';

const placeholderBanner = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="796" height="102"><rect width="100%" height="100%" fill="#D1D6E1"/></svg>')}`;

export default {
  title: 'Container',
  component: Container,
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2149-588',
    },
  },
  args: {
    variant: 'mediumBordered',
    showBannerImage: true,
    bannerImage: placeholderBanner,
  },
  argTypes: {
    variant: {
      control: { type: 'inline-radio' },
      options: [
        'fluid',
        'fluidRounded',
        'fluidBordered',
        'large',
        'largeBordered',
        'medium',
        'mediumBordered',
        'small',
        'smallBordered',
        'extraSmall',
        'extraSmallBordered',
      ],
    },
    showBannerImage: { control: 'boolean' },
    bannerImage: { control: 'text' },
    title: { control: 'text' },
    subtitle: { control: 'text' },
  },
  render: (args) => (
    <Container {...args}>
      <div style={{ padding: 16 }}>Container content</div>
    </Container>
  ),
};

export const Default = { name: 'Default' };

export const WithTitleAndActions = {
  name: 'With Title, Subtitle and Actions',
  args: {
    title: 'Welcome!',
    subtitle: 'Choose how you manage your diabetes',
  },
  render: (args) => (
    <Container
      {...args}
      actions={[
        { children: 'Back', variant: 'secondary', onClick: action('back') },
        { children: 'Continue', variant: 'primary', onClick: action('continue') },
      ]}
    >
      <div style={{ padding: 16 }}>Container content</div>
    </Container>
  ),
};

export const WithoutBannerImage = {
  name: 'Without Banner Image',
  args: { showBannerImage: false },
};
