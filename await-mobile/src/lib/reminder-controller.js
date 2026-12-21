// Serialize operations for each item so rapid edits cannot leave duplicate alerts.
function createReminderController(adapter, clock = () => new Date()) {
  const pending = new Map();
  function enqueue(id, operation) {
    const previous = pending.get(id) || Promise.resolve();
    const next = previous.catch(() => {}).then(operation);
    pending.set(id, next);
    const cleanup = () => { if (pending.get(id) === next) pending.delete(id); };
    next.then(cleanup, cleanup);
    return next;
  }
  async function cancelExisting(id) {
    const scheduled = await adapter.list();
    await Promise.all(scheduled.filter(n => n.content?.data?.itemId === id)
      .map(n => adapter.cancel(n.identifier)));
  }
  function reminderTime(item, enabled) {
    if (!enabled || item.isSample || item.status === 'done' || !/^\d{4}-\d{2}-\d{2}$/.test(item.dueDate)) return null;
    const when = new Date(`${item.dueDate}T09:00:00`);
    return Number.isFinite(when.getTime()) && when > clock() ? when : null;
  }
  return {
    waitForIdle: async id => {
      while (pending.has(id)) await pending.get(id);
    },
    cancel: id => enqueue(id, () => cancelExisting(id)),
    schedule: (item, enabled) => enqueue(item.id, async () => {
      await cancelExisting(item.id);
      const when = reminderTime(item, enabled);
      if (!when) return 'skipped';
      if (!(await adapter.permission())) return 'denied';
      await adapter.schedule(item, when);
      return 'scheduled';
    }),
    restore: (item, enabled, rearm = false) => enqueue(item.id, async () => {
      const when = reminderTime(item, enabled);
      if (!when) return 'skipped';
      if (!(await adapter.permission(false))) return 'denied';
      const scheduled = await adapter.list();
      const existing = scheduled.some(n => n.content?.data?.itemId === item.id);
      if (existing && !rearm) return 'existing';
      // Android can remove the alarm on force stop while Expo retains its record.
      if (existing) await cancelExisting(item.id);
      await adapter.schedule(item, when);
      return 'scheduled';
    }),
  };
}

module.exports = { createReminderController };
