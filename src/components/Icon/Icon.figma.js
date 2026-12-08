// url=https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=4-17
// source=src/components/Icon/Icon.js
// component=Icon
import figma from 'figma';
const instance = figma.selectedInstance;

// The set's Name values are the Material UI icon names. Parents read `name` from the metadata
// to pass the icon to their own `icon` prop.
const name = instance.getPropertyValue('Name');
const iconImport = `import ${name}Icon from '@material-ui/icons/${name}';`;

export default {
  example: figma.code`<Icon icon={${name}Icon} label="${name}" />`,
  imports: ["import { Icon } from '@tidepool/design-system';", iconImport],
  id: 'icon',
  metadata: { nestable: true, props: { name: `${name}Icon`, iconImport } },
};
