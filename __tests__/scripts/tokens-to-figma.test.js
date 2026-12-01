import { definitions, verify } from '../../scripts/tokens-to-figma';

const files = {
  Primitives: {
    system: {
      $type: 'color',
      indigo30: { $value: '#627CFF' },
      white: { $value: '#FFFFFF' },
    },
    space: { $type: 'dimension', 3: { $value: '16px' } },
    radii: { $type: 'dimension', default: { $value: '4px' } },
    fonts: { $type: 'fontFamily', default: { $value: 'Basis, sans-serif' } },
  },
  Semantic: {
    text: { $type: 'color', link: { $value: '{system.indigo30}' } },
    banner: { $type: 'color', info: { bg: { $value: '#2A1948' } } },
  },
};

const variable = (defs, name) => defs.variables.find(v => v.name === name);

describe('tokens-to-figma', () => {
  describe('definitions', () => {
    it('gives each token the Figma variable type for its $type', () => {
      const defs = definitions(files);

      expect(variable(defs, 'system/indigo30')).toMatchObject({ type: 'COLOR', value: '#627CFF' });
      expect(variable(defs, 'space/3')).toMatchObject({ type: 'FLOAT', value: 16 });
      expect(variable(defs, 'fonts/default')).toMatchObject({ type: 'STRING', value: 'Basis, sans-serif' });
    });

    it('makes an alias token a variable alias to its target, not a copy of its value', () => {
      expect(variable(definitions(files), 'text/link')).toMatchObject({
        collection: 'Semantic',
        value: { alias: 'system/indigo30' },
      });
    });

    it('sets scopes by token type and never all-scopes', () => {
      const defs = definitions(files);

      expect(variable(defs, 'system/indigo30').scopes).toEqual(['ALL_FILLS', 'STROKE_COLOR']);
      expect(variable(defs, 'space/3').scopes).toEqual(['GAP']);
      expect(variable(defs, 'radii/default').scopes).toEqual(['CORNER_RADIUS']);
      expect(variable(defs, 'fonts/default').scopes).toEqual(['FONT_FAMILY']);
      defs.variables.forEach(v => {
        expect(v.scopes.length).toBeGreaterThan(0);
        expect(v.scopes).not.toContain('ALL_SCOPES');
      });
    });

    it('names each variable by its token path with a slash for each dot', () => {
      expect(variable(definitions(files), 'banner/info/bg')).toMatchObject({ value: '#2A1948' });
    });

    it('rejects a token whose key would put a dot in the Figma name', () => {
      expect(() => definitions({
        Primitives: { lineHeights: { $type: 'number', 1.5: { $value: 1.5 } } },
      })).toThrow('Figma name lineHeights/1.5 has a dot');
    });

    it('orders its output the same whatever the key order of the input', () => {
      const reversed = {
        Semantic: { banner: files.Semantic.banner, text: files.Semantic.text },
        Primitives: {
          fonts: files.Primitives.fonts,
          radii: files.Primitives.radii,
          space: files.Primitives.space,
          system: { white: files.Primitives.system.white, ...files.Primitives.system },
        },
      };

      expect(JSON.stringify(definitions(reversed))).toBe(JSON.stringify(definitions(files)));
    });

    it('throws naming the token when its $type has no Figma mapping', () => {
      expect(() => definitions({
        Primitives: { durations: { $type: 'duration', quick: { $value: '200ms' } } },
      })).toThrow('Token durations.quick has $type duration');
    });
  });

  describe('verify', () => {
    it('reports added, changed and missing variables and fails', () => {
      const defs = definitions(files);
      // A dump as Figma gives it back: colours as 0-1 floats, so only real changes are reported.
      const dump = {
        ...defs,
        variables: [
          ...defs.variables
            .filter(v => v.name !== 'radii/default')
            .map(v => {
              if (v.name === 'system/white') return { ...v, value: { r: 1, g: 1, b: 1, a: 1 } };
              if (v.name === 'system/indigo30') return { ...v, value: { r: 0.4, g: 0.49, b: 1, a: 1 } };
              return v;
            }),
          { collection: 'Primitives', name: 'space/99', type: 'FLOAT', scopes: ['GAP'], value: 99 },
        ],
      };

      const { status, report } = verify(defs, dump);

      expect(status).toBe(1);
      expect(report).toEqual([
        'missing variable Primitives radii/default',
        expect.stringMatching(/^changed variable Primitives system\/indigo30: /),
        'added variable Primitives space/99',
      ]);
    });

    it('matches a shadow colour Figma gives back as floats', () => {
      const defs = definitions({
        Primitives: {
          shadows: {
            $type: 'shadow',
            small: {
              $value: {
                color: 'rgba(67, 90, 111, 0.47)', offsetX: '0px', offsetY: '0px', blur: '1px', spread: '0px',
              },
            },
          },
        },
      });
      const [effect] = defs.effectStyles[0].effects;
      const figmaColor = {
        r: 0.26274511218070984,
        g: 0.3529411852359772,
        b: 0.43529412150382996,
        a: 0.4699999988079071,
      };
      const dump = {
        ...defs,
        effectStyles: [{ ...defs.effectStyles[0], effects: [{ ...effect, color: figmaColor }] }],
      };

      expect(verify(defs, dump)).toEqual({ status: 0, report: [] });
    });
  });
});
