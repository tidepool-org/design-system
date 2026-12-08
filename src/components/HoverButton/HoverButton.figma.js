// url=https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2134-212
// source=src/components/HoverButton/HoverButton.js
// component=HoverButton
import figma from 'figma';
const instance = figma.selectedInstance;

// State is the hover interaction, so it maps to no prop.
const hide = instance.getEnum('Hide children on hover', {
  false: '',
  true: ' hideChildrenOnHover',
});
const button = instance.findInstance('Button');
const buttonLabel = button && button.type === 'INSTANCE'
  ? (button.executeTemplate().metadata.props || {}).label
  : undefined;
const buttonText = buttonLabel ? ` buttonText="${buttonLabel}"` : '';
const content = instance.getSlot('Content');

export default {
  example: figma.code`<HoverButton${buttonText} onClick={handleClick}${hide}>
  ${content}
</HoverButton>`,
  imports: ["import { HoverButton } from '@tidepool/design-system';"],
  id: 'hover-button',
  metadata: { nestable: true },
};
