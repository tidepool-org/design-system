// url=https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=7-6
// source=src/components/Pill/Pill.js
// component=Pill
import figma from 'figma';
const instance = figma.selectedInstance;

const text = instance.getString('Text');
// The status palettes are theme colour pairs; the rest are named palettes.
const palette = instance.getEnum('colorPalette', {
  'status.declined': ' colorPalette={colors.status.declined}',
  'status.pending': ' colorPalette={colors.status.pending}',
  blues: ' colorPalette="blues"',
  oranges: ' colorPalette="oranges"',
  indigos: ' colorPalette="indigos"',
  cyans: ' colorPalette="cyans"',
  pinks: ' colorPalette="pinks"',
  greens: ' colorPalette="greens"',
  purples: '',
});
const variant = instance.getEnum('Variant', {
  default: '',
  inverse: ' variant="inverse"',
});
const shape = instance.getEnum('Shape', {
  regular: '',
  condensed: ' condensed',
  round: ' round',
});

const imports = ["import { Pill } from '@tidepool/design-system';"];
if (palette.includes('colors.status')) imports.push("import { colors } from '@tidepool/design-system/theme';");

export default {
  example: figma.code`<Pill label={label} text="${text}"${palette}${variant}${shape} />`,
  imports,
  id: 'pill',
  metadata: { nestable: true },
};
