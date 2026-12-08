import React from 'react';
import moment from 'moment';

import DatePicker from './DatePicker';

const initialStartDate = new Date();

export default {
  title: 'Date Pickers',
};

export const DatePickerStory = {
  args: {
    focused: true,
    showYearPicker: false,
    initialDate: initialStartDate.getTime(),
  },
  argTypes: {
    focused: { name: 'Initially Focused', control: 'boolean' },
    initialDate: { name: 'Initial Date', control: 'date' },
    showYearPicker: { name: 'Show Year Picker', control: 'boolean' },
  },

  render: ({ focused, initialDate, showYearPicker }) => (
    <DatePicker
      label="Pick a date"
      id="singleDatePicker"
      focused={focused}
      showYearPicker={showYearPicker}
      date={moment.utc(initialDate)}
    />
  ),

  name: 'Single Date',

  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2196-1246',
    },
  },
};
