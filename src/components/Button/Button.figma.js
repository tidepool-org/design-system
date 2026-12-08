// url=https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=5-54
// source=src/components/Button/Button.js
// component=Button
import figma from 'figma';
const instance = figma.selectedInstance;

const label = instance.getString('Label');
const variant = instance.getEnum('Variant', {
  primary: 'primary',
  secondary: 'secondary',
  textSecondary: 'textSecondary',
  danger: 'danger',
  tertiary: 'tertiary',
  textPrimary: 'textPrimary',
  filter: 'filter',
  chip: 'chip',
  large: 'large',
  actionListItem: 'actionListItem',
  actionListItemDanger: 'actionListItemDanger',
  primaryCondensed: 'primaryCondensed',
  pagination: 'pagination',
  paginationLight: 'paginationLight',
  paginationDot: 'paginationDot',
});
const state = instance.getEnum('State', {
  default: '',
  disabled: ' disabled',
  processing: ' processing',
  selected: ' selected',
  selectedDisabled: ' selected disabled',
});

// The left icon is swappable; the right icon is a fixed layer. Code takes one icon and its side.
let iconLayer = null;
let iconPosition = '';
if (instance.getBoolean('Show icon')) {
  iconLayer = instance.getInstanceSwap('Icon');
  iconPosition = ' iconPosition="left"';
} else if (instance.getBoolean('Show right icon')) {
  iconLayer = instance.findInstance('Right icon');
}
let icon = '';
const imports = ["import { Button } from '@tidepool/design-system';"];
if (iconLayer && iconLayer.type === 'INSTANCE') {
  const props = iconLayer.executeTemplate().metadata.props || {};
  if (props.name) {
    icon = ` icon={${props.name}}${iconPosition}`;
    imports.push(props.iconImport);
  }
}

export default {
  example: figma.code`<Button variant="${variant}"${state}${icon}>${label}</Button>`,
  imports,
  id: 'button',
  metadata: { nestable: true, props: { label } },
};
