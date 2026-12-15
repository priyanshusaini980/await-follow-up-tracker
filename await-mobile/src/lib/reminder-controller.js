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
  return {
    waitForIdle: async id => {
      while (pending.has(id)) await pending.get(id);
    },
    cancel: id => enqueue(id, () => cancelExisting(id)),
    schedule: (item, enabled) => enqueue(item.id, async () => {
      await cancelExisting(item.id);
      if (!enabled || item.status === 'done' || !/^\d{4}-\d{2}-\d{2}$/.test(item.dueDate)) return 'skipped';
      const when = new Date(`${item.dueDate}T09:00:00`);
      if (!Number.isFinite(when.getTime()) || when <= clock()) return 'skipped';
      if (!(await adapter.permission())) return 'denied';
      await adapter.schedule(item, when);
      return 'scheduled';
    }),
  };
}

module.exports = { createReminderController };
