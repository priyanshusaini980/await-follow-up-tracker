// Windows widget and Web Share Target support. All workspace reads stay local.
function openAwaitDb(name, storeName) {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(name, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(storeName);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
  });
}
async function putShare(token, draft) {
  const db = await openAwaitDb('await-pwa-inbox', 'shares');
  return new Promise((resolve, reject) => {
    const tx = db.transaction('shares', 'readwrite');
    const store = tx.objectStore('shares');
    const cursor = store.openCursor();
    cursor.onsuccess = () => {
      const current = cursor.result;
      if (!current) return;
      if (Date.now() - current.value.createdAt >= 86400000) current.delete();
      current.continue();
    };
    store.put({ ...draft, createdAt: Date.now() }, token);
    tx.oncomplete = () => { db.close(); resolve(); };
    tx.onerror = tx.onabort = () => { db.close(); reject(tx.error); };
  });
}
async function readShareBody(request) {
  const limit = 7 * 1024 * 1024;
  if (Number(request.headers.get('content-length') || 0) > limit || !request.body) throw new Error();
  const reader = request.body.getReader();
  const chunks = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) { await reader.cancel(); throw new Error(); }
    chunks.push(value);
  }
  return new Response(new Blob(chunks), { headers: { 'Content-Type': request.headers.get('content-type') } }).formData();
}
async function validateSharedFile(file) {
  if (!(file instanceof Blob) || file.size === 0 || file.size > 2 * 1024 * 1024) throw new Error();
  const bytes = new Uint8Array(await file.slice(0, 8).arrayBuffer());
  const starts = signature => signature.every((byte, i) => bytes[i] === byte);
  const valid = (file.type === 'image/png' && starts([137, 80, 78, 71, 13, 10, 26, 10])) ||
    (file.type === 'image/jpeg' && starts([255, 216, 255])) ||
    (file.type === 'application/pdf' && starts([37, 80, 68, 70, 45]));
  if (!valid) {
    if (file.type !== 'text/plain') throw new Error();
    const text = new TextDecoder('utf-8', { fatal: true }).decode(await file.arrayBuffer());
    if (text.includes('\0')) throw new Error();
  }
  const name = (file.name || 'Shared file').replace(/[\\/\x00-\x1f]/g, '_').slice(0, 100);
  return { file, name, kind: file.type.startsWith('image/') ? 'image' : 'document' };
}
async function receiveShare(request) {
  try {
    if (!request.headers.get('content-type')?.startsWith('multipart/form-data;')) throw new Error();
    const fields = await readShareBody(request);
    const title = String(fields.get('title') || '').trim();
    const text = String(fields.get('text') || '').trim();
    const link = String(fields.get('url') || '').trim();
    if (link) {
      const url = new URL(link);
      if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) throw new Error();
    }
    const combined = [...new Set([title, text, link].filter(Boolean))].join('\n');
    const incomingFiles = fields.getAll('files');
    if ((!combined && !incomingFiles.length) || combined.length > 350 || incomingFiles.length > 3) throw new Error();
    const files = await Promise.all(incomingFiles.map(validateSharedFile));
    const token = crypto.randomUUID();
    await putShare(token, { text: combined, files });
    return Response.redirect(new URL(ROOT + '?share=' + token, self.location.origin).href, 303);
  } catch {
    return new Response('Await could not import this share. Use text or an HTTP(S) link up to 350 characters, or up to three PNG, JPEG, PDF or UTF-8 text files of 2 MB each.', {
      status: 400, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }
}
function summarizeAwaitRecords(records, now) {
  const today = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');
  const end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 7);
  const through = [end.getFullYear(), String(end.getMonth() + 1).padStart(2, '0'), String(end.getDate()).padStart(2, '0')].join('-');
  const pending = Array.isArray(records) ? records.filter(r => r && !r.isSample && ['waiting', 'follow-up'].includes(r.status) && /^\d{4}-\d{2}-\d{2}$/.test(r.dueDate)) : [];
  return { pending: String(pending.length), overdue: String(pending.filter(r => r.dueDate < today).length),
    upcoming: String(pending.filter(r => r.dueDate >= today && r.dueDate <= through).length) };
}
async function widgetCounts() {
  const db = await openAwaitDb('await-workspace', 'items');
  return new Promise((resolve, reject) => {
    const tx = db.transaction('items', 'readonly');
    const request = tx.objectStore('items').get('await.records.v1');
    let records = [];
    request.onsuccess = () => {
      try { records = JSON.parse(request.result || '[]'); } catch { records = []; }
    };
    tx.oncomplete = () => {
      db.close();
      resolve(summarizeAwaitRecords(records, new Date()));
    };
    tx.onerror = tx.onabort = () => { db.close(); reject(tx.error); };
  });
}
async function updateAwaitWidget() {
  if (!self.widgets?.getByTag || !self.widgets?.updateByTag) return;
  const widget = await self.widgets.getByTag('await-summary');
  if (!widget) return;
  const cache = await caches.open(CACHE);
  const response = await cache.match(new URL(widget.definition.msAcTemplate, self.location.origin).href);
  if (!response) return;
  const template = await response.text();
  const counts = await widgetCounts();
  const data = JSON.stringify({ ...counts, updated: 'Updated ' + new Date().toLocaleString() });
  await self.widgets.updateByTag('await-summary', { template, data });
}
function refreshAwaitWidget(event) {
  event.waitUntil(updateAwaitWidget().catch(() => {}));
}
// Periodic sync is optional and scheduled by the browser. It may be unavailable
// or denied. Refresh on app changes and installation still works without it.
self.addEventListener('widgetinstall', event => {
  event.waitUntil((async () => {
    try {
      if (self.registration.periodicSync) await self.registration.periodicSync.register('await-summary', { minInterval: 86400000 });
    } catch { /* Browser permission or scheduling unavailable. */ }
    await updateAwaitWidget().catch(() => {});
  })());
});
self.addEventListener('widgetuninstall', event => {
  event.waitUntil((async () => {
    if (event.widget.instances.length === 1 && self.registration.periodicSync) {
      try { await self.registration.periodicSync.unregister('await-summary'); } catch { /* Already removed. */ }
    }
  })());
});
self.addEventListener('periodicsync', event => {
  if (event.tag === 'await-summary') refreshAwaitWidget(event);
});
self.addEventListener('activate', refreshAwaitWidget);
self.addEventListener('message', event => {
  if (event.data?.type === 'await-records-updated') refreshAwaitWidget(event);
});
