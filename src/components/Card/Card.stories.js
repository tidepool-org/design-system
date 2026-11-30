import React from 'react';
import { Box, Flex } from 'theme-ui';
import map from 'lodash/map';
import { action } from 'storybook/actions';

import Card from './Card';

/* eslint-disable max-len */

const placeholderImage = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="200"><rect width="100%" height="100%" fill="#D1D6E1"/></svg>')}`;

const withContainer = (Story) => (
  <Box variant="containers.largeBordered" p={3}>
    <Story />
  </Box>
);

export default {
  title: 'Cards',
  decorators: [withContainer],
};

export const Cards = {
  render: () => {
    const cards = [
      {
        title: 'Connect a Device Account',
        subtitle: 'Does your patient use a Dexcom or twiist device? Automatically sync data from those devices with the patient\'s permission.',
        bannerImage: placeholderImage,
        onClick: action('Connect a Device'),
      },
      {
        title: 'Upload Data Directly with Tidepool Uploader',
        subtitle: 'Tidepool Uploader supports over 85 devices. Download Tidepool Uploader to get started.',
        bannerImage: placeholderImage,
        onClick: action('Get Uploader'),
      },
    ];

    return (
      <Flex sx={{ gap: 3, flexWrap: ['wrap', null, 'nowrap'] }}>
        {map(cards, card => <Card key={card.title} {...card} />)}
      </Flex>
    );
  },

  name: 'Default',

  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/LdoOQCUyQKIS2d6fUhfFJx/Cloud-to-Cloud?node-id=2044-16648&t=uxeFnlP3CHzgkNRt-0',
    },
  },
};

export const HorizontalCards = {
  render: () => {
    const cards = [
      {
        title: 'Connect a Device Account',
        subtitle: 'Does your patient use a Dexcom or twiist device? Automatically sync data from those devices with the patient\'s permission.',
        bannerImage: placeholderImage,
        onClick: action('Connect a Device'),
      },
      {
        title: 'Upload Data Directly with Tidepool Uploader',
        subtitle: 'Tidepool Uploader supports over 85 devices. Download Tidepool Uploader to get started.',
        bannerImage: placeholderImage,
        onClick: action('Get Uploader'),
      },
    ];

    return (
      <Flex sx={{ flexDirection: 'column', gap: 3 }}>
        {map(cards, card => <Card key={card.title} variant="containers.cardHorizontal" {...card} />)}
      </Flex>
    );
  },

  name: 'Horizontal',

  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/LdoOQCUyQKIS2d6fUhfFJx/Cloud-to-Cloud?node-id=2044-16648&t=uxeFnlP3CHzgkNRt-0',
    },
  },
};
