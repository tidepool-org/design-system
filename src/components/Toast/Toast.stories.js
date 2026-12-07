import React from 'react';

import Button from '../Button/Button';
import Toast from './Toast';

/* eslint-disable max-len */

export default {
  title: 'Toasts',
};

export const Toasts = {
  args: {
    message: 'You have done something worth calling out.',
    variant: 'info',
    autoDismiss: '4000',
  },
  argTypes: {
    message: { name: 'Message', control: 'text' },
    variant: {
      name: 'Variant',
      options: ['info', 'success', 'warning', 'danger'],
      control: {
        type: 'inline-radio',
        labels: { info: 'info', success: 'success', warning: 'warning', danger: 'danger' },
      },
    },
    autoDismiss: {
      name: 'Auto dismiss time',
      options: ['', '2000', '4000'],
      control: {
        type: 'inline-radio',
        labels: { '': 'Never', 2000: '2s', 4000: '4s' },
      },
    },
  },

  render: ({ message, variant, autoDismiss }) => {
    const [open, setOpen] = React.useState(false);

    const onClose = () => setOpen(false);

    return (
      <React.Fragment>
        <Button onClick={() => setOpen(true)}>Open Toast</Button>
        <Toast
          message={message}
          onClose={onClose}
          open={open}
          variant={variant}
          autoHideDuration={parseInt(autoDismiss, 10) || null}
        />
      </React.Fragment>
    );
  },

  name: 'Toasts',

  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/v6Oq70QLGZz4zUUQaercbs/Tidepool-Web---DESIGN-SYSTEM?node-id=2067-64',
    },
  },
};
