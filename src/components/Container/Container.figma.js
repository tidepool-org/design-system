// url=https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2149-588
// source=src/components/Container/Container.js
// component=Container
import figma from 'figma';
const instance = figma.selectedInstance;

const variant = instance.getEnum('Variant', {
  fluid: '',
  fluidRounded: ' variant="fluidRounded"',
  fluidBordered: ' variant="fluidBordered"',
  large: ' variant="large"',
  largeBordered: ' variant="largeBordered"',
  medium: ' variant="medium"',
  mediumBordered: ' variant="mediumBordered"',
  small: ' variant="small"',
  smallBordered: ' variant="smallBordered"',
  extraSmall: ' variant="extraSmall"',
  extraSmallBordered: ' variant="extraSmallBordered"',
});
const title = instance.getBoolean('Show title') ? ` title="${instance.getString('Title')}"` : '';
const subtitle = instance.getBoolean('Show subtitle') ? ` subtitle="${instance.getString('Subtitle')}"` : '';
const bannerImage = instance.getBoolean('Show banner image') ? '' : ' showBannerImage={false}';
// Code takes the actions as an array of Button props.
const actions = instance.getBoolean('Show actions') ? ' actions={actions}' : '';
const body = instance.getSlot('Body');

export default {
  example: figma.code`<Container${variant}${title}${subtitle}${bannerImage}${actions}>
  ${body}
</Container>`,
  imports: ["import { Container } from '@tidepool/design-system';"],
  id: 'container',
  metadata: { nestable: true },
};
