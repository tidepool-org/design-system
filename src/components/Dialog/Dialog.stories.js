import React, { useState } from 'react';

import { Dialog, DialogActions, DialogContent, DialogTitle } from './Dialog';
import Button from '../Button/Button';
import { Paragraph1, MediumTitle } from '../FontStyles/FontStyles';

/* eslint-disable max-len */

export default {
  title: 'Dialogs',
};

export const DialogStory = {
  args: {
    initiallyOpen: true,
    showTitle: true,
    showTitleClose: true,
    titleText: 'Dialog Title',
    showContent: true,
    showDividers: true,
    numberOfParagraphs: 2,
    showActions: true,
    alertOnActions: false,
  },

  argTypes: {
    initiallyOpen: { name: 'Initially Open', control: 'boolean' },
    showTitle: { name: 'Show Title', control: 'boolean' },
    showTitleClose: { name: 'Show Close Icon', control: 'boolean' },
    titleText: { name: 'Title Text', control: 'text' },
    showContent: { name: 'Show Content', control: 'boolean' },
    showDividers: { name: 'Show Dividers', control: 'boolean' },
    numberOfParagraphs: { name: 'Number of Paragraphs', control: 'number' },
    showActions: { name: 'Show Actions', control: 'boolean' },
    alertOnActions: { name: 'Alert on Action', control: 'boolean' },
  },

  render: ({
    initiallyOpen,
    showTitle,
    showTitleClose,
    titleText,
    showContent,
    showDividers,
    numberOfParagraphs,
    showActions,
    alertOnActions,
  }) => {
    const showAlert = alertOnActions;

    const getParagraphs = () => {
      const paragraphs = [];
      let i = numberOfParagraphs;

      while (i > 0) {
        paragraphs.push(
          <Paragraph1 id={`paragraph-${i}`} key={`paragraph-${i}`}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
            exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </Paragraph1>
        );
        i--;
      }

      return paragraphs;
    };

    const [open, setOpen] = useState(initiallyOpen);

    const handleClickOpen = () => setOpen(true);

    const handleClose = () => {
      if (showAlert) alert('Closed!'); // eslint-disable-line no-alert
      setOpen(false);
    };

    const handleSubmit = () => {
      if (showAlert) alert('Submitted!'); // eslint-disable-line no-alert
      setOpen(false);
    };

    return (
      <React.Fragment>
        <Button variant="primary" onClick={handleClickOpen}>
          Open Dialog
        </Button>

        <Dialog
          id="confirmDialog"
          aria-labelledby="dialog-title"
          open={open}
          onClose={handleClose}
          // Disabled focus to allow DialogTitle text knob to focus. Should not disable in regular use
          disableAutoFocus
          disableEnforceFocus
          disableRestoreFocus
        >
          {showTitle && (
            <DialogTitle
              divider={showDividers}
              onClose={handleClose}
              closeIcon={showTitleClose}
            >
              <MediumTitle id="dialog-title">{titleText}</MediumTitle>
            </DialogTitle>
          )}

          {showContent && (
            <DialogContent divider={showDividers}>{getParagraphs()}</DialogContent>
          )}

          {showActions && (
            <DialogActions>
              <Button variant="textSecondary" onClick={() => handleClose(alertOnActions)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={handleSubmit}>
                Confirm
              </Button>
            </DialogActions>
          )}
        </Dialog>
      </React.Fragment>
    );
  },

  name: 'Confirmation',

  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/iuXkrpuLTXExSnuPJE3Jtn/Tidepool-Design-System---Sprint-1?node-id=8%3A826',
    },
  },
};
