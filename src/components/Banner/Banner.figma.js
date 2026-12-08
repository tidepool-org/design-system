// url=https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2149-313
// source=src/components/Banner/Banner.js
// component=Banner
import figma from 'figma';
const instance = figma.selectedInstance;

const variant = instance.getEnum('Variant', {
  info: '',
  warning: ' variant="warning"',
  danger: ' variant="danger"',
  success: ' variant="success"',
});
const message = instance.getString('Message');
const title = instance.getBoolean('Show title') ? ` title="${instance.getString('Title')}"` : '';
const link = instance.getBoolean('Show message link')
  ? ` messageLinkText="${instance.getString('Message link')}" onClickMessageLink={handleClickMessageLink}`
  : '';
const icon = instance.getBoolean('Show icon') ? '' : ' showIcon={false}';
const dismiss = instance.getBoolean('Dismissable') ? ' onDismiss={handleDismiss}' : ' dismissable={false}';

// The action button's label is the button's own Label property.
let action = '';
if (instance.getBoolean('Show action')) {
  const button = instance.findInstance('Action button');
  const actionText = button && button.type === 'INSTANCE'
    ? (button.executeTemplate().metadata.props || {}).label
    : undefined;
  if (actionText) action = ` actionText="${actionText}" onAction={handleAction}`;
}

export default {
  example: figma.code`<Banner${variant}${title} message="${message}"${link}${action}${icon}${dismiss} />`,
  imports: ["import { Banner } from '@tidepool/design-system';"],
  id: 'banner',
  metadata: { nestable: true },
};
