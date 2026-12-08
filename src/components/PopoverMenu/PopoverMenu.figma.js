// url=https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2134-253
// source=src/components/PopoverMenu/PopoverMenu.js
// component=PopoverMenu
import figma from 'figma';
const instance = figma.selectedInstance;

// State is whether the menu is showing, so it maps to no prop.
const imports = ["import { PopoverMenu } from '@tidepool/design-system';"];
const iconLayer = instance.findInstance('Icon');
let icon = '';
if (iconLayer && iconLayer.type === 'INSTANCE') {
  const props = iconLayer.executeTemplate().metadata.props || {};
  if (props.name) {
    icon = ` icon={${props.name}}`;
    imports.push(props.iconImport);
  }
}

export default {
  example: figma.code`<PopoverMenu id="popoverMenu"${icon} iconLabel={iconLabel} items={items} popoverWidth={popoverWidth} />`,
  imports,
  id: 'popover-menu',
  metadata: { nestable: true },
};
