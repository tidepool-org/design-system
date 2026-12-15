import filter from 'lodash/filter';
import has from 'lodash/has';
import map from 'lodash/map';

import * as FontStyles from '../../src/components/FontStyles/FontStyles';
import { resolveTokens } from '../../src/theme/tokens';
import semantic from '../../tokens/semantic.tokens.json';

const palette = {
  palette: {
    $type: 'color',
    indigo30: { $value: '#627CFF' },
  },
};

describe('resolveTokens', () => {
  it('resolves an alias to its target value', () => {
    const tokens = resolveTokens(palette, {
      text: { $type: 'color', link: { $value: '{palette.indigo30}' } },
    });

    expect(tokens.text.link).toBe('#627CFF');
  });

  it('resolves an alias to an alias to the final value', () => {
    const tokens = resolveTokens(palette, {
      feedback: { $type: 'color', info: { $value: '{palette.indigo30}' } },
      banner: { $type: 'color', icon: { $value: '{feedback.info}' } },
    });

    expect(tokens.banner.icon).toBe('#627CFF');
  });

  it('throws naming the token and the missing target when an alias points nowhere', () => {
    expect(() => resolveTokens(palette, {
      text: { $type: 'color', link: { $value: '{palette.indigo31}' } },
    })).toThrow('Token text.link refers to palette.indigo31, which does not exist');
  });

  it('throws on a cycle of aliases', () => {
    expect(() => resolveTokens({
      loop: {
        $type: 'color',
        first: { $value: '{loop.second}' },
        second: { $value: '{loop.first}' },
      },
    })).toThrow('cycle of references');
  });

  it('gives a typography token back as the scale keys it refers to', () => {
    const tokens = resolveTokens({
      fonts: { $type: 'fontFamily', default: { $value: 'Basis, sans-serif' } },
      fontSizes: { $type: 'dimension', 0: { $value: '12px' }, 4: { $value: '24px' } },
      fontWeights: { $type: 'fontWeight', regular: { $value: 400 } },
      lineHeights: { $type: 'number', 2: { $value: 1.33 } },
    }, {
      typography: {
        $type: 'typography',
        headline: {
          $value: {
            fontFamily: '{fonts.default}',
            fontSize: '{fontSizes.4}',
            fontWeight: '{fontWeights.regular}',
            lineHeight: '{lineHeights.2}',
          },
        },
      },
    });

    expect(tokens.typography.headline).toEqual({
      fontFamily: 'default',
      fontSize: 4,
      fontWeight: 'regular',
      lineHeight: 2,
    });
  });
});

describe('typography tokens', () => {
  it('has a typography token for the text variant of every FontStyles component', () => {
    const variants = map(FontStyles, Component => Component({}).props.variant);

    expect(filter(variants, variant => !has(semantic.typography, variant))).toEqual([]);
  });
});
