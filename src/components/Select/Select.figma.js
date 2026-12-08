// url=https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2101-178
// source=src/components/Select/Select.js
// component=Select
import figma from 'figma';
const instance = figma.selectedInstance;

// Value shows the chosen option's label; code selects it by `value`.
const label = instance.getString('Label');
const message = instance.getString('Message');
const required = instance.getBoolean('Required') ? '\n  required' : '';
const variant = instance.getEnum('Variant', {
  default: '',
  condensed: '\n  variant="condensed"',
  ultraCondensed: '\n  variant="ultraCondensed"',
});
const state = instance.getEnum('State', {
  default: '',
  focus: '',
  disabled: '\n  disabled',
  error: `\n  error="${message}"`,
});

export default {
  example: figma.code`<Select
  id="select"
  name="select"
  label="${label}"
  options={options}
  value={value}
  onChange={handleChange}${variant}${required}${state}
/>`,
  imports: ["import { Select } from '@tidepool/design-system';"],
  id: 'select',
  metadata: { nestable: true },
};
