import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';

import { Stepper } from '../../src';

describe('Stepper', () => {
  it('labels its actions without i18next set up, and enters the second step from the first', () => {
    const onEnter = jest.fn();
    const steps = [
      { label: 'One', panelContent: <div>Panel one</div> },
      { label: 'Two', panelContent: <div>Panel two</div>, onEnter },
    ];

    render(<Stepper id="stepper" aria-label="steps" steps={steps} />);

    expect(screen.getByText('Back')).toBeInTheDocument();
    expect(onEnter).not.toHaveBeenCalled();

    fireEvent.click(screen.getByText('Continue'));

    expect(screen.getByText('Panel two')).toBeInTheDocument();
    expect(onEnter).toHaveBeenCalledTimes(1);
  });
});
