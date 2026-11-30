import React from 'react';
import map from 'lodash/map';

import {
  Headline,
  Title,
  MediumTitle,
  Subheading,
  Body0,
  Body1,
  Body2,
  Paragraph0,
  Paragraph1,
  Paragraph2,
  Caption,
} from './FontStyles';

const styles = {
  Headline,
  Title,
  MediumTitle,
  Subheading,
  Body0,
  Body1,
  Body2,
  Paragraph0,
  Paragraph1,
  Paragraph2,
  Caption,
};

export default {
  title: 'Font Styles',
};

export const AllStyles = {
  name: 'All Styles',
  render: () => (
    <div>
      {map(styles, (Component, name) => (
        <div key={name} style={{ marginBottom: 24 }}>
          <Component>{name}</Component>
        </div>
      ))}
    </div>
  ),
};
