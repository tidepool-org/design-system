import { execFileSync } from 'child_process';

import primitives from '../../src/theme/primitives';

// Jest cannot load viz's ESM-only d3 dependencies; plain Node can.
const vizColors = JSON.parse(execFileSync(
  process.execPath,
  ['-p', "JSON.stringify(require('@tidepool/viz').colors)"],
  { encoding: 'utf8' }
));

describe('primitives', () => {
  it('should equal the colours @tidepool/viz exports', () => {
    expect(primitives).toEqual(vizColors);
  });
});
