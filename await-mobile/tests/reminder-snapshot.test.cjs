const test = require('node:test');
const assert = require('node:assert/strict');
const { countItemReminders } = require('../src/lib/reminder-snapshot');

test('counts only the selected follow-up in the device queue', () => {
  const queue = [
    { content: { data: { itemId: 'one' } } },
    { content: { data: { itemId: 'two' } } },
    { content: { data: { itemId: 'one' } } },
    {},
  ];
  assert.equal(countItemReminders(queue, 'one'), 2);
  assert.equal(countItemReminders(queue, 'two'), 1);
  assert.equal(countItemReminders(queue, 'missing'), 0);
  assert.equal(countItemReminders(queue, undefined), 0);
});
