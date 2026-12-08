// url=https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2172-730
// source=src/components/TabGroup/TabGroup.js
// component=TabGroup
import figma from 'figma';
const instance = figma.selectedInstance;

// Code builds the tabs from the `tabs` array; the panels are its children.
const variant = instance.getEnum('Orientation', {
  horizontal: '',
  vertical: ' variant="vertical"',
});
const panel = instance.getSlot('Panel');

export default {
  example: figma.code`<TabGroup id="tabGroup" aria-label={label} tabs={tabs} value={value} onChange={handleChange}${variant}>
  ${panel}
</TabGroup>`,
  imports: ["import { TabGroup } from '@tidepool/design-system';"],
  id: 'tab-group',
  metadata: { nestable: true },
};
