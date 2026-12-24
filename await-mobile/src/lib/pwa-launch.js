// Treat all OS launch inputs as untrusted. No launch can save or replace records.
const destinations = { trackers: 'Trackers', agenda: 'Calendar', insights: 'Insights', note: 'Note' };
function parseProtocol(value) {
  try {
    if (typeof value !== 'string' || value.length > 256) return null;
    const url = new URL(value);
    if (url.protocol !== 'web+await:' || url.username || url.password || url.port ||
        url.search || url.hash || (url.pathname && url.pathname !== '/')) return null;
    return Object.hasOwn(destinations, url.hostname) ? destinations[url.hostname] : null;
  } catch { return null; }
}
function parseLaunch(value, origin, scope) {
  try {
    const url = new URL(value, origin);
    if (url.origin !== origin || url.username || url.password) return null;
    const path = url.pathname.replace(/\/?$/, '/');
    const routes = { trackers: 'Trackers', calendar: 'Calendar', insights: 'Insights' };
    for (const [route, name] of Object.entries(routes)) {
      if (path === scope + route + '/' && !url.search && !url.hash) return { type: 'navigate', name };
    }
    if (path !== scope || url.hash) return null;
    const keys = [...url.searchParams.keys()];
    if (keys.length !== 1) return null;
    if (keys[0] === 'note' && url.searchParams.get('note') === '1') return { type: 'note' };
    if (keys[0] === 'protocol') {
      const name = parseProtocol(url.searchParams.get('protocol'));
      return name === 'Note' ? { type: 'note' } : name ? { type: 'navigate', name } : null;
    }
    if (keys[0] === 'share' && /^[a-f0-9-]{36}$/.test(url.searchParams.get('share'))) {
      return { type: 'share', token: url.searchParams.get('share') };
    }
    return null;
  } catch { return null; }
}
function openInbox() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('await-pwa-inbox', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('shares');
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
  });
}
async function takeShare(token) {
  const db = await openInbox();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('shares', 'readwrite');
    const store = tx.objectStore('shares');
    const request = store.get(token);
    let value = null;
    request.onsuccess = () => {
      const entry = request.result;
      if (entry && Date.now() - entry.createdAt < 86400000) value = { text: entry.text, files: entry.files || [] };
      store.delete(token);
    };
    tx.oncomplete = () => { db.close(); resolve(value); };
    tx.onerror = tx.onabort = () => { db.close(); reject(tx.error); };
  });
}
module.exports = { parseProtocol, parseLaunch, takeShare };
