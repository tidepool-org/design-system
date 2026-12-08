// url=https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2098-28
// source=src/components/Tag/Tag.js
// component=Tag
import figma from 'figma';
const instance = figma.selectedInstance;

const name = instance.getString('Text');
const variant = instance.getEnum('Variant', {
  default: '',
  compact: ' variant="compact"',
});

export default {
  example: figma.code`<Tag id="tag" name="${name}"${variant} />`,
  imports: ["import { Tag } from '@tidepool/design-system';"],
  id: 'tag',
  metadata: { nestable: true },
};
