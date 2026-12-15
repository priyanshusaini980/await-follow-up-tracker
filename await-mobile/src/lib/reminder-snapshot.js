// Inspect only entries belonging to the selected follow-up.
function countItemReminders(scheduled, itemId) {
  if (!itemId || !Array.isArray(scheduled)) return 0;
  return scheduled.filter(entry => entry?.content?.data?.itemId === itemId).length;
}

module.exports = { countItemReminders };
