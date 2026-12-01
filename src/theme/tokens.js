import flatMap from 'lodash/flatMap';
import forEach from 'lodash/forEach';
import includes from 'lodash/includes';
import isPlainObject from 'lodash/isPlainObject';
import keyBy from 'lodash/keyBy';
import last from 'lodash/last';
import mapValues from 'lodash/mapValues';
import set from 'lodash/set';
import startsWith from 'lodash/startsWith';

import primitives from '../../tokens/primitives.tokens.json';
import semantic from '../../tokens/semantic.tokens.json';

const ALIAS = /^\{([^}]+)\}$/;
const aliasTarget = value => (ALIAS.exec(value) || [])[1];

// Every token in a tree, with its dotted path; a group's $type applies to the tokens below it.
const collect = (node, trail = [], type = undefined) => flatMap(node, (child, key) => {
  if (startsWith(key, '$')) return [];
  const path = [...trail, key];
  const $type = child.$type || type;
  return '$value' in child
    ? [{ path: path.join('.'), $value: child.$value, $type }]
    : collect(child, path, $type);
});

// A spread of 0px is left out, as the theme writes its shadows.
const shadowCss = ({ offsetX, offsetY, blur, spread, color }) => [
  offsetX, offsetY, blur, ...(parseFloat(spread) ? [spread] : []), color,
].join(' ');

/**
 * Resolves DTCG token trees into the theme's shapes. Aliases are followed to their values,
 * px dimensions become numbers, shadows CSS strings, and a typography token gives back the
 * scale keys it refers to ({fontSizes.4} is 4), which is how theme-ui text variants name them.
 */
export const resolveTokens = (...trees) => {
  const tokens = keyBy(flatMap(trees, tree => collect(tree)), 'path');

  const resolve = (value, path, seen = [path]) => {
    const target = aliasTarget(value);
    if (target) {
      if (!tokens[target]) throw new Error(`Token ${path} refers to ${target}, which does not exist`);
      if (includes(seen, target)) {
        throw new Error(`Token ${path} has a cycle of references: ${[...seen, target].join(' -> ')}`);
      }
      return resolve(tokens[target].$value, path, [...seen, target]);
    }
    return isPlainObject(value) ? mapValues(value, v => resolve(v, path, seen)) : value;
  };

  const format = ({ path, $value, $type }) => {
    if ($type === 'typography') {
      resolve($value, path);
      return mapValues($value, (alias, property) => {
        if (!aliasTarget(alias)) throw new Error(`Token ${path} must refer to a scale for ${property}`);
        const key = last(aliasTarget(alias).split('.'));
        return /^\d+$/.test(key) ? Number(key) : key;
      });
    }
    const value = resolve($value, path);
    if ($type === 'dimension') return parseFloat(value);
    if ($type === 'shadow') return shadowCss(value);
    return value;
  };

  // lodash's set builds a list for a group keyed 0, 1, 2…, as the theme's scales are.
  const resolved = {};
  forEach(tokens, token => set(resolved, token.path.split('.'), format(token)));
  return resolved;
};

export default resolveTokens(primitives, semantic);
