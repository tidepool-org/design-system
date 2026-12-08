// url=https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2197-1326
// source=src/components/DateRangePicker/DateRangePicker.js
// component=DateRangePicker
import figma from 'figma';
const instance = figma.selectedInstance;

const label = instance.getString('Label');
const dates = instance.getEnum('Content', {
  empty: { start: 'null', end: 'null' },
  filled: { start: 'startDate', end: 'endDate' },
  startOnly: { start: 'startDate', end: 'null' },
});
const required = instance.getBoolean('Required') ? '\n  required' : '';
const startError = JSON.stringify(instance.getString('Start error'));
const endError = JSON.stringify(instance.getString('End error'));
const errors = instance.getEnum('Validation', {
  default: '',
  error: `\n  errors={{ startDate: ${startError}, endDate: ${endError} }}`,
});

export default {
  example: figma.code`<DateRangePicker
  label="${label}"
  startDateId="startDate"
  endDateId="endDate"
  startDate={${dates.start}}
  endDate={${dates.end}}
  onDatesChange={handleDatesChange}
  focusedInput={focusedInput}
  onFocusChange={handleFocusChange}${required}${errors}
/>`,
  imports: ["import { DateRangePicker } from '@tidepool/design-system';"],
  id: 'date-range-picker',
  metadata: { nestable: true },
};
