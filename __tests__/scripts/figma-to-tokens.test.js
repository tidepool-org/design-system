import { figmaToTokens } from '../../scripts/figma-to-tokens';

const PRIMITIVES = `{
  "system": {
    "$type": "color",
    "indigo30": { "$value": "#627CFF" },
    "white": { "$value": "#FFFFFF" }
  },
  "space": {
    "$type": "dimension",
    "0": { "$value": "0px" },
    "1": { "$value": "4px" }
  }
}
`;

const SEMANTIC = `{
  "feedback": {
    "$type": "color",
    "info": { "$value": "{system.indigo30}" }
  },
  "banner": {
    "$type": "color",
    "icon": { "$value": "{feedback.info}" },
    "bg": { "$value": "#2A1948" }
  }
}
`;

const texts = { Primitives: PRIMITIVES, Semantic: SEMANTIC };

// The library's variables as the propose-tokens skill reads them: Figma's FLOAT is a number.
const exported = () => ({
  Primitives: {
    system: {
      indigo30: { $type: 'color', $value: '#627CFF' },
      white: { $type: 'color', $value: '#FFFFFF' },
    },
    space: {
      0: { $type: 'number', $value: 0 },
      1: { $type: 'number', $value: 4 },
    },
  },
  Semantic: {
    feedback: { info: { $type: 'color', $value: '{system.indigo30}' } },
    banner: {
      icon: { $type: 'color', $value: '{feedback.info}' },
      bg: { $type: 'color', $value: '#2A1948' },
    },
  },
});

describe('figma-to-tokens', () => {
  it('writes nothing and reports nothing for an unchanged export', () => {
    const { report, texts: updated } = figmaToTokens(texts, exported());

    expect(updated).toEqual(texts);
    expect(report).toEqual({ changed: [], added: [], missing: [], rejected: [] });
  });

  it("changes only the matching token's value when a variable's value changes", () => {
    const input = exported();
    input.Primitives.system.indigo30.$value = '#6A80FF';

    const { texts: updated } = figmaToTokens(texts, input);

    expect(updated.Primitives).toBe(PRIMITIVES.replace('"#627CFF"', '"#6A80FF"'));
    expect(updated.Semantic).toBe(SEMANTIC);
  });

  it('writes a variable alias as a token alias', () => {
    const input = exported();
    input.Semantic.banner.bg.$value = '{system.indigo30}';

    const { texts: updated } = figmaToTokens(texts, input);

    expect(updated.Semantic).toBe(SEMANTIC.replace('"#2A1948"', '"{system.indigo30}"'));
  });

  it("adds a new, well-named variable as a token in its collection's file", () => {
    const input = exported();
    input.Primitives.space[2] = { $type: 'number', $value: 8 };

    const { report, texts: updated } = figmaToTokens(texts, input);

    expect(updated.Primitives).toBe(PRIMITIVES.replace(
      '"1": { "$value": "4px" }\n',
      '"1": { "$value": "4px" },\n    "2": { "$value": "8px" }\n'
    ));
    expect(updated.Semantic).toBe(SEMANTIC);
    expect(report.added).toEqual([{
      token: 'space.2', variable: 'space/2', file: 'primitives.tokens.json', new: '8px', dependents: [],
    }]);
  });

  it.each([
    ['a dot', 'indigo.40'],
    ['a space', 'indigo 40'],
  ])('rejects a variable whose name has %s, naming it, and writes nothing', (_, key) => {
    const input = exported();
    input.Primitives.system[key] = { $type: 'color', $value: '#3D5AFE' };

    const { report, texts: updated } = figmaToTokens(texts, input);

    expect(report.rejected).toEqual([expect.objectContaining({ variable: `system/${key}` })]);
    expect(updated).toEqual(texts);
  });

  it("rejects a variable whose type differs from its token's", () => {
    const input = exported();
    input.Primitives.space[1] = { $type: 'color', $value: '#FFFFFF' };

    const { report, texts: updated } = figmaToTokens(texts, input);

    expect(report.rejected).toEqual([{
      variable: 'space/1',
      reason: 'space/1: its type changed from dimension to color',
    }]);
    expect(updated).toEqual(texts);
  });

  it('rejects an alias to a variable that does not exist', () => {
    const input = exported();
    input.Semantic.banner.bg.$value = '{system.indigo40}';

    const { report } = figmaToTokens(texts, input);

    expect(report.rejected).toEqual([{
      variable: 'banner/bg',
      reason: 'banner/bg: it refers to system/indigo40, which does not exist',
    }]);
  });

  it('reports the old and new value and every token that refers to the changed one', () => {
    const input = exported();
    input.Primitives.system.indigo30.$value = '#6A80FF';

    expect(figmaToTokens(texts, input).report.changed).toEqual([{
      token: 'system.indigo30',
      variable: 'system/indigo30',
      file: 'primitives.tokens.json',
      old: '#627CFF',
      new: '#6A80FF',
      dependents: ['banner.icon', 'feedback.info'],
    }]);
  });

  it('reports a token with no variable and keeps it', () => {
    const input = exported();
    delete input.Primitives.system.white;

    const { report, texts: updated } = figmaToTokens(texts, input);

    expect(report.missing).toEqual([
      { token: 'system.white', variable: 'system/white', file: 'primitives.tokens.json' },
    ]);
    expect(updated).toEqual(texts);
  });
});
