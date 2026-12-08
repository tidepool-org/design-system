// url=https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2149-326
// source=src/components/Card/Card.js
// component=Card
import figma from 'figma';
const instance = figma.selectedInstance;

const variant = instance.getEnum('Variant', {
  card: '',
  cardHorizontal: ' variant="containers.cardHorizontal"',
});
const title = instance.getBoolean('Show title') ? ` title="${instance.getString('Title')}"` : '';
const subtitle = instance.getBoolean('Show subtitle') ? ` subtitle="${instance.getString('Subtitle')}"` : '';
const bannerImage = instance.getBoolean('Show banner image') ? ' bannerImage={BannerImage}' : '';
const props = `${variant}${title}${subtitle}${bannerImage} onClick={handleClick}`;

export default {
  example: instance.getBoolean('Show body')
    ? figma.code`<Card${props}>
  ${instance.getSlot('Body')}
</Card>`
    : figma.code`<Card${props} />`,
  imports: ["import { Card } from '@tidepool/design-system';"],
  id: 'card',
  metadata: { nestable: true },
};
