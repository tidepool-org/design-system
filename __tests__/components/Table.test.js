import React from 'react';
import { render, screen } from '@testing-library/react';

import { Table } from '../../src';

const columns = [{ title: 'Name', field: 'name' }];
const data = [{ name: 'Alpha' }, { name: 'Bravo' }, { name: 'Charlie' }];

// i18next is never initialised in this suite, as in an app's unit tests: built-in labels must
// still render, in English.
describe('Table', () => {
  it('shows the default empty text without i18next set up', () => {
    render(<Table id="table" label="table" columns={columns} data={[]} />);

    expect(screen.getByText('There are no results to show.')).toBeInTheDocument();
  });

  it('shows the first page when no page is given', () => {
    render(<Table id="table" label="table" columns={columns} data={data} orderBy="name" pagination rowsPerPage={2} />);

    expect(screen.getByText('Alpha')).toBeInTheDocument();
    expect(screen.getByText('Bravo')).toBeInTheDocument();
    expect(screen.queryByText('Charlie')).not.toBeInTheDocument();
    expect(screen.getByText('Next')).toBeInTheDocument();
  });
});
