// url=https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2149-616
// source=src/components/Accordion/Accordion.js
// component=Accordion
import figma from 'figma';
const instance = figma.selectedInstance;

const header = instance.getString('Header');
const state = instance.getEnum('State', {
  collapsed: '',
  expanded: ' defaultExpanded',
  disabled: ' disabled',
});
const content = instance.getSlot('Content');

export default {
  example: figma.code`<Accordion label="accordion" header="${header}"${state}>
  ${content}
</Accordion>`,
  imports: ["import { Accordion } from '@tidepool/design-system';"],
  id: 'accordion',
  metadata: { nestable: true },
};
