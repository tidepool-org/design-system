// url=https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2134-173
// source=src/components/PopoverElement/PopoverElement.js
// component=PopoverElement
import figma from 'figma';
const instance = figma.selectedInstance;

// State is whether the popover is showing, so it maps to no prop.
const trigger = instance.getSlot('Trigger');

export default {
  example: figma.code`<PopoverElement id="popoverElement" popoverContent={popoverContent}>
  ${trigger}
</PopoverElement>`,
  imports: ["import { PopoverElement } from '@tidepool/design-system';"],
  id: 'popover-element',
  metadata: { nestable: true },
};
