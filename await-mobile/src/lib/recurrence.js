function nextRecurringDate(dueDate, repeatDays, today) {
  const baseDate = dueDate < today ? today : dueDate;
  const [year, month, day] = baseDate.split('-').map(Number);
  const interval = Math.max(1, Math.trunc(Number(repeatDays) || 0));
  const result = new Date(Date.UTC(year, month - 1, day + interval));
  return result.toISOString().slice(0, 10);
}

module.exports = { nextRecurringDate };
