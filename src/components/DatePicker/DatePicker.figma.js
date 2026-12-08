// url=https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2196-1246
// source=src/components/DatePicker/DatePicker.js
// component=DatePicker
import figma from 'figma';
const instance = figma.selectedInstance;

const label = instance.getString('Label');
const yearPicker = instance.getEnum('Year picker', {
  false: '',
  true: '\n  showYearPicker',
});

export default {
  example: figma.code`<DatePicker
  id="datePicker"
  label="${label}"
  date={date}
  onDateChange={handleDateChange}
  focused={focused}
  onFocusChange={handleFocusChange}${yearPicker}
/>`,
  imports: ["import { DatePicker } from '@tidepool/design-system';"],
  id: 'date-picker',
  metadata: { nestable: true },
};
