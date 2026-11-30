import React from 'react';
import { render, screen } from '@testing-library/react';

import { Pagination } from '../../src';

describe('Pagination', () => {
  it('labels its controls without i18next set up', () => {
    render(<Pagination id="pagination" count={3} />);

    expect(screen.getByText('Previous')).toBeInTheDocument();
    expect(screen.getByText('Next')).toBeInTheDocument();
  });

  it('takes its labels from controlLabels', () => {
    render(<Pagination id="pagination" count={3} controlLabels={{ first: 'Start', previous: 'Earlier', next: 'Later', last: 'End' }} />);

    expect(screen.getByText('Earlier')).toBeInTheDocument();
    expect(screen.getByText('Later')).toBeInTheDocument();
  });
});
