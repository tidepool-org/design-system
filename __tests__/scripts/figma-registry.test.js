import fs from 'fs';
import os from 'os';
import path from 'path';

import { status, stamp, main } from '../../scripts/figma-registry';

const figma = { name: 'button', key: 'abc', nodeId: '1:2' };

// A small package tree in a temp directory: two component folders, a theme-only story, a theme
// variant file and a token file.
const files = {
  'package.json': JSON.stringify({ version: '1.2.3' }),
  'src/components/Button/Button.js': 'button',
  'src/components/Button/Button.stories.js': 'button stories',
  'src/components/Card/Card.js': 'card',
  'src/components/Card/Card.stories.js': 'card stories',
  'src/theme/base/buttons.js': 'button variants',
  'src/theme/base/links.js': 'link variants',
  'src/theme/TextLink.stories.js': 'link stories',
  'tokens/primitives.tokens.json': '{}',
};

const registry = {
  components: {
    Button: { figma, themeFiles: ['src/theme/base/buttons.js'] },
    Card: { figma },
    TextLink: { figma, source: ['src/theme/TextLink.stories.js'], themeFiles: ['src/theme/base/links.js'] },
  },
};

let root;

const write = (file, content) => {
  fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
  fs.writeFileSync(path.join(root, file), content);
};

const writeRegistry = value => write('figma/registry.json', JSON.stringify(value));
const readRegistry = () => JSON.parse(fs.readFileSync(path.join(root, 'figma/registry.json'), 'utf8'));
const stateOf = name => status(root).find(row => row.name === name).state;

describe('figma-registry', () => {
  beforeEach(() => {
    root = fs.mkdtempSync(path.join(os.tmpdir(), 'figma-registry-'));
    Object.entries(files).forEach(([file, content]) => write(file, content));
    writeRegistry(registry);
    stamp(root, ['Button', 'Card', 'TextLink']);
  });

  afterEach(() => {
    fs.rmSync(root, { recursive: true, force: true });
  });

  describe('status', () => {
    it.each([
      ['its component file', 'src/components/Button/Button.js'],
      ['its story file', 'src/components/Button/Button.stories.js'],
      ['a theme variant file it lists', 'src/theme/base/buttons.js'],
    ])('reports a component as stale when %s changes', (label, file) => {
      expect(stateOf('Button')).toBe('current');

      write(file, 'changed');

      expect(stateOf('Button')).toBe('stale');
    });

    it.each([
      ["another component's file", 'src/components/Card/Card.js'],
      ['a token file', 'tokens/primitives.tokens.json'],
      ['its Code Connect file', 'src/components/Button/Button.figma.js'],
    ])('keeps a component current when %s changes', (label, file) => {
      write(file, 'changed');

      expect(stateOf('Button')).toBe('current');
    });

    it('tracks an entry with no folder by the source files it lists', () => {
      expect(stateOf('TextLink')).toBe('current');

      write('src/theme/TextLink.stories.js', 'changed');

      expect(stateOf('TextLink')).toBe('stale');
    });

    it('reports a component folder with no registry entry as not in Figma', () => {
      write('src/components/Table/Table.js', 'table');

      expect(stateOf('Table')).toBe('not in Figma');
    });

    it('reports a registry entry with no component folder as removed in code', () => {
      fs.rmSync(path.join(root, 'src/components/Button'), { recursive: true });

      expect(stateOf('Button')).toBe('removed in code');
    });

    it('reports an entry marked excluded as excluded', () => {
      write('src/components/FontStyles/FontStyles.js', 'text');
      writeRegistry({ components: { ...readRegistry().components, FontStyles: { excluded: 'Text styles' } } });

      expect(stateOf('FontStyles')).toBe('excluded');
    });

    it('lists every component folder and registry entry by name', () => {
      expect(status(root).map(row => row.name)).toEqual(['Button', 'Card', 'TextLink']);
    });
  });

  describe('--check', () => {
    const run = (...argv) => {
      let output = '';
      const code = main(argv, root, text => { output += text; });
      return { code, output };
    };

    it('passes when every component is current or excluded', () => {
      write('src/components/FontStyles/FontStyles.js', 'text');
      writeRegistry({ components: { ...readRegistry().components, FontStyles: { excluded: 'Text styles' } } });

      expect(run('status', '--check').code).toBe(0);
    });

    it.each([
      ['stale', () => write('src/components/Card/Card.js', 'changed')],
      ['not in Figma', () => write('src/components/Table/Table.js', 'table')],
      ['removed in code', () => fs.rmSync(path.join(root, 'src/components/Card'), { recursive: true })],
    ])('fails when a component is %s', (state, change) => {
      change();

      const { code, output } = run('status', '--check');

      expect(code).toBe(1);
      expect(output).toContain(`: ${state}`);
    });

    it('prints the same states without failing when --check is not given', () => {
      write('src/components/Card/Card.js', 'changed');

      expect(run('status')).toEqual({ code: 0, output: 'Button: current\nCard: stale\nTextLink: current\n' });
    });
  });

  describe('--changed', () => {
    const run = (...changed) => {
      let output = '';
      main(['status', '--changed', ...changed], root, text => { output += text; });
      return output;
    };

    it.each([
      ["a component's story file", 'src/components/Button/Button.stories.js', 'Button: stale\n'],
      ['a theme variant file a component lists', 'src/theme/base/buttons.js', 'Button: stale\n'],
      ['a source file an entry lists', 'src/theme/TextLink.stories.js', 'TextLink: stale\n'],
      ['a token file', 'tokens/primitives.tokens.json', ''],
      ['a Code Connect file', 'src/components/Button/Button.figma.js', ''],
    ])('given %s, prints only the components it belongs to', (label, file, expected) => {
      write(file, 'changed');

      expect(run(file)).toBe(expected);
    });

    it('prints the component a deleted file belonged to', () => {
      fs.rmSync(path.join(root, 'src/components/Card/Card.stories.js'));

      expect(run('src/components/Card/Card.stories.js')).toBe('Card: stale\n');
    });

    it('prints nothing when no file is given', () => {
      expect(run()).toBe('');
    });
  });

  describe('stamp', () => {
    it('writes the current hash, the package version and an ISO date, and the component is then current', () => {
      write('src/components/Card/Card.js', 'changed');
      expect(stateOf('Card')).toBe('stale');
      const before = readRegistry().components.Card.hash;

      stamp(root, ['Card'], new Date('2026-12-04T10:00:00Z'));

      const entry = readRegistry().components.Card;
      expect(entry.hash).toMatch(/^[0-9a-f]{64}$/);
      expect(entry.hash).not.toBe(before);
      expect(entry).toMatchObject({ version: '1.2.3', date: '2026-12-04', figma });
      expect(stateOf('Card')).toBe('current');
    });

    it('refuses a component with no Figma set in the registry', () => {
      write('src/components/Table/Table.js', 'table');

      expect(() => stamp(root, ['Table'])).toThrow('Table has no Figma set');
    });
  });
});
