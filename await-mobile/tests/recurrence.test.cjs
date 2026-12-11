const test = require('node:test');
const assert = require('node:assert/strict');
const { nextRecurringDate } = require('../src/lib/recurrence');

test('keeps the cadence when the current check-in is in the future', () => {
  assert.equal(nextRecurringDate('2026-12-14', 7, '2026-12-11'), '2026-12-21');
});

test('starts a new interval today when the previous check-in is overdue', () => {
  assert.equal(nextRecurringDate('2026-12-01', 7, '2026-12-11'), '2026-12-18');
});

test('starts the next interval from today when due today', () => {
  assert.equal(nextRecurringDate('2026-12-11', 3, '2026-12-11'), '2026-12-14');
});

test('uses whole days and never creates a zero-day repeat', () => {
  assert.equal(nextRecurringDate('2026-12-11', 0.7, '2026-12-11'), '2026-12-12');
});
