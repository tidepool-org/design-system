// url=https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=7-28
// source=src/components/Checkbox/Checkbox.js
// component=Checkbox
import figma from 'figma';
const instance = figma.selectedInstance;

const label = instance.getString('Label');
const variant = instance.getEnum('Variant', {
  default: '',
  enlarged: ' variant="enlarged"',
});
const state = instance.getEnum('State', {
  unchecked: '',
  checked: ' checked',
  disabled: ' disabled',
  error: ' error',
});

export default {
  example: figma.code`<Checkbox label="${label}"${variant}${state} onChange={handleChange} />`,
  imports: ["import { Checkbox } from '@tidepool/design-system';"],
  id: 'checkbox',
  metadata: { nestable: true },
};
