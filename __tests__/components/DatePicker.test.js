import React from 'react';
import { render, screen } from '@testing-library/react';

import { DatePicker, DateRangePicker } from '../../src';

describe('DatePicker', () => {
  it('points its label at the input', () => {
    render(<DatePicker id="date" label="Visit date" />);

    expect(screen.getByLabelText('Visit date')).toHaveAttribute('id', 'date');
  });
});

describe('DateRangePicker', () => {
  it('renders without a display format function, its label pointing at the start input', () => {
    render(<DateRangePicker startDateId="start" endDateId="end" label="Visit dates" />);

    expect(screen.getByLabelText('Visit dates')).toHaveAttribute('id', 'start');
  });
});
