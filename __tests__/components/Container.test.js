import React from 'react';
import { render, screen } from '@testing-library/react';

import { Container } from '../../src';

describe('Container', () => {
  it('renders no banner without an image', () => {
    render(<Container title="Title" />);

    expect(screen.getByRole('heading')).toHaveTextContent('Title');
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('renders the banner image it is given', () => {
    render(<Container title="Title" bannerImage="banner.png" />);

    expect(screen.getByRole('img')).toHaveAttribute('src', 'banner.png');
  });
});
