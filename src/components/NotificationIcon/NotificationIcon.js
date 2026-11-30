import React from 'react';
import { Box, BoxProps } from 'theme-ui';
import { colors, radii } from '../../theme/baseTheme';

function NotificationIcon({ sx, ...props }) {
  return <Box
    className="notification-icon"
    ml={2}
    bg={colors.pinks[5]}
    sx={{
      width: '8px',
      height: '8px',
      borderRadius: radii.full,
      ...sx,
    }}
    {...props}
  />;
}

NotificationIcon.propTypes = {
  ...BoxProps,
};

export default NotificationIcon;
