import React from 'react';
import { render, screen } from '@testing-library/react';

import { TabGroup } from '../../src';

describe('TabGroup', () => {
  it('renders a single panel', () => {
    render(
      <TabGroup id="tabs" aria-label="tabs" tabs={[{ label: 'One' }]} value={0} onChange={jest.fn()}>
        <div>Panel one</div>
      </TabGroup>
    );

    expect(screen.getByText('Panel one')).toHaveAttribute('role', 'tabpanel');
  });
});
