import tokens from './tokens';
import avatars from './base/avatars';
import banners from './base/banners';
import buttons from './base/buttons';
import containers from './base/containers';
import icons from './base/icons';
import inputs from './base/inputs';
import links from './base/links';
import lists from './base/lists';
import steppers from './base/steppers';
import tabGroups from './base/tabGroups';
import paginators from './base/paginators';
import tables from './base/tables';
import tags from './base/tags';
import toasts from './base/toasts';
import forms from './base/forms';

/* eslint-disable max-len */

export const breakpoints = ['512px', '768px', '1024px', '1280px'];

const {
  system,
  bgChart,
  primary,
  secondary,
  neutrals,
  extended,
  typography,
} = tokens;

export const colors = {
  ...system,
  ...bgChart,
  ...primary,
  ...secondary,
  ...neutrals,
  ...extended,
  bg: tokens.bg,
  border: tokens.border,
  brand: tokens.brand,
  feedback: tokens.feedback,
  banner: tokens.banner,
  stat: tokens.stat,
  status: tokens.status,
  tab: tokens.tab,
  text: tokens.text,
};

export const borders = {
  default: `1px solid ${colors.border.default}`,
  thick: `2px solid ${colors.border.default}`,
  input: `1px solid ${colors.border.default}`,
  inputDark: `1px solid ${colors.border.inputDark}`,
  modal: `1px solid ${colors.border.modal}`,
  divider: `2px solid ${colors.border.divider}`,
  dividerDark: `2px solid ${colors.border.dividerDark}`,
  dividerDarkThin: `1px solid ${colors.border.dividerDark}`,
  card: '1px solid rgba(225, 234, 249, 1)',
};

export const {
  fonts,
  fontSizes,
  fontWeights,
  lineHeights,
  radii,
  shadows,
  space,
} = tokens;

export const transitions = {
  easeOut: 'all .2s ease-out',
};

export const zIndices = [0, 10, 100, 1000];

const linkVariants = links({ colors, fonts });

const variants = {
  avatars: avatars({ colors, fonts, fontSizes, fontWeights }),
  banners: banners({ colors, fonts, fontSizes, fontWeights }),
  icons: icons({ colors, fontSizes, radii, space, shadows }),
  inputs: inputs({ borders, colors, fonts, radii, fontSizes, fontWeights, space }),
  links: linkVariants,
  lists: lists(),
  paginators: paginators({ colors, fonts, fontSizes, breakpoints }),
  steppers: steppers({ colors, fonts, fontWeights, fontSizes }),
  tabGroups: tabGroups({ colors, fonts, fontWeights, fontSizes }),
  tables: tables({ borders, colors, fonts, fontSizes, shadows, radii }),
  tags: tags({ colors, fonts, radii, fontWeights }),
  toasts: toasts({ borders, colors, radii, fontSizes, shadows }),
  containers: containers({ borders, colors, radii, space, breakpoints, fonts, fontSizes, fontWeights }),
};

const defaultText = {
  color: 'text.primary',
};

const bodyText = {
  ...defaultText,
  display: 'block',
};

const paragraphText = {
  ...bodyText,
  marginBottom: '1em',

  '&:last-child': {
    marginBottom: 0,
  },
};

// Each variant's font family, size, weight and line height come from its typography token.
const text = {
  headline: { ...typography.headline, ...defaultText },
  subheading: { ...typography.subheading, ...defaultText },
  subheadingBold: { ...typography.subheadingBold, ...defaultText },
  subheadingRegular: { ...typography.subheadingRegular, ...defaultText },
  title: { ...typography.title, ...defaultText },
  mediumTitle: { ...typography.mediumTitle, ...defaultText },
  body0: { ...typography.body0, ...bodyText },
  body1: { ...typography.body1, ...bodyText },
  body1Medium: { ...typography.body1Medium, ...bodyText },
  body1Bold: { ...typography.body1Bold, ...bodyText },
  body2: { ...typography.body2, ...bodyText },
  paragraph0: { ...typography.paragraph0, ...paragraphText },
  paragraph1: { ...typography.paragraph1, ...paragraphText },
  paragraph2: { ...typography.paragraph2, ...paragraphText },

  caption: {
    ...typography.caption,
    ...bodyText,

    '&.error': {
      color: 'feedback.danger',
      ul: {
        paddingLeft: '20px',
        marginTop: 0,
      }
    },

    '&.warning': {
      color: 'feedback.warning',
    },

    '&.required::after': {
      content: '" *"',
      display: 'inline',
    },
  },
};

const styles = {
  a: linkVariants.default,
  hr: { borderBottom: borders.divider },
  dividerDark: { borderBottom: borders.dividerDark },
};

export default {
  breakpoints,
  buttons: buttons({
    colors,
    borders,
    fontSizes,
    radii,
    fonts,
    space,
    fontWeights,
    lineHeights,
    shadows,
    transitions,
  }),
  borders,
  colors,
  fonts,
  fontSizes,
  fontWeights,
  forms: forms({ colors }),
  lineHeights,
  radii,
  shadows,
  space,
  styles,
  text,
  transitions,
  zIndices,
  ...variants,
};
