// url=https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2100-320
// source=src/components/TextInput/TextInput.js
// component=TextInput
import figma from 'figma';
const instance = figma.selectedInstance;

const label = instance.getString('Label');
const hideLabel = instance.getBoolean('Show label') ? '' : '\n  hideLabel';
const text = instance.getString('Text');
const message = instance.getString('Message');
const content = instance.getEnum('Content', {
  placeholder: `\n  placeholder="${text}"`,
  value: `\n  value="${text}"`,
});
const prefix = instance.getBoolean('Show prefix') ? `\n  prefix="${instance.getString('Prefix')}"` : '';
const suffix = instance.getBoolean('Show suffix') ? `\n  suffix="${instance.getString('Suffix')}"` : '';
const required = instance.getBoolean('Required') ? '\n  required' : '';
const variant = instance.getEnum('Variant', {
  default: '',
  condensed: '\n  variant="condensed"',
});
const state = instance.getEnum('State', {
  default: '',
  focus: '',
  error: `\n  error="${message}"`,
  warning: `\n  warning="${message}"`,
  disabled: '\n  disabled',
});

const imports = ["import { TextInput } from '@tidepool/design-system';"];
let icon = '';
const iconLayer = instance.getBoolean('Show icon') ? instance.getInstanceSwap('Icon') : null;
if (iconLayer && iconLayer.type === 'INSTANCE') {
  const props = iconLayer.executeTemplate().metadata.props || {};
  if (props.name) {
    icon = `\n  icon={${props.name}}\n  iconLabel={iconLabel}`;
    imports.push(props.iconImport);
  }
}

export default {
  example: figma.code`<TextInput
  name="textInput"
  label="${label}"${hideLabel}${content}${prefix}${suffix}${icon}${variant}${required}${state}
/>`,
  imports,
  id: 'text-input',
  metadata: { nestable: true },
};
