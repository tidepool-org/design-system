// url=https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2149-185
// source=src/components/Avatar/Avatar.js
// component=Avatar
import figma from 'figma';
const instance = figma.selectedInstance;

const initials = instance.getString('Initials');
const variant = instance.getEnum('Variant', {
  default: '',
  inverse: ' variant="inverse"',
});

export default {
  example: figma.code`<Avatar initials="${initials}" label={label}${variant} />`,
  imports: ["import { Avatar } from '@tidepool/design-system';"],
  id: 'avatar',
  metadata: { nestable: true },
};
