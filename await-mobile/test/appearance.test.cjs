const test = require('node:test');
const assert = require('node:assert/strict');
const { THEME_VERSION, resolveDarkAppearance } = require('../src/lib/appearance');

test('existing installations adopt the new light workspace', () => {
  for (const preferences of [undefined, {}, { dark: true }, { themeVersion: 2, dark: true }, { themeVersion: 3, dark: true }]) {
    assert.equal(resolveDarkAppearance(preferences), false);
  }
});

test('appearance choices made after the update are retained', () => {
  assert.equal(resolveDarkAppearance({ themeVersion: THEME_VERSION, dark: true }), true);
  assert.equal(resolveDarkAppearance({ themeVersion: THEME_VERSION, dark: false }), false);
});
