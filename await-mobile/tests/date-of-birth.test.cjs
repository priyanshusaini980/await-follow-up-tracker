const test = require('node:test');
const assert = require('node:assert/strict');
const { formatDateOfBirth, validDateOfBirth } = require('../src/lib/date-of-birth');

test('formats eight digits and preserves a four-digit birth year', () => {
  assert.equal(formatDateOfBirth('05222003'), '05/22/2003');
  assert.equal(formatDateOfBirth('05/22/2003'), '05/22/2003');
  assert.equal(formatDateOfBirth('05/22/20'), '05/22/20');
  assert.equal(formatDateOfBirth('05/22/2003x9'), '05/22/2003');
});

test('validates real dates with full years and rejects future dates', () => {
  const today = new Date(2026, 11, 15);
  for (const value of ['05/22/2003', '02/29/2000', '12/15/2026']) {
    assert.equal(validDateOfBirth(value, today), true, value);
  }
  for (const value of ['05/22/20', '02/29/2003', '13/01/2003', '04/31/2003', '12/16/2026', '01/01/2030']) {
    assert.equal(validDateOfBirth(value, today), false, value);
  }
});
