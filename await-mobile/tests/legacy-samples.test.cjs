const test = require('node:test');
const assert = require('node:assert/strict');
const { isLegacySampleId, isUntouchedSample, removeUntouchedSamples } = require('../src/lib/legacy-samples');

const createdAt = new Date(2026, 11, 15, 12).getTime();
const sample = {
  id: 's1', title: 'Refund for duplicate payment', category: 'Refund', contact: 'Northstar Mobile',
  dueDate: '2026-12-15', lastContact: '2026-12-11', notes: 'Support confirmed the duplicate charge is being reviewed.',
  status: 'waiting', progress: 35, createdAt, attachments: [], repeatDays: 0,
  events: [{ id: 'e1', label: 'Follow-up added', at: createdAt }],
};

test('removes the original untouched example', () => {
  assert.equal(isUntouchedSample(sample), true);
  assert.deepEqual(removeUntouchedSamples([sample]), []);
});
test('preserves edited examples and all user-created records', () => {
  const records = [
    { ...sample, dueDate: '2026-12-20' },
    { ...sample, notes: 'My own notes' },
    { ...sample, events: [...sample.events, { id: 'new', label: 'Details updated', at: createdAt }] },
    { ...sample, attachments: [{ name: 'file' }] },
    { ...sample, id: 'my-record' },
    { ...sample, id: 'constructor' },
  ];
  assert.deepEqual(removeUntouchedSamples([sample, ...records]), records);
});

test('retained legacy examples can be labelled without changing their contents', () => {
  assert.equal(isLegacySampleId('s1'), true);
  assert.equal(isLegacySampleId('my-record'), false);
  assert.equal(isLegacySampleId('constructor'), false);
});
