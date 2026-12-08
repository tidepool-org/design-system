// url=https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2067-64
// source=src/components/Toast/Toast.js
// component=Toast
import figma from 'figma';
const instance = figma.selectedInstance;

const message = instance.getString('Message');
const variant = instance.getEnum('Variant', {
  info: 'info',
  success: 'success',
  warning: 'warning',
  danger: 'danger',
});

export default {
  example: figma.code`<Toast open={open} onClose={handleClose} message="${message}" variant="${variant}" />`,
  imports: ["import { Toast } from '@tidepool/design-system';"],
  id: 'toast',
  metadata: { nestable: true },
};
