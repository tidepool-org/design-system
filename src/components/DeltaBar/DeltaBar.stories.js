import React from 'react';

import DeltaBar from './DeltaBar';

export default {
  title: 'Delta Bar',
  component: DeltaBar,
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2149-207',
    },
  },
  args: {
    max: 30,
    formatPercentage: (value) => String(Math.round(value * 100)),
  },
  argTypes: {
    delta: { control: 'number' },
    max: { control: 'number' },
    formatPercentage: { control: false },
  },
  render: (args) => <DeltaBar {...args} />,
};

export const PositiveDelta = { name: 'Positive Delta', args: { delta: 12 } };

export const NegativeDelta = { name: 'Negative Delta', args: { delta: -18 } };

export const ZeroDelta = { name: 'Zero Delta', args: { delta: 0 } };
