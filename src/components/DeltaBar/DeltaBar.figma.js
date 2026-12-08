// url=https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2149-207
// source=src/components/DeltaBar/DeltaBar.js
// component=DeltaBar
import figma from 'figma';
const instance = figma.selectedInstance;

const value = instance.getString('Value');
const delta = instance.getEnum('Delta', {
  positive: value,
  negative: `-${value}`,
  zero: '0',
});

export default {
  example: figma.code`<DeltaBar delta={${delta}} max={max} />`,
  imports: ["import { DeltaBar } from '@tidepool/design-system';"],
  id: 'delta-bar',
  metadata: { nestable: true },
};
