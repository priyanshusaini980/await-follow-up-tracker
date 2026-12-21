const test = require('node:test');
const assert = require('node:assert/strict');
const { createReminderController } = require('../src/lib/reminder-controller');

function setup() {
  let queue = [{ identifier: 'other', content: { data: { itemId: 'other' } } }];
  let sequence = 0;
  let allowed = true;
  const adapter = {
    list: async () => [...queue],
    cancel: async id => { queue = queue.filter(n => n.identifier !== id); },
    permission: async () => allowed,
    schedule: async (item, when) => {
      queue.push({ identifier: String(++sequence), content: { data: { itemId: item.id } }, when });
    },
  };
  const controller = createReminderController(adapter, () => new Date(2026, 11, 15, 8));
  return { controller, adapter, queue: () => queue, deny: () => { allowed = false; } };
}

const item = { id: 'one', status: 'waiting', dueDate: '2026-12-16' };

test('queue inspection waits for an in-flight reschedule', async () => {
  const env = setup();
  let release;
  let started;
  const scheduling = new Promise(resolve => { started = resolve; });
  const originalSchedule = env.adapter.schedule;
  env.adapter.schedule = async (...args) => {
    started();
    await new Promise(resolve => { release = resolve; });
    await originalSchedule(...args);
  };
  const operation = env.controller.schedule(item, true);
  await scheduling;
  let idle = false;
  const inspection = env.controller.waitForIdle(item.id).then(() => { idle = true; });
  await Promise.resolve();
  assert.equal(idle, false);
  release();
  await Promise.all([operation, inspection]);
  assert.equal(env.queue().filter(n => n.content.data.itemId === item.id).length, 1);
});

test('rescheduling replaces only the matching reminder at local 9 AM', async () => {
  const env = setup();
  assert.equal(await env.controller.schedule(item, true), 'scheduled');
  assert.equal(await env.controller.schedule({ ...item, dueDate: '2026-12-17' }, true), 'scheduled');
  assert.equal(env.queue().length, 2);
  const scheduled = env.queue().find(n => n.content.data.itemId === 'one');
  assert.equal(scheduled.when.getDate(), 17);
  assert.equal(scheduled.when.getHours(), 9);
});

test('resolve, disable and delete cancel the matching reminder', async () => {
  const env = setup();
  await env.controller.schedule(item, true);
  assert.equal(await env.controller.schedule({ ...item, status: 'done' }, true), 'skipped');
  await env.controller.schedule(item, true);
  assert.equal(await env.controller.schedule(item, false), 'skipped');
  await env.controller.schedule(item, true);
  await env.controller.cancel(item.id);
  assert.deepEqual(env.queue().map(n => n.identifier), ['other']);
});

test('denied permission and past dates do not create alerts', async () => {
  const env = setup();
  env.deny();
  assert.equal(await env.controller.schedule(item, true), 'denied');
  assert.equal(await env.controller.schedule({ ...item, dueDate: '2026-12-14' }, true), 'skipped');
  assert.equal(env.queue().length, 1);
});

test('rapid edits and cancellation run in order', async () => {
  const env = setup();
  await Promise.all([
    env.controller.schedule(item, true),
    env.controller.schedule({ ...item, dueDate: '2026-12-17' }, true),
    env.controller.cancel(item.id),
  ]);
  assert.equal(env.queue().length, 1);
});

test('failed cancellation prevents a duplicate and later attempts can recover', async () => {
  const env = setup();
  await env.controller.schedule(item, true);
  const cancel = env.adapter.cancel;
  env.adapter.cancel = async () => { throw new Error('unavailable'); };
  await assert.rejects(env.controller.schedule(item, true), /unavailable/);
  assert.equal(env.queue().length, 2);
  env.adapter.cancel = cancel;
  assert.equal(await env.controller.schedule(item, true), 'scheduled');
  assert.equal(env.queue().length, 2);
});

test('startup restores missing reminders and rearms stale Android records', async () => {
  const env = setup();
  const permissionRequests = [];
  env.adapter.permission = async request => { permissionRequests.push(request); return true; };
  assert.equal(await env.controller.restore(item, true, true), 'scheduled');
  const first = env.queue().find(n => n.content.data.itemId === item.id).identifier;
  assert.equal(await env.controller.restore(item, true), 'existing');
  assert.equal(await env.controller.restore(item, true, true), 'scheduled');
  const matching = env.queue().filter(n => n.content.data.itemId === item.id);
  assert.equal(matching.length, 1);
  assert.notEqual(matching[0].identifier, first);
  assert.equal(matching[0].when.getHours(), 9);
  assert.deepEqual(permissionRequests, [false, false, false]);
  assert.equal(env.queue().filter(n => n.content.data.itemId === 'other').length, 1);
});

test('startup restoration skips disabled, sample, resolved and past items without prompting', async () => {
  const env = setup();
  let permissionCalls = 0;
  env.adapter.permission = async () => { permissionCalls++; return false; };
  for (const [record, enabled] of [
    [item, false], [{ ...item, isSample: true }, true],
    [{ ...item, status: 'done' }, true], [{ ...item, dueDate: '2026-12-14' }, true],
  ]) assert.equal(await env.controller.restore(record, enabled, true), 'skipped');
  assert.equal(permissionCalls, 0);
  assert.equal(await env.controller.restore(item, true, true), 'denied');
  assert.equal(permissionCalls, 1);
  assert.equal(env.queue().length, 1);
});

test('a cancellation after startup restoration wins', async () => {
  const env = setup();
  await Promise.all([env.controller.restore(item, true, true), env.controller.cancel(item.id)]);
  assert.equal(env.queue().length, 1);
});
