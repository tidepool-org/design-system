import * as designSystem from '../src';

const expectedExports = [
  'Accordion',
  'Avatar',
  'Banner',
  'BaseButton',
  'Body0',
  'Body1',
  'Body2',
  'Button',
  'Caption',
  'Card',
  'Checkbox',
  'Container',
  'DIALOG_FULL_SCREEN_QUERY',
  'DatePicker',
  'DateRangePicker',
  'DeltaBar',
  'Dialog',
  'DialogActions',
  'DialogContent',
  'DialogTitle',
  'Headline',
  'HoverButton',
  'Icon',
  'MediumTitle',
  'MultiSelect',
  'NotificationIcon',
  'Pagination',
  'Paragraph0',
  'Paragraph1',
  'Paragraph2',
  'Pill',
  'Popover',
  'PopoverElement',
  'PopoverLabel',
  'PopoverMenu',
  'RadioGroup',
  'Select',
  'SlideShow',
  'SlideShowItem',
  'Stepper',
  'Subheading',
  'TabGroup',
  'Table',
  'Tag',
  'TagList',
  'TextInput',
  'Title',
  'Toast',
];

describe('package exports', () => {
  it('should export every component, and nothing undefined', () => {
    expect(Object.keys(designSystem).sort()).toEqual([...expectedExports].sort());
    expectedExports.forEach(name => expect(designSystem[name]).toBeDefined());
  });
});
