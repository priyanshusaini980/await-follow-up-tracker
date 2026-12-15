const test = require('node:test');
const assert = require('node:assert/strict');
const { loadSnapshot } = require('../src/lib/startup-storage');
const keys = ['records', 'categories', 'preferences', 'entered'];
const defaults = { records: [{ id: 'demo' }], categories: ['Refund'] };
const storage = values => ({ getItem: async key => values[key] ?? null });

test('loads saved records, preferences and onboarding without requiring a network', async () => {
  const saved = { records: '[{"id":"saved"}]', categories: '[]', preferences: '{"dark":true}', entered: 'true' };
  assert.deepEqual(await loadSnapshot(storage(saved), keys, defaults), {
    records: [{ id: 'saved' }], categories: [], preferences: { dark: true }, entered: true,
  });
});
test('uses demo defaults only for absent records', async () => {
  assert.deepEqual((await loadSnapshot(storage({}), keys, defaults)).records, defaults.records);
  assert.deepEqual((await loadSnapshot(storage({ records: '[]' }), keys, defaults)).records, []);
});
test('read errors and malformed data reject instead of replacing saved records', async () => {
  await assert.rejects(loadSnapshot({ getItem: async () => { throw Error('storage unavailable'); } }, keys, defaults));
  await assert.rejects(loadSnapshot(storage({ records: '{broken' }), keys, defaults));
  await assert.rejects(loadSnapshot(storage({ records: '{}' }), keys, defaults));
});
