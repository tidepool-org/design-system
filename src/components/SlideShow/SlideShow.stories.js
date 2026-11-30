import React from 'react';
import { Box } from 'theme-ui';

import { SlideShow, SlideShowItem } from './SlideShow';

const placeholderImage = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="100%" height="100%" fill="#D1D6E1"/></svg>')}`;

/* eslint-disable max-len */

const withContainer = (Story) => (
  <Box variant="containers.largeBordered" p={3}>
    <Story />
  </Box>
);

export default {
  title: 'SlideShows',
  decorators: [withContainer],
  args: {
    axis: 'x',
  },
  argTypes: {
    axis: {
      name: 'Axis',
      control: { type: 'inline-radio', labels: { x: 'Horizontal', y: 'Vertical' } },
      options: ['x', 'y'],
    },
  },
};

const items = [
  {
    id: 'fuelingInnovation',
    title: 'Fueling the Next Generation of Diabetes Innovation',
    content: 'The Tidepool Big Data Donation Project enables students, academics, and industry to innovate faster. By donating your data, you can help transform the landscape of diabetes management.',
    image: placeholderImage,
    imageAlt: 'Illustration: fueling diabetes innovation',
  },
  {
    id: 'changeMind',
    title: 'Can I change my mind later?',
    content: 'You can stop sharing new data at any time. Go to your account settings and click "Stop Sharing Data." Please note that we cannot remove data that has already been shared.',
    image: placeholderImage,
    imageAlt: 'Illustration: changing your mind about data sharing',
  },
];

export const SlideShows = {
  render: ({ axis }) => (
    <SlideShow
      axis={axis}
      label="Data sharing questions"
      items={items}
      renderItem={({ item, index, isSnapPoint }) => (
        <SlideShowItem
          key={index}
          id={item.id}
          isSnapPoint={isSnapPoint}
          image={item.image}
          imageAlt={item.imageAlt}
          title={item.title}
          content={item.content}
        />
      )}
    />
  ),

  name: 'Default',

  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/LdoOQCUyQKIS2d6fUhfFJx/Cloud-to-Cloud?node-id=2044-16648&t=uxeFnlP3CHzgkNRt-0',
    },
  },
};
