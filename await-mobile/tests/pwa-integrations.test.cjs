const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { webcrypto } = require('node:crypto');
const { parseProtocol, parseLaunch } = require('../src/lib/pwa-launch');
const origin = 'https://example.com';
const scope = '/await-follow-up-tracker/';
const root = origin + scope;
const workerSource = fs.readFileSync(path.join(__dirname, '../scripts/pwa-worker-integrations.js'), 'utf8');
function worker() {
  const context = vm.createContext({
    self: { location: { origin }, addEventListener() {} },
    ROOT: scope, URL, URLSearchParams, Response, Request, Blob, FormData, TextDecoder,
    Uint8Array, crypto: webcrypto, Date,
  });
  vm.runInContext(workerSource, context);
  return context;
}

test('protocol and shortcut launches allow only known same-scope destinations', () => {
  assert.equal(parseProtocol('web+await://trackers'), 'Trackers');
  assert.equal(parseProtocol('web+await://agenda'), 'Calendar');
  assert.equal(parseProtocol('web+await://note'), 'Note');
  for (const value of ['https://trackers', 'web+await://evil', 'web+await://trackers@evil',
    'web+await://trackers/path', 'web+await://trackers?x=1', 'web+await://trackers#x',
    'web+await://trackers:123', 'javascript:alert(1)']) assert.equal(parseProtocol(value), null);
  assert.deepEqual(parseLaunch(root + '?protocol=' + encodeURIComponent('web+await://insights'), origin, scope), { type: 'navigate', name: 'Insights' });
  assert.deepEqual(parseLaunch(root + '?note=1', origin, scope), { type: 'note' });
  assert.deepEqual(parseLaunch(root + 'calendar/', origin, scope), { type: 'navigate', name: 'Calendar' });
  for (const value of ['https://evil.test' + scope + '?note=1', root + '?note=1&note=1',
    root + '?protocol=javascript%3Aalert(1)', root + '../?note=1', root + '?share=bad']) {
    assert.equal(parseLaunch(value, origin, scope), null);
  }
});

test('widget counts exclude resolved and sample records and expose no private text', () => {
  const context = worker();
  const result = context.summarizeAwaitRecords([
    { title: 'private', status: 'waiting', dueDate: '2026-12-23' },
    { status: 'follow-up', dueDate: '2026-12-24' },
    { status: 'waiting', dueDate: '2026-12-31' },
    { status: 'waiting', dueDate: '2027-01-02' },
    { status: 'done', dueDate: '2026-12-24' },
    { status: 'waiting', dueDate: '2026-12-24', isSample: true },
  ], new Date(2026, 11, 24));
  assert.deepEqual(JSON.parse(JSON.stringify(result)), { pending: '4', overdue: '1', upcoming: '2' });
});

test('share target validates text, URLs and file signatures before local staging', async () => {
  const context = worker();
  let staged;
  context.putShare = async (token, draft) => { staged = { token, draft }; };
  const form = new FormData();
  form.set('text', 'Check refund');
  form.set('url', 'https://example.org/refund');
  form.append('files', new Blob(['%PDF-1.7 sample'], { type: 'application/pdf' }), 'receipt.pdf');
  const response = await context.receiveShare(new Request(root + 'share/', { method: 'POST', body: form }));
  assert.equal(response.status, 303);
  assert.match(response.headers.get('location'), /\?share=[a-f0-9-]{36}$/);
  assert.equal(staged.draft.text, 'Check refund\nhttps://example.org/refund');
  assert.equal(staged.draft.files[0].kind, 'document');
  for (const [url, file] of [['javascript:alert(1)', null], ['', new Blob(['not a pdf'], { type: 'application/pdf' })]]) {
    const invalid = new FormData();
    if (url) invalid.set('url', url);
    if (file) invalid.append('files', file, 'bad.pdf');
    assert.equal((await context.receiveShare(new Request(root + 'share/', { method: 'POST', body: invalid }))).status, 400);
  }
});
