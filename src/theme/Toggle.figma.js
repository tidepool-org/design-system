// url=https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2097-32
// source=src/theme/base/forms.js
// component=Switch
import figma from 'figma';
const instance = figma.selectedInstance;

// A toggle is theme-ui's Switch styled by the theme.
const checked = instance.getEnum('Checked', {
  on: ' checked',
  off: '',
});
const state = instance.getEnum('State', {
  default: '',
  disabled: ' disabled',
});

export default {
  example: figma.code`<Switch${checked}${state} onChange={handleChange} />`,
  imports: ["import { Switch } from 'theme-ui';"],
  id: 'toggle',
  metadata: { nestable: true },
};
