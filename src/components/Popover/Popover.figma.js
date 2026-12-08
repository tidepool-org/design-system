// url=https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2132-195
// source=src/components/Popover/Popover.js
// component=Popover
import figma from 'figma';
const instance = figma.selectedInstance;

const closeIcon = instance.getBoolean('Close icon') ? ' closeIcon onClickCloseIcon={popupState.close}' : '';
const content = instance.getSlot('Content');

export default {
  example: figma.code`<Popover {...bindPopover(popupState)}${closeIcon}>
  ${content}
</Popover>`,
  imports: [
    "import { Popover } from '@tidepool/design-system';",
    "import { bindPopover } from 'material-ui-popup-state/hooks';",
  ],
  id: 'popover',
  metadata: { nestable: false },
};
