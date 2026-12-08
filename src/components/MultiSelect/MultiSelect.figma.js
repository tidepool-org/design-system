// url=https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2101-394
// source=src/components/MultiSelect/MultiSelect.js
// component=MultiSelect
import figma from 'figma';
const instance = figma.selectedInstance;

// The menu and the chosen values are runtime state, so Show menu and Values map to no prop.
const label = instance.getString('Label');
const placeholder = instance.getString('Placeholder');
const message = instance.getString('Message');
const required = instance.getBoolean('Required') ? '\n  required' : '';
const value = instance.getEnum('Content', {
  placeholder: '',
  selected: '\n  value={value}',
});
const state = instance.getEnum('State', {
  default: '',
  focus: '',
  disabled: '\n  disabled',
  error: `\n  error="${message}"`,
});

export default {
  example: figma.code`<MultiSelect
  name="multiSelect"
  label="${label}"
  placeholder="${placeholder}"
  options={options}${value}
  onChange={handleChange}
  onMenuOpen={handleMenuOpen}
  onMenuClose={handleMenuClose}
  setFieldValue={setFieldValue}${required}${state}
/>`,
  imports: ["import { MultiSelect } from '@tidepool/design-system';"],
  id: 'multi-select',
  metadata: { nestable: true },
};
