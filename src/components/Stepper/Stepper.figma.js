// url=https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2174-783
// source=src/components/Stepper/Stepper.js
// component=Stepper
import figma from 'figma';
const instance = figma.selectedInstance;

// Each step carries its own panel content and the stepper draws its own buttons,
// so the Panel and Actions slots map to `steps`.
const variant = instance.getEnum('Orientation', {
  horizontal: '',
  vertical: ' variant="vertical"',
});

export default {
  example: figma.code`<Stepper id="stepper" aria-label={label} steps={steps}${variant} />`,
  imports: ["import { Stepper } from '@tidepool/design-system';"],
  id: 'stepper',
  metadata: { nestable: true },
};
