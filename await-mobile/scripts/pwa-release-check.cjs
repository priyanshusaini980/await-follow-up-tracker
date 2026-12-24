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
  assert.equal(manifest.prefer_related_applications, false);
  assert.deepEqual(manifest.file_handlers[0].accept['application/json'], ['.json']);
  assert.equal(manifest.protocol_handlers[0].protocol, 'web+await');
  assert.equal(manifest.share_target.method, 'POST');
  assert.equal(manifest.share_target.enctype, 'multipart/form-data');
  assert.equal(manifest.note_taking.new_note_url, base + '?note=1');
  assert.equal(manifest.widgets[0].tag, 'await-summary');
  assert.equal(pngSize(localFile(manifest.widgets[0].screenshots[0].src)), '300x304');
  for (const asset of [manifest.widgets[0].ms_ac_template, manifest.widgets[0].data]) {
    JSON.parse(fs.readFileSync(localFile(asset), 'utf8'));
  }
  for (const image of [...manifest.icons, ...manifest.screenshots]) {
    assert.equal(image.type, 'image/png');
    assert.equal(pngSize(localFile(image.src)), image.sizes);
  }
  for (const shortcut of manifest.shortcuts) {
    const file = localFile(shortcut.url);
    assert.ok(fs.existsSync(fs.existsSync(file) && fs.statSync(file).isFile() ? file : path.join(file, 'index.html')), 'Missing shortcut shell');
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
    // Simulate File Handling API delivery without a Windows shell.
    await page.evaluate(() => window.__awaitTestLaunch({ files: [{ getFile: async () =>
      new File(['not json'], 'bad.json', { type: 'application/json' }) }] }));
    await page.getByText('This file is not valid JSON.').waitFor();
    const backup = { format: 'await-workspace', version: 1, categories: ['Other'], records: [
      { id: 'import-test', title: 'Fictional imported check', category: 'Other', dueDate: '2027-01-02', status: 'waiting' },
    ] };
    await page.evaluate(data => window.__awaitTestLaunch({ files: [{ getFile: async () =>
      new File([JSON.stringify(data)], 'await-backup.json', { type: 'application/json' }) }] }), backup);
    await page.getByText('Restore backup?').waitFor();
    await page.getByRole('button', { name: 'Merge and restore' }).click();
    await page.getByText('Fictional imported check', { exact: true }).first().waitFor();
    await page.evaluate(data => window.__awaitTestLaunch({ files: [{ getFile: async () =>
      new File([JSON.stringify(data)], 'await-backup.json', { type: 'application/json' }) }] }), backup);
    await page.getByText('Restore backup?').waitFor();
    await page.getByRole('button', { name: 'Merge and restore' }).click();
    await page.getByText('Restored 0 follow-ups · 1 already present').waitFor();
    await page.getByRole('button', { name: 'Quick note' }).click();
    await page.getByLabel('Quick note text').fill('Fictional note to follow up');
    await page.getByRole('button', { name: 'Create follow-up' }).click();
    assert.equal(await page.getByLabel('What are you waiting on?').inputValue(), 'Fictional note to follow up');
    await page.getByRole('dialog').filter({ has: page.getByLabel('What are you waiting on?') }).getByRole('button', { name: 'Close dialog' }).click();
    await page.evaluate(targetURL => window.__awaitTestLaunch({ targetURL }),
      url + base + '?protocol=' + encodeURIComponent('web+await://agenda'));
    await page.getByRole('button', { name: 'Agenda tab' }).waitFor();
    await page.getByRole('button', { name: 'Trackers tab' }).click();
    await page.getByRole('button', { name: 'Dashboard tab' }).click();
    await page.evaluate(async () => {
      await navigator.serviceWorker.ready;
      if (!navigator.serviceWorker.controller) await new Promise(resolve =>
        navigator.serviceWorker.addEventListener('controllerchange', resolve, { once: true }));
    });
    for (const [width, height] of [[1024, 768], [1440, 900], [1920, 1080], [768, 1024], [390, 844], [320, 700]]) {
      await page.setViewportSize({ width, height });
      await page.getByRole('button', { name: 'Dashboard tab' }).waitFor({ state: 'visible' });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), 'Horizontal overflow at ' + width);
    }
    await context.setOffline(true);
    // Submit the same multipart navigation used by an OS Share Target.
    await page.evaluate(base => {
      const form = document.createElement('form');
      form.method = 'POST'; form.enctype = 'multipart/form-data'; form.action = base + 'share/';
      for (const [name, value] of [['text', 'Fictional shared receipt'], ['url', 'https://example.org/receipt']]) {
        const input = document.createElement('input'); input.name = name; input.value = value; form.append(input);
      }
      const input = document.createElement('input'); input.type = 'file'; input.name = 'files';
      const transfer = new DataTransfer();
      transfer.items.add(new File(['%PDF-1.7 fictional'], 'receipt.pdf', { type: 'application/pdf' }));
      input.files = transfer.files; form.append(input); document.body.append(form); form.submit();
    }, base);
    const shareGate = page.getByRole('button', { name: 'Open Await' });
    await shareGate.or(page.getByLabel('What are you waiting on?')).first().waitFor();
    if (await shareGate.isVisible()) await shareGate.click();
    await page.getByLabel('What are you waiting on?').waitFor();
    assert.equal(await page.getByLabel('What are you waiting on?').inputValue(), 'Fictional shared receipt');
    await page.getByText('receipt.pdf', { exact: true }).waitFor();
    await page.getByRole('button', { name: 'Save follow-up' }).click();
    await page.getByText('Fictional shared receipt', { exact: true }).first().waitFor();
    const notePage = await context.newPage();
    await notePage.goto(url + base + '?note=1', { waitUntil: 'domcontentloaded' });
    const gate = notePage.getByRole('button', { name: 'Open Await' });
    await gate.or(notePage.getByLabel('Quick note text')).first().waitFor();
    if (await gate.isVisible()) await gate.click();
    await notePage.getByLabel('Quick note text').waitFor();
    await notePage.close();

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
    console.log('PWA manifest, Windows assets, launch inputs, backup merge, quick notes, responsive widths, offline share and shortcuts passed.');
  } finally {
    if (browser) await browser.close();
    server.close();
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; server.close(); });
