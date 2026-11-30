import React, { useState } from 'react';
import moment from 'moment';
import WindowSizeListener from 'react-window-size-listener';

import DateRangePicker from './DateRangePicker';

const initialStartDate = new Date();
const initialEndDate = new Date();
initialEndDate.setDate(initialEndDate.getDate() + 7);

export default {
  title: 'Date Pickers',
  component: DateRangePicker,
};

export const DateRangePickerStory = {
  args: {
    focusedInput: 'startDate',
    startDate: initialStartDate.getTime(),
    endDate: initialEndDate.getTime(),
  },
  argTypes: {
    focusedInput: {
      name: 'Initially Focused Input',
      control: { type: 'select', labels: { startDate: 'Start Date', endDate: 'End Date', null: 'None' } },
      options: ['startDate', 'endDate', null],
    },
    startDate: { name: 'Initial Start Date', control: 'date' },
    endDate: { name: 'Initial End Date', control: 'date' },
  },

  render: ({ focusedInput, startDate, endDate }) => {
    const [orientation, setOrientation] = useState('horizontal');

    const handleWindowResize = (size) => {
      setOrientation(size.windowWidth > 550 ? 'horizontal' : 'vertical');
    };

    return (
      <React.Fragment>
        <DateRangePicker
          label="Pick a date range"
          startDateId="dateRangeStart"
          endDateId="dateRangeEnd"
          orientation={orientation}
          focusedInput={focusedInput}
          startDate={moment.utc(startDate)}
          endDate={moment.utc(endDate)}
          getDisplayFormat={() => 'MMM D, YYYY'}
        />
        <WindowSizeListener onResize={handleWindowResize} />
      </React.Fragment>
    );
  },

  name: 'Date Range',

  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/iuXkrpuLTXExSnuPJE3Jtn/Tidepool-Design-System---Sprint-1?node-id=198%3A6',
    },
  },
};

const renderPicker = ({ required, startDate, endDate }, errors) => (
  <DateRangePicker
    label="Report period"
    startDateId="dateRangeStart"
    endDateId="dateRangeEnd"
    errors={errors}
    required={required}
    startDate={startDate ? moment.utc(startDate) : null}
    endDate={endDate ? moment.utc(endDate) : null}
    getDisplayFormat={() => 'MMM D, YYYY'}
  />
);

const pickerArgTypes = {
  required: { name: 'Required', control: 'boolean' },
  startDate: { name: 'Start Date', control: 'date' },
  endDate: { name: 'End Date', control: 'date' },
};

export const Empty = {
  args: { required: false },
  argTypes: pickerArgTypes,
  render: (args) => renderPicker(args),
  name: 'Empty',
};

export const Required = {
  args: { required: true },
  argTypes: pickerArgTypes,
  render: (args) => renderPicker(args),
  name: 'Required',
};

export const WithErrors = {
  args: {
    required: true,
    startDate: initialStartDate.getTime(),
  },
  argTypes: pickerArgTypes,
  render: (args) => renderPicker(args, {
    startDate: 'Start date is required',
    endDate: 'End date must be after the start date',
  }),
  name: 'With Errors',
};
