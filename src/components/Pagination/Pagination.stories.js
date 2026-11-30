import React from 'react';

import range from 'lodash/range';
import { Text } from 'theme-ui';

import Pagination from './Pagination';

/* eslint-disable max-len */

export default {
  title: 'Pagination',
  args: {
    pageCount: 1000,
    initialPage: 99,
    disabled: false,
    showPrevNextControls: true,
    showFirstLastControls: false,
    variant: 'default',
    buttonVariant: 'pagination',
    background: 'transparent',
  },
  argTypes: {
    pageCount: { name: 'Page Count', control: 'select', options: range(5, 1000) },
    initialPage: { name: 'Initial Page', control: 'select', options: range(1, 1000) },
    disabled: { name: 'Disabled', control: 'boolean' },
    showPrevNextControls: { name: 'Show Prev/Next Controls', control: 'boolean' },
    showFirstLastControls: { name: 'Show First/Last Controls', control: 'boolean' },
    variant: {
      name: 'Variant',
      control: { type: 'inline-radio', labels: { default: 'Default', condensed: 'Condensed' } },
      options: ['default', 'condensed'],
    },
    buttonVariant: {
      name: 'Button Variant',
      control: { type: 'inline-radio', labels: { pagination: 'Default', paginationLight: 'Light' } },
      options: ['pagination', 'paginationLight'],
    },
    background: {
      name: 'Background Color',
      control: { type: 'inline-radio', labels: { transparent: 'None', lightestGrey: 'Light Grey' } },
      options: ['transparent', 'lightestGrey'],
    },
  },
};

export const PaginationStory = {
  render: ({
    pageCount,
    initialPage,
    disabled,
    showPrevNextControls,
    showFirstLastControls,
    variant,
    buttonVariant,
    background,
  }) => {
    const [page, setPage] = React.useState(initialPage);

    const handleChange = (event, newValue) => {
      setPage(newValue);
    };

    return (
      <React.Fragment>
        <Pagination
          id="my-paginator"
          page={page}
          count={pageCount}
          onChange={handleChange}
          disabled={disabled}
          hidePrevButton={!showPrevNextControls}
          hideNextButton={!showPrevNextControls}
          showFirstButton={showFirstLastControls}
          showLastButton={showFirstLastControls}
          variant={variant}
          buttonVariant={buttonVariant}
          py={2}
          bg={background}
        />
        <Text
          mt={4}
          fontSize={2}
          fontFamily="default"
          color="text.primary"
          sx={{ textAlign: 'center' }}
        >
          Page Selected: <Text sx={{ fontWeight: 'medium' }}>{page}</Text>
        </Text>
      </React.Fragment>
    );
  },

  name: 'Default',

  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/iuXkrpuLTXExSnuPJE3Jtn/Tidepool-Design-System---Sprint-1?node-id=4%3A992',
    },
  },
};
