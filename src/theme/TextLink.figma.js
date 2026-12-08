// url=https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=7-9
// source=src/theme/base/links.js
// component=Link
import figma from 'figma';
const instance = figma.selectedInstance;

// A text link is theme-ui's Link styled by the theme; the set has one variant.
const text = instance.getString('Text');

export default {
  example: figma.code`<Link href={href}>${text}</Link>`,
  imports: ["import { Link } from 'theme-ui';"],
  id: 'text-link',
  metadata: { nestable: true },
};
