import React, { useState } from 'react';
import moment from 'moment';
import { SingleDatePicker } from 'react-dates';

import { DatePicker as StyledDatePickerBase } from './InputStyles';

export default {
  title: 'Input Styles',
};

export const StyledDatePicker = {
  name: 'Styled Date Picker',
  render: () => {
    const [date, setDate] = useState(moment('2024-03-15'));
    const [focused, setFocused] = useState(false);

    return (
      <StyledDatePickerBase>
        <SingleDatePicker
          id="input-styles-date"
          date={date}
          onDateChange={setDate}
          focused={focused}
          onFocusChange={({ focused: f }) => setFocused(f)}
          numberOfMonths={1}
          placeholder="mm/dd/yyyy"
          displayFormat="MMM D, YYYY"
          isOutsideRange={() => false}
          hideKeyboardShortcutsPanel
        />
      </StyledDatePickerBase>
    );
  },
};
