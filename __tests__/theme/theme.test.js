import filter from 'lodash/filter';
import flatMap from 'lodash/flatMap';
import includes from 'lodash/includes';
import isArray from 'lodash/isArray';
import isPlainObject from 'lodash/isPlainObject';
import isString from 'lodash/isString';

import baseTheme from '../../src/theme/baseTheme';

// Every value in the theme with its dotted path.
const leaves = (node, trail = []) => flatMap(node, (value, key) => (
  isPlainObject(value) || isArray(value)
    ? leaves(value, [...trail, key])
    : [{ path: [...trail, key].join('.'), value }]
));

describe('baseTheme', () => {
  const values = leaves(baseTheme);

  it('has a value wherever the variant files read a scale', () => {
    const missing = filter(values, ({ value }) => value === undefined
      || Number.isNaN(value)
      || (isString(value) && includes(value, 'undefined')));

    expect(missing).toEqual([]);
  });

  it('has no token reference left unresolved', () => {
    expect(filter(values, ({ value }) => isString(value) && /\{[^}]*\}/.test(value))).toEqual([]);
  });
});
