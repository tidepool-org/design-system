import React from 'react';
import { ThemeProvider } from '@emotion/react';
import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';

import baseTheme from '../src/theme/baseTheme';
import './global.css';
import './fonts.css';

// Keys are the English text, as in the app; with no resources every key renders as itself.
i18next.use(initReactI18next).init({
  lng: 'en',
  fallbackLng: 'en',
  keySeparator: false,
  nsSeparator: '|',
  interpolation: { escapeValue: false },
  returnEmptyString: false,
  initImmediate: false,
  resources: { en: { translation: {} } },
});

const withTheme = Story => (
  <ThemeProvider theme={baseTheme}>
    <Story />
  </ThemeProvider>
);

const preview = {
  decorators: [withTheme],
};

export default preview;
