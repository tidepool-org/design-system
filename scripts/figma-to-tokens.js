// Updates the token files from the Figma library's variables, the reverse of tokens-to-figma.js.
// It never calls Figma: the propose-tokens skill reads the variables into a DTCG file first.
//
//   node scripts/figma-to-tokens.js <variables.json>            update tokens/ and print the report
//   node scripts/figma-to-tokens.js <variables.json> --dry-run  print the report only
//
// The input holds one DTCG tree per variable collection, keyed by the collection's name
// ({ "Primitives": {...}, "Semantic": {...} }), with groups following the variable names:
// system/indigo30 is { "system": { "indigo30": { "$type": "color", "$value": "#627CFF" } } }.
// It exits 1 and writes nothing when any variable is rejected.
const fs = require('fs');
const path = require('path');
const cloneDeep = require('lodash/cloneDeep');
const every = require('lodash/every');
const filter = require('lodash/filter');
const flatMap = require('lodash/flatMap');
const forEach = require('lodash/forEach');
const get = require('lodash/get');
const has = require('lodash/has');
const includes = require('lodash/includes');
const isEqual = require('lodash/isEqual');
const isPlainObject = require('lodash/isPlainObject');
const isString = require('lodash/isString');
const keyBy = require('lodash/keyBy');
const keys = require('lodash/keys');
const map = require('lodash/map');
const mapValues = require('lodash/mapValues');
const reduce = require('lodash/reduce');
const round = require('lodash/round');
const set = require('lodash/set');
const some = require('lodash/some');
const sortBy = require('lodash/sortBy');
const startsWith = require('lodash/startsWith');

const { FILES, rgba } = require('./tokens-to-figma');

// The Figma variable type each token $type becomes. Typography and shadow tokens are styles,
// not variables, so they have none.
const FIGMA_TYPES = {
  color: 'COLOR',
  dimension: 'FLOAT',
  number: 'FLOAT',
  fontWeight: 'FLOAT',
  fontFamily: 'STRING',
  string: 'STRING',
};

const ALIAS = /^\{([^}]+)\}$/;
const aliasTarget = value => (isString(value) ? (ALIAS.exec(value) || [])[1] : undefined);
const SEGMENT = /^[A-Za-z0-9]+$/;

const walk = (node, collection, trail = [], type = undefined) => flatMap(node, (child, key) => {
  if (startsWith(key, '$') || !isPlainObject(child)) return [];
  const segments = [...trail, key];
  const $type = child.$type || type;
  return has(child, '$value')
    ? [{ collection, segments, path: segments.join('.'), $type, $value: child.$value }]
    : walk(child, collection, segments, $type);
});

// The value written into a token of the given $type: a dimension is px, as the files write it.
const tokenValue = (value, $type) => {
  if (aliasTarget(value)) return value;
  if ($type === 'dimension') return `${parseFloat(value)}px`;
  if (FIGMA_TYPES[$type] === 'FLOAT') return Number(value);
  return value;
};

const invalid = (value, $type) => {
  if (aliasTarget(value)) return false;
  if (FIGMA_TYPES[$type] === 'FLOAT') return !Number.isFinite(parseFloat(value));
  if ($type === 'color') {
    try {
      rgba(value);
      return false;
    } catch (e) {
      return true;
    }
  }
  return !isString(value);
};

// Figma keeps colours as floats, so two colours are the same when their 8-bit channels are.
const same = (a, b, $type) => {
  if (aliasTarget(a) || aliasTarget(b)) return a === b;
  if ($type === 'color') {
    const bytes = css => map(rgba(css), channel => Math.round(channel * 255));
    return isEqual(bytes(a), bytes(b));
  }
  if (FIGMA_TYPES[$type] === 'FLOAT') return round(parseFloat(a), 4) === round(parseFloat(b), 4);
  return a === b;
};

// The $type a group gives its tokens: its own, or the nearest one above it.
const typeOf = (tree, segments) => reduce(segments, ({ node, $type }, key) => ({
  node: node[key],
  $type: node[key].$type || $type,
}), { node: tree, $type: undefined }).$type;

const references = value => (isPlainObject(value)
  ? flatMap(value, references)
  : filter([aliasTarget(value)]));

// Every token that refers to the given one, directly or through other references.
const dependentsOf = (tokens, target) => {
  const found = [];
  let next = [target];
  while (next.length) {
    const current = next;
    next = map(filter(tokens, token => !includes(found, token.path)
      && some(references(token.$value), ref => includes(current, ref))), 'path');
    found.push(...next);
  }
  return sortBy(found);
};

const TOKEN_LINE = /^(\s*)"([^"]+)": \{ "\$value": .* \}(,?)$/;
const GROUP_OPEN = /^\s*"([^"]+)": \{$/;
const CLOSE = /^\s*\},?$/;
const line = (indent, key, value, comma) => (
  `${indent}"${key}": { "$value": ${JSON.stringify(value)} }${comma}`
);

// Edits the file's text line by line, so that untouched tokens keep their formatting, then
// checks the result parses to the intended tree.
const edit = (text, changes, additions) => {
  const lines = text.split('\n');
  const stack = [];
  const tokenAt = {};
  const lastChildAt = {};
  forEach(lines, (current, index) => {
    const token = TOKEN_LINE.exec(current);
    if (token) {
      tokenAt[[...stack, token[2]].join('.')] = index;
      lastChildAt[stack.join('.')] = index;
    } else if (GROUP_OPEN.test(current)) {
      stack.push(GROUP_OPEN.exec(current)[1]);
    } else if (CLOSE.test(current) && stack.length) {
      stack.pop();
      lastChildAt[stack.join('.')] = index;
    }
  });

  forEach(changes, ({ segments, value }) => {
    const index = tokenAt[segments.join('.')];
    const [, indent, key, comma] = TOKEN_LINE.exec(lines[index]);
    lines[index] = line(indent, key, value, comma);
  });

  const inserts = {};
  forEach(additions, ({ segments, value }) => {
    const anchor = lastChildAt[segments.slice(0, -1).join('.')];
    (inserts[anchor] = inserts[anchor] || []).push({ key: segments[segments.length - 1], value });
  });
  const output = flatMap(lines, (current, index) => {
    if (!inserts[index]) return [current];
    const indent = /^\s*/.exec(current)[0];
    const added = inserts[index];
    return [
      /,$/.test(current) ? current : `${current},`,
      ...map(added, ({ key, value }, n) => line(indent, key, value, n < added.length - 1 ? ',' : '')),
    ];
  }).join('\n');

  const expected = cloneDeep(JSON.parse(text));
  forEach([...changes, ...additions], ({ segments, value }) => set(expected, [...segments, '$value'], value));
  if (!isEqual(JSON.parse(output), expected)) {
    throw new Error('The token file edit did not give the intended tree');
  }
  return output;
};

/**
 * Compares a DTCG export of the library's variables with the token files' text, keyed by
 * collection, and returns the change report and the files' new text.
 */
const figmaToTokens = (texts, input) => {
  const trees = mapValues(texts, text => JSON.parse(text));
  const tokens = flatMap(trees, (tree, collection) => walk(tree, collection));
  const byPath = keyBy(tokens, 'path');
  const variables = flatMap(input, (tree, collection) => walk(tree, collection));
  const inputPaths = map(variables, 'path');

  const rejected = map(filter(keys(input), collection => !FILES[collection]), collection => ({
    variable: collection,
    reason: `The collection ${collection} is not one of ${keys(FILES).join(' or ')}`,
  }));
  const changed = [];
  const added = [];

  forEach(variables, variable => {
    const name = variable.segments.join('/');
    const reject = reason => rejected.push({ variable: name, reason: `${name}: ${reason}` });
    if (!FILES[variable.collection]) return;
    if (!every(variable.segments, segment => SEGMENT.test(segment))) {
      reject('each part of a name must be letters and digits only, separated by /');
      return;
    }
    if (!FIGMA_TYPES[variable.$type]) {
      reject(`its type ${variable.$type} has no token type`);
      return;
    }
    const target = aliasTarget(variable.$value);
    if (target && !byPath[target] && !includes(inputPaths, target)) {
      reject(`it refers to ${target.split('.').join('/')}, which does not exist`);
      return;
    }

    const token = byPath[variable.path];
    if (token) {
      if (token.collection !== variable.collection) {
        reject(`it is in the ${token.collection} collection in the repo, not ${variable.collection}`);
      } else if (FIGMA_TYPES[token.$type] !== FIGMA_TYPES[variable.$type]) {
        reject(`its type changed from ${token.$type} to ${variable.$type}`);
      } else if (invalid(variable.$value, token.$type)) {
        reject(`${JSON.stringify(variable.$value)} is not a ${token.$type} value`);
      } else if (!same(token.$value, variable.$value, token.$type)) {
        changed.push({ ...token, value: tokenValue(variable.$value, token.$type) });
      }
      return;
    }

    // ponytail: a new token goes into a group that exists; an engineer adds new groups.
    const groupSegments = variable.segments.slice(0, -1);
    const group = get(trees[variable.collection], groupSegments);
    if (!isPlainObject(group) || has(group, '$value')) {
      reject(`its group ${groupSegments.join('/')} does not exist in ${FILES[variable.collection]}`);
      return;
    }
    const $type = typeOf(trees[variable.collection], groupSegments) || variable.$type;
    if (FIGMA_TYPES[$type] !== FIGMA_TYPES[variable.$type]) {
      reject(`it is a ${variable.$type} but its group holds ${$type} tokens`);
    } else if (invalid(variable.$value, $type)) {
      reject(`${JSON.stringify(variable.$value)} is not a ${$type} value`);
    } else {
      added.push({ ...variable, $type, value: tokenValue(variable.$value, $type) });
    }
  });

  const missing = filter(tokens, token => (
    FIGMA_TYPES[token.$type] && !includes(inputPaths, token.path)
  ));
  const changedAt = keyBy(changed, 'path');
  const after = [
    ...map(tokens, token => ({ ...token, $value: get(changedAt, [token.path, 'value'], token.$value) })),
    ...map(added, token => ({ ...token, $value: token.value })),
  ];
  const entry = token => ({
    token: token.path,
    variable: token.segments.join('/'),
    file: FILES[token.collection],
  });

  const report = {
    changed: map(changed, token => ({
      ...entry(token),
      old: token.$value,
      new: token.value,
      dependents: dependentsOf(after, token.path),
    })),
    added: map(added, token => ({ ...entry(token), new: token.value, dependents: [] })),
    missing: map(missing, entry),
    rejected,
  };
  if (rejected.length) return { report, texts };

  return {
    report,
    texts: mapValues(texts, (text, collection) => {
      const mine = list => filter(list, { collection });
      return mine(changed).length || mine(added).length
        ? edit(text, mine(changed), mine(added))
        : text;
    }),
  };
};

if (require.main === module) {
  const [inputPath] = filter(process.argv.slice(2), arg => !startsWith(arg, '--'));
  if (!inputPath) {
    process.stderr.write('Usage: node scripts/figma-to-tokens.js <variables.json> [--dry-run]\n');
    process.exit(2);
  }
  const dir = path.join(__dirname, '..', 'tokens');
  const texts = mapValues(FILES, file => fs.readFileSync(path.join(dir, file), 'utf8'));
  const input = JSON.parse(fs.readFileSync(inputPath, 'utf8'));
  const { report, texts: updated } = figmaToTokens(texts, input);
  process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
  if (report.rejected.length) {
    process.exitCode = 1;
  } else if (!includes(process.argv, '--dry-run')) {
    forEach(updated, (text, collection) => {
      if (text !== texts[collection]) fs.writeFileSync(path.join(dir, FILES[collection]), text);
    });
  }
}

module.exports = { figmaToTokens };
