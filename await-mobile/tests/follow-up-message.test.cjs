const test = require('node:test');
const assert = require('node:assert/strict');
const { TONES, validDate, addCalendarDays, createMessage, sentEvent } = require('../src/lib/follow-up-message');

const item = {
  title: 'Repair update', contact: 'Repair team', createdAt: new Date(2026, 11, 1).getTime(),
  lastContact: '2026-12-12', events: [
    { id: 'old', label: 'Contact logged', note: 'An earlier update', at: 1 },
    { id: 'new', label: 'Contact logged', note: 'Promised a call Friday', at: 2 },
  ],
};

test('validates real calendar dates and crosses month, leap and year boundaries', () => {
  assert.equal(validDate('2028-02-29'), true);
  for (const value of ['2027-02-29', '2026-13-01', '12/31/2026', '', null]) assert.equal(validDate(value), false);
  assert.equal(addCalendarDays('2026-12-31', 1), '2027-01-01');
  assert.equal(addCalendarDays('2028-02-28', 2), '2028-03-01');
  assert.throws(() => addCalendarDays('2027-02-29', 1));
});

test('templates use recorded context and vary tone without inventing promises', () => {
  const polite = createMessage(item);
  assert.match(polite, /Repair team/);
  assert.match(polite, /Repair update/);
  assert.match(polite, /Dec 12, 2026/);
  assert.match(polite, /Promised a call Friday/);
  assert.doesNotMatch(polite, /An earlier update/);
  assert.match(createMessage(item, 'Firm'), /clear status update/);
  assert.match(createMessage(item, 'Final escalation'), /escalation contact/);
  assert.equal(TONES.length, 3);
  assert.throws(() => createMessage(item, 'Unknown'));
  assert.match(createMessage({ title: 'Refund' }), /^Hello,/);
});

test('logging requires a message and a later valid check-in', () => {
  const event = sentEvent('  Sent text  ', 'Firm', '2026-12-31', '2027-01-01', 'e1', 42);
  assert.equal(event.note, 'Sent text');
  assert.equal(event.nextDate, '2027-01-01');
  assert.equal(event.label, 'Follow-up message sent');
  assert.throws(() => sentEvent('', 'Firm', '2026-12-31', '2027-01-01', 'e1', 42));
  assert.throws(() => sentEvent('Text', 'Firm', '2026-12-31', '2026-12-31', 'e1', 42));
});
