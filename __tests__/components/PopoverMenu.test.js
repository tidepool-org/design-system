import React from 'react';
import { render, screen } from '@testing-library/react';

import { PopoverMenu } from '../../src';

describe('PopoverMenu', () => {
  it('labels its trigger with iconLabel', () => {
    render(<PopoverMenu id="menu" items={[]} iconLabel="Row actions" />);

    expect(screen.getByLabelText('Row actions')).toBeInTheDocument();
  });

  it('labels its trigger "more actions" by default', () => {
    render(<PopoverMenu id="menu" items={[]} />);

    expect(screen.getByLabelText('more actions')).toBeInTheDocument();
  });
});
