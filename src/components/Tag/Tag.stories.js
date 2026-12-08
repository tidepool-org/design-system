import React from 'react';
import { Box } from 'theme-ui';

import { action } from 'storybook/actions';

import { Tag, TagList } from './Tag';

export default {
  title: 'Tag',
  // Probe for the Figma staleness summary in CI; closed without merging.
  args: {
    variant: 'default',
  },
  argTypes: {
    variant: {
      name: 'Variant',
      control: { type: 'inline-radio', labels: { default: 'Default', compact: 'Compact' } },
      options: ['default', 'compact'],
    },
  },
};

export const TagStory = {
  args: { selected: false },
  argTypes: { selected: { name: 'Selected', control: 'boolean' } },

  render: ({ variant, selected }) => (
    <Tag variant={variant} selected={selected} name="Tag One" id="tag1" />
  ),

  name: 'Tag',

  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2098-28',
    },
  },
};

export const TagListStory = {
  args: { maxCharactersVisible: 20 },
  argTypes: { maxCharactersVisible: { name: 'Max Characters Visible', control: 'number' } },

  render: ({ variant, maxCharactersVisible }) => (
    <Box sx={{ maxWidth: '300px' }}>
      <TagList
        marginBottom={3}
        onClickEdit={action('Edit clicked')}
        popupId="tagListOne"
        tagProps={{
          onClick: action('Tag clicked'),
          variant,
        }}
        maxCharactersVisible={maxCharactersVisible}
        tags={[
          { name: 'Tag One', id: 'tag1' },
          { name: 'Tag Two', id: 'tag2' },
          { name: 'Tag Three', id: 'tag3' },
          { name: 'Tag Four', id: 'tag4' },
          { name: 'Tag Five', id: 'tag5' },
          { name: 'Tag Six', id: 'tag6' },
          { name: 'Tag Seven', id: 'tag7' },
          { name: 'Tag Eight', id: 'tag8' },
          { name: 'Tag Nine', id: 'tag9' },
          { name: 'Tag Ten', id: 'tag10' },
        ]}
      />

      <TagList
        onClickEdit={action('Edit clicked')}
        popupId="tagListTwo"
        tagProps={{
          onClick: action('Tag clicked'),
          variant,
        }}
        maxCharactersVisible={maxCharactersVisible}
        tags={[
          { name: 'Tag Five', id: 'tag5' },
          { name: 'Tag Six', id: 'tag6' },
          { name: 'Tag Seven', id: 'tag7' },
          { name: 'Tag Nine', id: 'tag9' },
          { name: 'Tag Ten', id: 'tag10' },
        ]}
      />
    </Box>
  ),

  name: 'Tag List',

  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2098-47',
    },
  },
};
