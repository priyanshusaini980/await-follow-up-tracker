// Exercise the installed web shell with an isolated browser and no server.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const os = require('node:os');
const { chromium } = require('playwright-core');

const root = path.resolve(__dirname, '../dist');
const base = '/await-follow-up-tracker/';
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.ttf': 'font/ttf', '.ico': 'image/x-icon' };
const server = http.createServer((req, res) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
  catch { res.writeHead(400).end(); return; }
  if (!pathname.startsWith(base)) { res.writeHead(404).end(); return; }
  const file = path.resolve(root, pathname.slice(base.length) || 'index.html');
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    res.writeHead(404).end(); return;
  }
  res.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream');
  fs.createReadStream(file).pipe(res);
});

async function main() {
  if (!fs.existsSync(path.join(root, 'sw.js'))) throw new Error('Run npm run release:web first.');
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  let context;
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'await-offline-'));
  try {
    const executablePath = process.env.CHROME_PATH || (process.platform === 'darwin'
      ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : '/usr/bin/google-chrome');
    const launch = () => chromium.launchPersistentContext(profile, { executablePath, headless: true, serviceWorkers: 'allow' });
    context = await launch();
    // Seed an earlier release's localStorage data before the app starts.
    await context.addInitScript(() => {
      if (location.hostname !== '127.0.0.1' || localStorage.getItem('await.test.seeded')) return;
      localStorage.setItem('await.categories.v1', JSON.stringify(['Legacy category', 'Other']));
      localStorage.setItem('await.test.seeded', 'true');
    });
    const page = await context.newPage();
    const url = 'http://127.0.0.1:' + server.address().port + base;
    await page.goto(url);
    const open = page.getByRole('button', { name: 'Open Await' });
    await open.or(page.getByRole('button', { name: 'Create account' })).first().waitFor();
    if (await open.isVisible()) await open.click();
    // Existing data must migrate without being discarded.
    await page.waitForFunction(async () => {
      const db = await new Promise((resolve, reject) => {
        const request = indexedDB.open('await-workspace', 1);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
      const value = await new Promise((resolve, reject) => {
        const request = db.transaction('items').objectStore('items').get('await.categories.v1');
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
      db.close();
      return value && JSON.parse(value)[0] === 'Legacy category' && localStorage.getItem('await.categories.v1') === null;
    });
    await page.getByRole('button', { name: 'Create account' }).click();
    await page.getByLabel('Name', { exact: true }).fill('Test Person');
    await page.getByLabel('Phone number').fill('2025550100');
    await page.getByLabel('Email address').fill('test@example.invalid');
    await page.getByLabel('Create a username').fill('offlineaudit');
    await page.getByLabel('Date of birth').fill('05222003');
    await page.getByLabel('Set a password').fill(crypto.randomBytes(24).toString('hex'));
    await page.getByRole('dialog').getByRole('button', { name: 'Create account' }).click();
    await page.getByRole('button', { name: 'Add your first follow-up' }).click();
    await page.getByLabel('What are you waiting on?').fill('Fictional offline check');
    await page.getByRole('button', { name: 'Save follow-up' }).click();
    await page.getByRole('button', { name: 'Trackers tab' }).click();
    await page.getByText('Fictional offline check', { exact: true }).first().waitFor();
    await page.waitForFunction(async () => {
      const db = await new Promise(resolve => {
        const request = indexedDB.open('await-workspace', 1);
        request.onsuccess = () => resolve(request.result);
      });
      const value = await new Promise(resolve => {
        const request = db.transaction('items').objectStore('items').get('await.records.v1');
        request.onsuccess = () => resolve(request.result);
      });
      db.close();
      return value && value.includes('Fictional offline check') && localStorage.getItem('await.records.v1') === null;
    });
    await page.evaluate(async () => {
      await navigator.serviceWorker.ready;
      if (!navigator.serviceWorker.controller) {
        await new Promise(resolve => navigator.serviceWorker.addEventListener('controllerchange', resolve, { once: true }));
      }
    });
    const cacheEntries = await page.evaluate(async () => {
      const keys = await caches.keys();
      return Promise.all(keys.map(async key => (await (await caches.open(key)).keys()).length));
    });
    await new Promise(resolve => { server.close(resolve); server.closeAllConnections(); });
    await context.close();
    context = await launch();
    await context.setOffline(true);
    const reopened = await context.newPage();
    await reopened.goto(url, { waitUntil: 'domcontentloaded' });
    const reopen = reopened.getByRole('button', { name: 'Open Await' });
    await reopen.or(reopened.getByRole('button', { name: 'Trackers tab' })).first().waitFor();
    if (await reopen.isVisible()) await reopen.click();
    await reopened.getByRole('button', { name: 'Trackers tab' }).click({ timeout: 30000 });
    await reopened.getByText('Fictional offline check', { exact: true }).first().waitFor({ timeout: 30000 });
    await reopened.getByRole('button', { name: /Fictional offline check/ }).click();
    await reopened.getByText('Fictional offline check', { exact: true }).first().waitFor();
    await reopened.getByRole('button', { name: 'Edit', exact: true }).click();
    await reopened.getByLabel('What are you waiting on?').fill('Edited while offline');
    await reopened.getByRole('button', { name: 'Save changes' }).click();
    await reopened.getByText('Edited while offline', { exact: true }).first().waitFor();
    await reopened.waitForFunction(async () => {
      const db = await new Promise(resolve => {
        const request = indexedDB.open('await-workspace', 1);
        request.onsuccess = () => resolve(request.result);
      });
      const value = await new Promise(resolve => {
        const request = db.transaction('items').objectStore('items').get('await.records.v1');
        request.onsuccess = () => resolve(request.result);
      });
      db.close();
      return value && value.includes('Edited while offline');
    });
    await reopened.reload({ waitUntil: 'domcontentloaded' });
    const afterReload = reopened.getByRole('button', { name: 'Open Await' });
    await afterReload.or(reopened.getByRole('button', { name: 'Trackers tab' })).first().waitFor();
    if (await afterReload.isVisible()) await afterReload.click();
    await reopened.getByRole('button', { name: 'Trackers tab' }).click();
    await reopened.getByText('Edited while offline', { exact: true }).first().waitFor();
    console.log(JSON.stringify({ result: 'pass', cacheEntries, legacyMigrated: true, indexedDB: true, serverStopped: true, browserRestarted: true, browserOffline: true, offlineEditRetained: true }));
  } finally {
    if (context) await context.close().catch(() => {});
    if (server.listening) server.close();
    fs.rmSync(profile, { recursive: true, force: true });
  }
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });
