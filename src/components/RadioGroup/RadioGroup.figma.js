// url=https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2099-183
// source=src/components/RadioGroup/RadioGroup.js
// component=RadioGroup
import figma from 'figma';
const instance = figma.selectedInstance;

// Code builds the radios from the options array, so the Options slot maps to `options`.
const label = instance.getString('Label');
const message = instance.getString('Message');
const required = instance.getBoolean('Required') ? '\n  required' : '';
const variant = instance.getEnum('Orientation', {
  vertical: '',
  horizontal: '\n  variant="horizontal"',
});
const state = instance.getEnum('State', {
  default: '',
  disabled: '\n  disabled',
  error: `\n  error="${message}"`,
});

export default {
  example: figma.code`<RadioGroup
  id="radioGroup"
  name="radioGroup"
  label="${label}"
  options={options}
  value={value}
  onChange={handleChange}${variant}${required}${state}
/>`,
  imports: ["import { RadioGroup } from '@tidepool/design-system';"],
  id: 'radio-group',
  metadata: { nestable: true },
};
