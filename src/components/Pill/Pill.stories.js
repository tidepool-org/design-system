import React from 'react';

import Pill from './Pill';

export default {
  title: 'Pill',
  args: {
    variant: 'default',
    condensed: false,
    round: false,
  },
  argTypes: {
    variant: {
      name: 'Variant',
      control: { type: 'inline-radio', labels: { default: 'Default', inverse: 'Inverse' } },
      options: ['default', 'inverse'],
    },
    condensed: { name: 'Condensed', control: 'boolean' },
    round: { name: 'Round', control: 'boolean' },
  },
};

export const PillStory = {
  render: ({ variant, condensed, round }) => (
    <React.Fragment>
      <Pill label="status" variant={variant} condensed={condensed} round={round} colorPalette="blues" text="draft" mr={2} />
      <Pill label="status" variant={variant} condensed={condensed} round={round} colorPalette="oranges" text="pending" mr={2} />
      <Pill label="status" variant={variant} condensed={condensed} round={round} colorPalette="indigos" text="submitted" mr={2} />
      <Pill label="status" variant={variant} condensed={condensed} round={round} colorPalette="cyans" text="claimed" mr={2} />
      <Pill label="status" variant={variant} condensed={condensed} round={round} colorPalette="pinks" text="expired" mr={2} />
      <Pill label="status" variant={variant} condensed={condensed} round={round} colorPalette="greens" text="active" mr={2} />
      <Pill label="status" variant={variant} condensed={condensed} round={round} colorPalette="purples" text="inactive" mr={2} />
    </React.Fragment>
  ),

  name: 'Basic Pill',

  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/iuXkrpuLTXExSnuPJE3Jtn/Tidepool-Design-System---Sprint-1?node-id=9%3A0',
    },
  },
};
