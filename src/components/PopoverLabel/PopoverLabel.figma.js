// url=https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2133-158
// source=src/components/PopoverLabel/PopoverLabel.js
// component=PopoverLabel
import figma from 'figma';
const instance = figma.selectedInstance;

// State is whether the popover is showing, so it maps to no prop.
const label = instance.getBoolean('Show label') ? ` label="${instance.getString('Label')}"` : '';
const imports = ["import { PopoverLabel } from '@tidepool/design-system';"];
const iconLayer = instance.getInstanceSwap('Icon');
let icon = '';
if (iconLayer && iconLayer.type === 'INSTANCE') {
  const props = iconLayer.executeTemplate().metadata.props || {};
  if (props.name) {
    icon = ` icon={${props.name}}`;
    imports.push(props.iconImport);
  }
}

export default {
  example: figma.code`<PopoverLabel id="popoverLabel"${icon} iconLabel={iconLabel}${label} popoverContent={popoverContent} />`,
  imports,
  id: 'popover-label',
  metadata: { nestable: true },
};
