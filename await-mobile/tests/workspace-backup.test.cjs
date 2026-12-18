const test = require('node:test');
const assert = require('node:assert/strict');
const { createBackup, parseBackup, mergeBackup, MAX_BACKUP_BYTES } = require('../src/lib/workspace-backup');

const record = {
  id: 'r1', title: 'Refund', category: 'Refund', status: 'waiting', dueDate: '2026-12-31',
  lastContact: '2026-12-12', contact: 'Support', notes: 'Waiting for update',
  createdAt: 123, events: [{ id: 'e1', label: 'Contact logged', note: 'Friday', at: 124 }],
  attachments: [{ name: 'receipt.png', kind: 'image', dataUrl: 'data:image/png;base64,YQ==' }],
};

test('JSON round-trip preserves records, history, attachments and categories', () => {
  const backup = createBackup([record], ['Refund', 'Custom'], new Date('2026-12-18T00:00:00Z'));
  assert.deepEqual(parseBackup(JSON.stringify(backup)), backup);
  assert.equal(backup.exportedAt, '2026-12-18T00:00:00.000Z');
});

test('restore merges without overwriting edits and repeated restore is idempotent', () => {
  const existing = { ...record, notes: 'Edited locally' };
  const backup = createBackup([record], ['refund', 'Custom']);
  const result = mergeBackup([existing], ['Refund'], backup, () => 'r2');
  assert.deepEqual(result.records[0], existing);
  assert.equal(result.records[1].id, 'r2');
  assert.equal(result.conflicts, 1);
  assert.deepEqual(result.categories, ['Refund', 'Custom']);
  const again = mergeBackup(result.records, result.categories, backup, () => 'r3');
  assert.equal(again.added, 0);
  assert.equal(again.skipped, 1);
});

test('rejects malformed, unsafe, duplicate and non-portable data before merging', () => {
  const backup = createBackup([record], ['Refund']);
  assert.throws(() => parseBackup('{'));
  assert.throws(() => parseBackup(' '.repeat(MAX_BACKUP_BYTES + 1)));
  assert.throws(() => parseBackup('{"format":"await-workspace","version":1,"records":[],"categories":[],"__proto__":{}}'));
  assert.throws(() => parseBackup(JSON.stringify({ ...backup, version: 2 })));
  assert.throws(() => createBackup([record, record], []));
  assert.throws(() => createBackup([{ ...record, dueDate: '2026-02-30' }], []));
  assert.throws(() => createBackup([{ ...record, attachments: [{ name: 'x', kind: 'image', uri: 'file:///x' }] }], []));
  assert.throws(() => mergeBackup([record], [], createBackup([{ ...record, notes: 'changed' }], []), () => 'r1'));
});

test('legacy free-text contact dates survive export and restore', () => {
  const legacy = { ...record, lastContact: 'Last Friday' };
  const restored = parseBackup(JSON.stringify(createBackup([legacy], [])));
  assert.equal(restored.records[0].lastContact, 'Last Friday');
  assert.equal(mergeBackup([], [], restored, () => 'unused').added, 1);
});
