import React from 'react';
import { render, screen } from '@testing-library/react';

import { DeltaBar } from '../../src';

describe('DeltaBar', () => {
  it('formats its label as a whole percentage by default', () => {
    render(<DeltaBar delta={12} max={30} />);

    expect(screen.getByText('12')).toBeInTheDocument();
  });

  it('uses the formatter it is given', () => {
    render(<DeltaBar delta={12} max={30} formatPercentage={value => `${value * 100} percent`} />);

    expect(screen.getByText('12 percent')).toBeInTheDocument();
  });
});
