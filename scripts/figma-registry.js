// Says which components' Figma sets are behind their source, from figma/registry.json. It never
// calls Figma: the sync-figma skill updates the library and then stamps the registry.
//
//   node scripts/figma-registry.js status            print each component's state
//   node scripts/figma-registry.js status --check    the same; exit 1 unless every one is current
//   node scripts/figma-registry.js status --changed <file>...
//                                                    only the components those files belong to
//   node scripts/figma-registry.js stamp <Name>...   record the hash, package version and date
//
// The script runs on Node's built-ins alone, so it uses native array methods.
/* eslint-disable lodash/prefer-lodash-method */
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const REGISTRY = 'figma/registry.json';
const COMPONENTS = 'src/components';
const USAGE = 'Usage: figma-registry.js status [--check] [--changed <file>...] | stamp <Name>...';

const readJson = (root, file) => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));

const folders = root => fs.readdirSync(path.join(root, COMPONENTS), { withFileTypes: true })
  .filter(entry => entry.isDirectory())
  .map(entry => entry.name);

// A component's own files: everything in its folder but the Code Connect file, or the files its
// entry lists under `source` when it has no folder (a story of a theme variant).
const ownFiles = (root, name, entry) => {
  const folder = `${COMPONENTS}/${name}`;
  const listed = entry.source || (fs.existsSync(path.join(root, folder))
    ? fs.readdirSync(path.join(root, folder))
      .filter(file => !file.endsWith('.figma.js'))
      .map(file => `${folder}/${file}`)
    : []);
  return listed.filter(file => fs.existsSync(path.join(root, file)));
};

// SHA-256 over the component's own files and the theme variant files its entry lists. Token files
// are left out: their values reach Figma as variables, which tokens-to-figma.js --verify checks.
const hashOf = (root, files) => {
  const hash = crypto.createHash('sha256');
  [...files].sort().forEach(file => {
    const full = path.join(root, file);
    hash.update(`${file}\n`);
    hash.update(fs.existsSync(full) ? fs.readFileSync(full) : 'missing');
  });
  return hash.digest('hex');
};

const stateOf = (root, name, entry) => {
  if (entry.excluded) return 'excluded';
  const own = ownFiles(root, name, entry);
  if (!own.length) return 'removed in code';
  if (!entry.figma) return 'not in Figma';
  return entry.hash === hashOf(root, [...own, ...(entry.themeFiles || [])]) ? 'current' : 'stale';
};

// Whether a change to `file` can make the component stale. A deleted file still counts, so a
// folder is matched by path and not by what it holds now.
const tracks = (name, entry, file) => (entry.source
  ? entry.source.includes(file)
  : file.startsWith(`${COMPONENTS}/${name}/`) && !file.endsWith('.figma.js'))
  || (entry.themeFiles || []).includes(file);

// Every component's state, or only the components that `changed` files belong to.
const status = (root, changed) => {
  const { components } = readJson(root, REGISTRY);
  const names = [...new Set([...folders(root), ...Object.keys(components)])].sort();
  return names
    .map(name => ({ name, entry: components[name] || {} }))
    .filter(({ name, entry }) => !changed
      || (!entry.excluded && changed.some(file => tracks(name, entry, file))))
    .map(({ name, entry }) => ({ name, state: stateOf(root, name, entry) }));
};

const isCurrent = rows => rows.every(({ state }) => state === 'current' || state === 'excluded');

const stamp = (root, names, date = new Date()) => {
  const registry = readJson(root, REGISTRY);
  const { version } = readJson(root, 'package.json');
  names.forEach(name => {
    const entry = registry.components[name];
    if (!entry || !entry.figma) throw new Error(`${name} has no Figma set in ${REGISTRY}`);
    const own = ownFiles(root, name, entry);
    if (!own.length) throw new Error(`${name} has no source files`);
    Object.assign(entry, {
      hash: hashOf(root, [...own, ...(entry.themeFiles || [])]),
      version,
      date: date.toISOString().slice(0, 10),
    });
  });
  fs.writeFileSync(path.join(root, REGISTRY), `${JSON.stringify(registry, null, 2)}\n`);
};

const main = (argv, root, write) => {
  const [command, ...rest] = argv;
  if (command === 'stamp' && rest.length) {
    stamp(root, rest);
    write(`${rest.map(name => `${name}: stamped`).join('\n')}\n`);
    return 0;
  }
  if (command !== 'status') {
    write(`${USAGE}\n`);
    return 1;
  }
  const at = rest.indexOf('--changed');
  const rows = status(root, at < 0 ? undefined : rest.slice(at + 1));
  write(rows.map(({ name, state }) => `${name}: ${state}\n`).join(''));
  return rest.includes('--check') && !isCurrent(rows) ? 1 : 0;
};

if (require.main === module) {
  process.exitCode = main(
    process.argv.slice(2),
    path.join(__dirname, '..'),
    text => process.stdout.write(text)
  );
}

module.exports = { status, stamp, main };
