import React from 'react';

import { Box } from 'theme-ui';
import MoreHorizRoundedIcon from '@material-ui/icons/MoreHorizRounded';
import NotificationsRoundedIcon from '@material-ui/icons/NotificationsRounded';

import TabGroup from './TabGroup';
import Icon from '../Icon/Icon';

/* eslint-disable max-len */

export default {
  title: 'Tabs',
  args: {
    tab1Disabled: false,
    tab2Disabled: false,
    tab3Disabled: false,
    orientation: 'horizontal',
    background: 'transparent',
  },
  argTypes: {
    tab1Disabled: { name: 'Tab 1 Disabled', control: 'boolean' },
    tab2Disabled: { name: 'Tab 2 Disabled', control: 'boolean' },
    tab3Disabled: { name: 'Tab 3 Disabled', control: 'boolean' },
    orientation: {
      name: 'Tabs Orientation',
      control: { type: 'inline-radio', labels: { horizontal: 'Horizontal', vertical: 'Vertical' } },
      options: ['horizontal', 'vertical'],
    },
    background: {
      name: 'Tabs Background',
      control: { type: 'inline-radio', labels: { transparent: 'None', lightGrey: 'Light Grey' } },
      options: ['transparent', 'lightGrey'],
    },
  },
};

export const TabGroupStory = {
  render: ({ tab1Disabled, tab2Disabled, tab3Disabled, orientation, background }) => {
    const [selected, setSelected] = React.useState(0);

    const handleChange = (event, newValue) => {
      setSelected(newValue);
    };

    const props = {
      tabs: [
        {
          label: 'One',
          disabled: tab1Disabled,
        },
        {
          icon: <Icon label="notifications" icon={NotificationsRoundedIcon} />,
          disabled: tab2Disabled,
        },
        {
          icon: <Icon label="more" icon={MoreHorizRoundedIcon} />,
          label: 'Three',
          disabled: tab3Disabled,
        },
        {
          label: 'Four',
        },
        {
          label: 'Five',
        },
        {
          label: 'Six',
        },
      ],
      variant: orientation,
      'aria-label': 'My Tab Group',
      id: 'my-tab-group',
      onChange: handleChange,
      value: selected,
      themeProps: {
        wrapper: {
          margin: 2,
          sx: {
            border: '1px solid #eee',
          },
        },
        panel: {
          padding: 3,
          minHeight: '20em',
        },
        tabs: {
          backgroundColor: background,
        },
      },
    };

    return (
      <TabGroup {...props}>
        <Box>Content 1</Box>
        <Box>Content 2</Box>
        <Box>Content 3</Box>
        <Box>Content 4</Box>
        <Box>Content 5</Box>
        <Box>Content 6</Box>
      </TabGroup>
    );
  },

  name: 'Tab Group',

  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/iuXkrpuLTXExSnuPJE3Jtn/Tidepool-Design-System---Sprint-1?node-id=51%3A131',
    },
  },
};
