// Turns the token files into the variables, text styles and effect styles the Figma library
// should hold. It never calls Figma: the sync-figma skill writes this output to the library, and
// --verify compares it with a dump the skill reads back.
//
//   node scripts/tokens-to-figma.js                  print the definitions as JSON
//   node scripts/tokens-to-figma.js --verify <dump>  list the differences; exit 1 if there are any
const fs = require('fs');
const path = require('path');
const every = require('lodash/every');
const filter = require('lodash/filter');
const flatMap = require('lodash/flatMap');
const fromPairs = require('lodash/fromPairs');
const has = require('lodash/has');
const includes = require('lodash/includes');
const indexOf = require('lodash/indexOf');
const isArray = require('lodash/isArray');
const isEqual = require('lodash/isEqual');
const isNumber = require('lodash/isNumber');
const isPlainObject = require('lodash/isPlainObject');
const isString = require('lodash/isString');
const keyBy = require('lodash/keyBy');
const keys = require('lodash/keys');
const map = require('lodash/map');
const mapValues = require('lodash/mapValues');
const round = require('lodash/round');
const sortBy = require('lodash/sortBy');
const startsWith = require('lodash/startsWith');

const FILES = { Primitives: 'primitives.tokens.json', Semantic: 'semantic.tokens.json' };

// Variable type and scopes by token $type, or by $type and top-level group where one $type
// serves several scales. A token matching neither is an error, so nothing gets all-scopes.
const VARIABLES = {
  color: { type: 'COLOR', scopes: ['ALL_FILLS', 'STROKE_COLOR'] },
  'dimension:space': { type: 'FLOAT', scopes: ['GAP'] },
  'dimension:radii': { type: 'FLOAT', scopes: ['CORNER_RADIUS'] },
  'dimension:fontSizes': { type: 'FLOAT', scopes: ['FONT_SIZE'] },
  fontWeight: { type: 'FLOAT', scopes: ['FONT_WEIGHT'] },
  'number:lineHeights': { type: 'FLOAT', scopes: ['LINE_HEIGHT'] },
  fontFamily: { type: 'STRING', scopes: ['FONT_FAMILY'] },
};

const ALIAS = /^\{([^}]+)\}$/;
const aliasTarget = value => (ALIAS.exec(value) || [])[1];

// The rule in tokens/README.md: the token's path with / for each dot.
const figmaName = segments => {
  const name = segments.join('/');
  if (includes(name, '.')) throw new Error(`Figma name ${name} has a dot, which Figma rejects`);
  return name;
};

const collect = (node, collection, trail = [], type = undefined) => flatMap(node, (child, key) => {
  if (startsWith(key, '$')) return [];
  const segments = [...trail, key];
  const $type = child.$type || type;
  return has(child, '$value')
    ? [{
      collection,
      path: segments.join('.'),
      name: figmaName(segments),
      group: segments[0],
      $type,
      $value: child.$value,
    }]
    : collect(child, collection, segments, $type);
});

const px = (value, token) => {
  if (!/^-?\d+(\.\d+)?px$/.test(value)) throw new Error(`Token ${token.path} has ${value}; Figma takes px only`);
  return parseFloat(value);
};

/** The Figma definitions for token trees keyed by collection name, sorted by name. */
const definitions = files => {
  const tokens = flatMap(files, (tree, collection) => collect(tree, collection));
  const byPath = keyBy(tokens, 'path');

  const target = (alias, token) => {
    const found = byPath[aliasTarget(alias)];
    if (!found) throw new Error(`Token ${token.path} refers to ${aliasTarget(alias)}, which does not exist`);
    return found;
  };
  const resolve = (value, token) => (
    aliasTarget(value) ? resolve(target(value, token).$value, token) : value
  );
  const aliasOr = (value, token, literal) => (
    aliasTarget(value) ? { alias: target(value, token).name } : literal(value)
  );

  const variables = flatMap(tokens, token => {
    if (includes(['typography', 'shadow'], token.$type)) return [];
    const variable = VARIABLES[`${token.$type}:${token.group}`] || VARIABLES[token.$type];
    if (!variable) {
      throw new Error(`Token ${token.path} has $type ${token.$type}, which has no Figma mapping`);
    }
    return [{
      collection: token.collection,
      name: token.name,
      type: variable.type,
      scopes: variable.scopes,
      value: aliasOr(token.$value, token, value => (token.$type === 'dimension' ? px(value, token) : value)),
    }];
  });

  const textStyles = map(filter(tokens, { $type: 'typography' }), token => {
    const type = mapValues(token.$value, value => resolve(value, token));
    return {
      name: token.name,
      fontFamily: type.fontFamily.split(',')[0].trim().replace(/"/g, ''),
      fontSize: px(type.fontSize, token),
      fontWeight: type.fontWeight,
      lineHeight: { unit: 'PERCENT', value: round(type.lineHeight * 100, 4) },
    };
  });

  const effectStyles = map(filter(tokens, { $type: 'shadow' }), token => {
    const { color, offsetX, offsetY, blur, spread } = token.$value;
    return {
      name: token.name,
      effects: [{
        type: 'DROP_SHADOW',
        color: aliasOr(color, token, value => value),
        offset: { x: px(offsetX, token), y: px(offsetY, token) },
        radius: px(blur, token),
        spread: px(spread, token),
      }],
    };
  });

  return {
    variables: sortBy(variables, ['collection', 'name']),
    textStyles: sortBy(textStyles, 'name'),
    effectStyles: sortBy(effectStyles, 'name'),
  };
};

// A CSS colour as Figma's RGBA, so the definitions' strings compare with a dump's floats.
const rgba = css => {
  const hex = /^#((?:[0-9a-f]{2}){3,4})$/i.exec(css);
  if (hex) {
    const [r, g, b, a = 1] = map(hex[1].match(/../g), pair => parseInt(pair, 16) / 255);
    return { r, g, b, a };
  }
  const fn = /^rgba?\(([^)]+)\)$/.exec(css);
  if (!fn) throw new Error(`Cannot compare the colour ${css}`);
  const [r, g, b, a = 1] = map(fn[1].split(','), Number);
  return { r: r / 255, g: g / 255, b: b / 255, a };
};

// Figma stores 32-bit floats; four decimals are well inside what an 8-bit colour or a px needs.
const normalize = value => {
  if (isString(value) && /^(#|rgba?\()/.test(value)) return normalize(rgba(value));
  if (isNumber(value)) return round(value, 4);
  if (isArray(value)) return every(value, isString) ? sortBy(value) : map(value, normalize);
  if (isPlainObject(value)) return mapValues(value, normalize);
  return value;
};

const entries = defs => fromPairs([
  ...map(defs.variables, v => [`variable ${v.collection} ${v.name}`, v]),
  ...map(defs.textStyles, s => [`text style ${s.name}`, s]),
  ...map(defs.effectStyles, s => [`effect style ${s.name}`, s]),
]);

/** Compares the definitions with a dump read from Figma in the same shape. */
const verify = (defs, dump) => {
  const want = entries(defs);
  const have = entries(dump);
  const report = [
    ...map(filter(keys(want), key => !(key in have)), key => `missing ${key}`),
    ...flatMap(filter(keys(want), key => key in have), key => (
      isEqual(normalize(want[key]), normalize(have[key])) ? [] : [
        `changed ${key}: Figma has ${JSON.stringify(have[key])}, the tokens ${JSON.stringify(want[key])}`,
      ]
    )),
    ...map(filter(keys(have), key => !(key in want)), key => `added ${key}`),
  ];
  return { status: report.length ? 1 : 0, report };
};

const readTokenFiles = () => mapValues(FILES, file => JSON.parse(
  fs.readFileSync(path.join(__dirname, '..', 'tokens', file), 'utf8')
));

if (require.main === module) {
  const defs = definitions(readTokenFiles());
  const verifyAt = indexOf(process.argv, '--verify');
  if (verifyAt < 0) {
    process.stdout.write(`${JSON.stringify(defs, null, 2)}\n`);
  } else {
    const dump = JSON.parse(fs.readFileSync(process.argv[verifyAt + 1], 'utf8'));
    const { status, report } = verify(defs, dump);
    process.stdout.write(`${report.length ? report.join('\n') : 'No differences'}\n`);
    process.exitCode = status;
  }
}

module.exports = { FILES, definitions, rgba, verify };
