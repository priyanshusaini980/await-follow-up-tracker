// Prepare the static Expo export for installation and offline use on GitHub Pages.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');
const config = require('../app.json').expo;
const scope = `/${(config.experiments?.baseUrl || '').split('/').filter(Boolean).join('/')}/`.replace(/^\/\/$/, '/');
const url = name => `${scope}${name}`;
if (!fs.existsSync(path.join(dist, 'index.html'))) throw new Error('Export the Expo web app before preparing the release.');

for (const name of fs.readdirSync(path.join(root, 'pwa-icons'))) {
  fs.copyFileSync(path.join(root, 'pwa-icons', name), path.join(dist, name));
}
for (const name of fs.readdirSync(path.join(root, 'public-pages'))) {
  fs.copyFileSync(path.join(root, 'public-pages', name), path.join(dist, name));
}
fs.cpSync(path.join(root, 'pwa-assets'), path.join(dist, 'pwa-assets'), { recursive: true });
const screenshots = path.join(root, 'pwa-screenshots');
if (fs.existsSync(screenshots)) {
  fs.cpSync(screenshots, path.join(dist, 'screenshots'), { recursive: true });
}
const manifest = {
  id: scope, name: 'Await by Aevon Digital', short_name: 'Await',
  description: 'Track pending follow-ups, check-in dates and contact history on your device.',
  lang: 'en', dir: 'ltr', categories: ['productivity'], orientation: 'any',
  start_url: scope, scope, display: 'standalone', background_color: '#F3EDDF', theme_color: '#F3EDDF',
  display_override: ['standalone'], launch_handler: { client_mode: 'focus-existing' },
  prefer_related_applications: false,
  file_handlers: [{ action: scope, accept: { 'application/json': ['.json'] }, launch_type: 'single-client' }],
  protocol_handlers: [{ protocol: 'web+await', url: url('?protocol=%s') }],
  share_target: { action: url('share/'), method: 'POST', enctype: 'multipart/form-data',
    params: { title: 'title', text: 'text', url: 'url', files: [{
      name: 'files', accept: ['image/png', 'image/jpeg', 'application/pdf', 'text/plain'],
    }] } },
  note_taking: { new_note_url: url('?note=1') },
  widgets: [{
    name: 'Await follow-up summary', description: 'Local counts of pending, overdue and upcoming follow-ups.',
    tag: 'await-summary', template: 'await-summary-template',
    ms_ac_template: url('pwa-assets/widget-template.json'), data: url('pwa-assets/widget-data.json'),
    type: 'application/json', auth: false, multiple: false, update: 86400,
    screenshots: [{ src: url('pwa-assets/widget-preview.png'), sizes: '300x304', type: 'image/png', platform: 'windows', label: 'Await follow-up summary preview' }],
  }],
  icons: [192, 512].map(size => ({
    src: url(`icon-${size}.png`), sizes: `${size}x${size}`, type: 'image/png',
    purpose: size === 512 ? 'any maskable' : 'any',
  })),
  screenshots: [
    { src: url('screenshots/dashboard-wide.png'), sizes: '1440x900', type: 'image/png', form_factor: 'wide', label: 'Follow-up dashboard' },
    { src: url('screenshots/trackers-wide.png'), sizes: '1440x900', type: 'image/png', form_factor: 'wide', label: 'Search and filter follow-ups' },
    { src: url('screenshots/dashboard-narrow.png'), sizes: '390x844', type: 'image/png', form_factor: 'narrow', label: 'Dashboard on a phone-sized screen' },
  ],
  shortcuts: [
    { name: 'Trackers', description: 'Find and manage follow-ups', url: url('trackers/') },
    { name: 'Agenda', description: 'View upcoming check-ins', url: url('calendar/') },
    { name: 'Insights', description: 'Review follow-up insights', url: url('insights/') },
    { name: 'Quick note', description: 'Capture a note for a follow-up', url: url('?note=1') },
  ],
};
fs.writeFileSync(path.join(dist, 'manifest.webmanifest'), JSON.stringify(manifest));

function files(dir, prefix = '') {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const relative = prefix + entry.name;
    return entry.isDirectory() ? files(path.join(dir, entry.name), `${relative}/`) : [relative];
  });
}
const htmlFiles = files(dist).filter(name => name.endsWith('.html'));
const head = `<link rel="manifest" href="${url('manifest.webmanifest')}"><link rel="apple-touch-icon" href="${url('apple-touch-icon.png')}"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="theme-color" content="#F3EDDF">`;
const noticeScript = fs.readFileSync(path.join(__dirname, 'web-update-notice.js'), 'utf8')
  .replace('__AWAIT_WORKER_URL__', JSON.stringify(url('sw.js')))
  .replace('__AWAIT_SCOPE__', JSON.stringify(scope));
const register = `<script>${noticeScript}</script>`;
for (const name of htmlFiles) {
  const filename = path.join(dist, name);
  const html = fs.readFileSync(filename, 'utf8').replace('</head>', `${head}</head>`).replace('</body>', `${register}</body>`);
  fs.writeFileSync(filename, html);
}

// GitHub Pages serves directory indexes directly. Keep the same SPA shell for
// installed shortcuts and direct links, including when reopened offline.
for (const route of ['trackers', 'calendar', 'insights']) {
  const directory = path.join(dist, route);
  fs.mkdirSync(directory, { recursive: true });
  fs.copyFileSync(path.join(dist, 'index.html'), path.join(directory, 'index.html'));
}

// Cache only exported application files. User records remain in browser storage.
const assets = files(dist).filter(name => !['sw.js', '404.html', 'metadata.json'].includes(name)).sort();
const integrations = fs.readFileSync(path.join(__dirname, 'pwa-worker-integrations.js'), 'utf8');
const hash = crypto.createHash('sha256').update(fs.readFileSync(__filename)).update(integrations);
for (const name of assets) hash.update(name).update(fs.readFileSync(path.join(dist, name)));
const cachePrefix = `await-${crypto.createHash('sha256').update(scope).digest('hex').slice(0, 8)}-`;
const cacheName = `${cachePrefix}${hash.digest('hex').slice(0, 16)}`;
const urls = assets.map(name => url(name.split('/').map(encodeURIComponent).join('/')));
const worker = `const CACHE = ${JSON.stringify(cacheName)};
const PREFIX = ${JSON.stringify(cachePrefix)};
const ASSETS = ${JSON.stringify(urls)};
const ROOT = ${JSON.stringify(scope)};
self.addEventListener('install', event => {
  // Activate only after the complete release has been cached for offline use.
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  // Keep the previous release for already-open tabs that may still request its assets.
  event.waitUntil(caches.keys().then(keys => {
    const previous = keys.filter(key => key.startsWith(PREFIX) && key !== CACHE);
    return Promise.all(previous.slice(0, -1).map(key => caches.delete(key)));
  }).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  const target = new URL(request.url);
  if (target.origin !== self.location.origin || !target.pathname.startsWith(ROOT)) return;
  if (request.method === 'POST' && target.pathname === ROOT + 'share/' && !target.search) {
    event.respondWith(receiveShare(request));
    return;
  }
  if (request.method !== 'GET') return;
  if (request.mode === 'navigate') {
    // The installed app shell opens immediately, even when a network request hangs.
    // A new worker installs the next complete release in a separate cache.
    event.respondWith(caches.open(CACHE).then(async cache => {
      const page = await cache.match(target.pathname) ||
        (target.pathname.endsWith('/') && await cache.match(target.pathname + 'index.html')) ||
        await cache.match(ROOT + 'index.html');
      if (page) return page;
      try { return await fetch(request); }
      catch { return new Response('Await is offline. Reconnect and try again.', { status: 503 }); }
    }));
    return;
  }
  event.respondWith(caches.open(CACHE).then(async cache => {
    const current = await cache.match(request);
    if (current) return current;
    const previous = await caches.match(request);
    return previous || fetch(request);
  }));
});
`;
fs.writeFileSync(path.join(dist, 'sw.js'), worker + '\n' + integrations);
console.log(`Prepared installable Await release at ${scope} (${assets.length} static files).`);
