import * as baseTheme from '../../src/theme/baseTheme';
import fixture from './baseTheme.fixture.json';

describe('baseTheme', () => {
  it('should equal the theme captured from blip, export for export', () => {
    expect(JSON.parse(JSON.stringify(baseTheme))).toEqual(fixture);
  });
});
