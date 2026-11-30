import React from 'react';

import { action } from 'storybook/actions';
import { Box } from 'theme-ui';

import Stepper from './Stepper';
import Checkbox from '../Checkbox/Checkbox';

/* eslint-disable max-len */

export default {
  title: 'Stepper',
};

const sleep = (m) => new Promise((r) => setTimeout(r, m));

export const StepperStory = {
  args: {
    orientation: 'horizontal',
    background: 'transparent',
    disableDefaultStepHandlers: false,
  },

  argTypes: {
    orientation: {
      name: 'Stepper Orientation',
      control: { type: 'inline-radio', labels: { horizontal: 'Horizontal', vertical: 'Vertical' } },
      options: ['horizontal', 'vertical'],
    },
    background: {
      name: 'Stepper Background',
      control: { type: 'inline-radio', labels: { transparent: 'None', lightGrey: 'Light Grey' } },
      options: ['transparent', 'lightGrey'],
    },
    disableDefaultStepHandlers: { name: 'Disable Default Step Handlers', control: 'boolean' },
  },

  render: ({ orientation, background, disableDefaultStepHandlers }) => {
    const [profileValid, setProfileValid] = React.useState(false);
    const [prescriptionReviewed, setPrescriptionReviewed] = React.useState(false);
    const handleCheckProfile = (e) => setProfileValid(e.target.checked);
    const handleCheckReview = (e) => setPrescriptionReviewed(e.target.checked);

    const initialAsyncState = () => ({ pending: false, complete: false });
    const [profileAsyncState, setProfileAsyncState] = React.useState(initialAsyncState());
    const [finalAsyncState, setFinalAsyncState] = React.useState(initialAsyncState());

    const renderStepContent = (text) => <Box>{text}</Box>;

    const renderStepConfirmation = (name, label, checked, onChange) => (
      <Checkbox checked={checked} name={name} label={label} onChange={onChange} required />
    );

    const steps = [
      {
        label: 'Create Patient Account',
        onComplete: action('Patient Account Created'),
        subSteps: [
          {
            label: 'Step One',
            onComplete: action('Account Step One Complete'),
            panelContent: renderStepContent('Patient Account Step One'),
          },
          {
            label: 'Step Two',
            onComplete: action('Account Step Two Complete'),
            panelContent: renderStepContent('Patient Account Step Two'),
          },
          {
            label: 'Step Three',
            onComplete: action('Account Step Three Complete'),
            panelContent: renderStepContent('Patient Account Step Three'),
          },
        ],
      },
      {
        label: 'Complete Patient Profile',
        onComplete: action('Patient Profile Uploaded'),
        optional: true,
        subSteps: [
          {
            label: 'Step One',
            onComplete: action('Profile Step One Complete'),
            panelContent: renderStepContent('Patient Profile Step One'),
          },
          {
            label: 'Step Two',
            onComplete: action('Profile Step Two Complete'),
            backText: 'Back to Profile Step One',
            panelContent: renderStepContent('Patient Profile Step Two'),
          },
          {
            label: 'Step Three',
            onComplete: async () => {
              setProfileAsyncState({ pending: true, complete: false });
              await sleep(2000);
              setProfileAsyncState({ pending: false, complete: true });
            },
            disableComplete: !profileValid,
            completeText: profileValid ? 'Good to Go!' : 'Not yet...',
            asyncState: profileAsyncState,
            backText: 'Back to Profile Step Two',
            panelContent: renderStepConfirmation(
              'profile-checkbox',
              'The profile details are correct',
              profileValid,
              handleCheckProfile
            ),
          },
        ],
      },
      {
        label: 'Enter Therapy Settings',
        onComplete: action('Therapy Settings Completed'),
        completeText: 'Review Prescription',
        panelContent: renderStepContent('Therapy Settings Form'),
      },
      {
        label: 'Review and Send Prescription',
        onComplete: async () => {
          setFinalAsyncState({ pending: true, complete: false });
          await sleep(2000);
          setFinalAsyncState({ pending: false, complete: true });
        },
        disableComplete: !prescriptionReviewed || finalAsyncState.complete,
        asyncState: finalAsyncState,
        completed: finalAsyncState.complete,
        completeText: 'Send Prescription',
        panelContent: renderStepConfirmation(
          'review-checkbox',
          'The prescription details are correct',
          prescriptionReviewed,
          handleCheckReview
        ),
      },
    ];

    const props = {
      steps,
      variant: orientation,
      disableDefaultStepHandlers,
      'aria-label': 'My Stepper',
      id: 'my-stepper',
      history: window.top.history,
      location: window.top.location,
      onStepChange: (...args) => {
        setPrescriptionReviewed(false);
        setFinalAsyncState(initialAsyncState());
        action('On Step')(args[0]);
      },
      themeProps: {
        wrapper: {
          margin: 2,
          padding: 2,
          sx: {
            border: '1px solid #eee',
          },
        },
        panel: {
          padding: 3,
          minHeight: '20em',
        },
        steps: {
          backgroundColor: background,
        },
      },
    };

    return <Stepper {...props} />;
  },

  name: 'Stepper Group',

  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/iuXkrpuLTXExSnuPJE3Jtn/Tidepool-Design-System---Sprint-1?node-id=48%3A244',
    },
  },
};
