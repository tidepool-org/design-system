// url=https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2171-915
// source=src/components/Table/Table.js
// component=Table
import figma from 'figma';
const instance = figma.selectedInstance;

// Code draws the header and rows from `columns` and `data`.
const variant = instance.getEnum('Variant', {
  default: '',
  condensed: ' variant="condensed"',
});
const pagination = instance.getBoolean('Show pagination') ? ' pagination' : '';

export default {
  example: figma.code`<Table id="table" label={label} columns={columns} data={data}${variant}${pagination} />`,
  imports: ["import { Table } from '@tidepool/design-system';"],
  id: 'table',
  metadata: { nestable: true },
};
