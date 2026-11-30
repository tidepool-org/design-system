import React from 'react';
import { render, screen } from '@testing-library/react';

import { NotificationIcon } from '../../src';

describe('NotificationIcon', () => {
  it('keeps its size when the caller passes sx', () => {
    render(<NotificationIcon data-testid="dot" sx={{ flexShrink: 0 }} />);

    expect(screen.getByTestId('dot')).toHaveStyle({ width: '8px', height: '8px', flexShrink: 0 });
  });
});
