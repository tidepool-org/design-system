// url=https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2198-1310
// source=src/components/SlideShow/SlideShow.js
// component=SlideShow
import figma from 'figma';
const instance = figma.selectedInstance;

// Code renders each slide from `items`, so the Slide slot and the scroll Position map to no prop.
const axis = instance.getEnum('Axis', {
  horizontal: '',
  vertical: '\n  axis="y"',
});

export default {
  example: figma.code`<SlideShow
  label={label}
  items={items}${axis}
  renderItem={({ item, index, isSnapPoint }) => (
    <SlideShowItem key={index} isSnapPoint={isSnapPoint} {...item} />
  )}
/>`,
  imports: ["import { SlideShow, SlideShowItem } from '@tidepool/design-system';"],
  id: 'slide-show',
  metadata: { nestable: true },
};
