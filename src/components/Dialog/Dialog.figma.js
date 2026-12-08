// url=https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=9-48
// source=src/components/Dialog/Dialog.js
// component=Dialog
import figma from 'figma';
const instance = figma.selectedInstance;

// The mobile layout comes from a media query in code, so Device maps to no prop.
const title = instance.getString('Title');
const closeIcon = instance.getBoolean('Close icon') ? '' : ' closeIcon={false}';
const imports = ["import { Dialog, DialogTitle, DialogContent, DialogActions, MediumTitle } from '@tidepool/design-system';"];
const iconLayer = instance.getBoolean('Show title icon') ? instance.getInstanceSwap('Title icon') : null;
let titleIcon = '';
if (iconLayer && iconLayer.type === 'INSTANCE') {
  const { example, metadata } = iconLayer.executeTemplate();
  titleIcon = figma.code`${example}
    `;
  if (metadata.props && metadata.props.iconImport) {
    imports[0] = imports[0].replace('{ Dialog,', '{ Dialog, Icon,');
    imports.push(metadata.props.iconImport);
  }
}
const content = instance.getSlot('Content');
const actions = instance.getSlot('Actions');

export default {
  example: figma.code`<Dialog id="dialog" open={open} onClose={handleClose}>
  <DialogTitle onClose={handleClose}${closeIcon}>
    ${titleIcon}<MediumTitle>${title}</MediumTitle>
  </DialogTitle>
  <DialogContent>
    ${content}
  </DialogContent>
  <DialogActions>
    ${actions}
  </DialogActions>
</Dialog>`,
  imports,
  id: 'dialog',
  metadata: { nestable: false },
};
