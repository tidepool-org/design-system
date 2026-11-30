import React from 'react';
import { render, screen } from '@testing-library/react';

import { MultiSelect } from '../../src';

const options = [{ value: 'alpha', label: 'Alpha' }];

describe('MultiSelect', () => {
  it('renders its placeholder with no value given and without i18next set up', () => {
    render(<MultiSelect name="select" options={options} setFieldValue={jest.fn()} />);

    expect(screen.getByText('Select one or more')).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toBeEnabled();
  });

  it('disables the select when disabled', () => {
    render(<MultiSelect name="select" options={options} setFieldValue={jest.fn()} disabled />);

    // react-select hides its input while disabled
    expect(screen.getByRole('combobox', { hidden: true })).toBeDisabled();
  });
});
