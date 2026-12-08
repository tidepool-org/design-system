// url=https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2168-942
// source=src/components/Pagination/Pagination.js
// component=Pagination
import figma from 'figma';
const instance = figma.selectedInstance;

const variant = instance.getEnum('Variant', {
  default: '',
  condensed: ' variant="condensed"',
});
const buttons = instance.getEnum('Buttons', {
  dark: '',
  light: ' buttonVariant="paginationLight"',
});
const state = instance.getEnum('State', {
  default: '',
  disabled: ' disabled',
});
const prevNext = instance.getBoolean('Show previous and next') ? '' : ' hidePrevButton hideNextButton';
const firstLast = instance.getBoolean('Show first and last') ? ' showFirstButton showLastButton' : '';

export default {
  example: figma.code`<Pagination id="pagination" count={count} page={page} onChange={handleChange}${variant}${buttons}${prevNext}${firstLast}${state} />`,
  imports: ["import { Pagination } from '@tidepool/design-system';"],
  id: 'pagination',
  metadata: { nestable: true },
};
