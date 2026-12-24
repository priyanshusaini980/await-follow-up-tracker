// Validate the published manifest contract and exercise the desktop/offline shell.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const vm = require('node:vm');
const { chromium } = require('playwright-core');
const root = path.resolve(__dirname, '../dist');
const base = '/await-follow-up-tracker/';
const origin = 'http://127.0.0.1';
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.webmanifest'), 'utf8'));

function localFile(value) {
  const url = new URL(value, origin);
  assert.equal(url.origin, origin);
  assert.ok(url.pathname.startsWith(base), 'URL must stay in scope: ' + value);
  const file = path.resolve(root, decodeURIComponent(url.pathname.slice(base.length)) || 'index.html');
  assert.ok(file.startsWith(root + path.sep));
  return file;
}
function pngSize(file) {
  const bytes = fs.readFileSync(file);
  assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  return bytes.readUInt32BE(16) + 'x' + bytes.readUInt32BE(20);
}
function validateFiles() {
  assert.equal(manifest.id, base);
  assert.equal(manifest.scope, base);
  assert.equal(manifest.start_url, base);
  assert.equal(manifest.lang, 'en');
  assert.equal(manifest.dir, 'ltr');
  assert.equal(manifest.orientation, 'any');
  assert.equal(manifest.launch_handler.client_mode, 'focus-existing');
  assert.ok(manifest.display_override.includes('standalone'));
  for (const image of [...manifest.icons, ...manifest.screenshots]) {
    assert.equal(image.type, 'image/png');
    assert.equal(pngSize(localFile(image.src)), image.sizes);
  }
  for (const shortcut of manifest.shortcuts) {
    const file = localFile(shortcut.url);
    assert.ok(fs.existsSync(path.join(file, 'index.html')), 'Missing shortcut shell');
  }
  const worker = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
  new vm.Script(worker);
  const assets = JSON.parse(worker.match(/const ASSETS = (\[[^\n]+\]);/)[1]);
  for (const asset of assets) assert.ok(fs.existsSync(localFile(asset)), 'Uncached file: ' + asset);
  for (const image of manifest.screenshots) assert.ok(assets.includes(image.src));
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.ok(html.includes('rel="manifest"') && html.includes(base + 'sw.js'));
}
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.ttf': 'font/ttf', '.ico': 'image/x-icon' };
const server = http.createServer((req, res) => {
  try {
    let file = localFile(new URL(req.url, origin).pathname);
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    if (!fs.existsSync(file)) { res.writeHead(404).end(); return; }
    res.setHeader('Content-Type', mime[path.extname(file)] || 'application/octet-stream');
    fs.createReadStream(file).pipe(res);
  } catch { res.writeHead(404).end(); }
});

async function main() {
  validateFiles();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const url = 'http://127.0.0.1:' + server.address().port;
  const executablePath = process.env.CHROME_PATH || (process.platform === 'darwin'
    ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : '/usr/bin/google-chrome');
  let browser;
  try {
    browser = await chromium.launch({ executablePath, headless: true });
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    await context.addInitScript(() => {
      // Exercise the installed-app launch callback without an OS installation.
      Object.defineProperty(window, 'launchQueue', { configurable: true, value: {
        setConsumer: consumer => { window.__awaitTestLaunch = consumer; },
      } });
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(url + base);
    const open = page.getByRole('button', { name: 'Open Await' });
    await open.or(page.getByRole('button', { name: 'Open local workspace' })).first().waitFor();
    if (await open.isVisible()) await open.click();
    await page.getByRole('button', { name: 'Open local workspace' }).click();
    await page.getByRole('button', { name: 'Add your first follow-up' }).click();
    await page.getByLabel('What are you waiting on?').fill('Fictional desktop check');
    await page.getByRole('button', { name: 'Save follow-up' }).click();
    await page.getByText('Fictional desktop check', { exact: true }).first().waitFor();
    await page.waitForFunction(() => typeof window.__awaitTestLaunch === 'function');
    await page.getByRole('button', { name: 'New follow-up' }).click();
    await page.getByLabel('What are you waiting on?').fill('Unfinished draft');
    await page.evaluate(targetURL => window.__awaitTestLaunch({ targetURL }), url + base + 'trackers/');
    assert.equal(await page.getByLabel('What are you waiting on?').inputValue(), 'Unfinished draft');
    await page.getByRole('button', { name: 'Close dialog' }).click();
    await page.evaluate(targetURL => window.__awaitTestLaunch({ targetURL }), url + base + 'trackers/');
    await page.getByLabel('Search follow-ups').waitFor();
    await page.getByRole('button', { name: 'Dashboard tab' }).click();
    await page.evaluate(async () => {
      await navigator.serviceWorker.ready;
      if (!navigator.serviceWorker.controller) await new Promise(resolve =>
        navigator.serviceWorker.addEventListener('controllerchange', resolve, { once: true }));
    });
    for (const [width, height] of [[1024, 768], [1440, 900], [1920, 1080], [390, 844]]) {
      await page.setViewportSize({ width, height });
      await page.getByRole('button', { name: 'Dashboard tab' }).waitFor({ state: 'visible' });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), 'Horizontal overflow at ' + width);
    }
    await context.setOffline(true);
    for (const [route, label] of [['trackers/', 'Search follow-ups'], ['calendar/', 'Agenda tab'], ['insights/', 'Insights tab']]) {
      const shortcut = await context.newPage();
      await shortcut.goto(url + base + route, { waitUntil: 'domcontentloaded' });
      const gate = shortcut.getByRole('button', { name: 'Open Await' });
      await gate.or(shortcut.getByRole('button', { name: 'Dashboard tab' })).first().waitFor();
      if (await gate.isVisible()) await gate.click();
      await (label === 'Search follow-ups' ? shortcut.getByLabel(label) : shortcut.getByRole('button', { name: label })).waitFor();
      if (route === 'trackers/') await shortcut.getByText('Fictional desktop check', { exact: true }).first().waitFor();
      await shortcut.close();
    }
    assert.deepEqual(errors, []);
    console.log('PWA manifest, icons, screenshots, desktop widths and offline shortcuts passed.');
  } finally {
    if (browser) await browser.close();
    server.close();
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; server.close(); });
