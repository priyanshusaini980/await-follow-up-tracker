// Exercise the exported app in a disposable browser context.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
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
  if (!fs.existsSync(path.join(root, 'index.html'))) throw new Error('Run npm run release:web first.');
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const chrome = process.env.CHROME_PATH || (process.platform === 'darwin'
    ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : '/usr/bin/google-chrome');
  const browser = await chromium.launch({ executablePath: chrome, headless: true });
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, acceptDownloads: true, permissions: ['clipboard-read', 'clipboard-write'] });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  const capture = async name => {
    if (!process.env.CAPTURE_EVIDENCE) return;
    await page.waitForTimeout(600); // Let the actual screen and modal transition settle.
    const dir = path.resolve(__dirname, '../../docs/assets');
    await page.screenshot({ path: path.join(dir, 'await-' + name + '.png'), animations: 'disabled' });
  };
  try {
    await page.goto('http://127.0.0.1:' + server.address().port + base);
    const open = page.getByRole('button', { name: 'Open Await' });
    await open.or(page.getByRole('button', { name: 'Open local workspace' })).first().waitFor();
    if (await open.isVisible()) await open.click();
    await page.getByRole('button', { name: 'Open local workspace' }).click();
    await page.getByRole('button', { name: 'Add your first follow-up' }).waitFor({ timeout: 30000 });
    await capture('first-run');
    // Walk through the opt-in fictional sample without touching real records.
    await page.getByRole('button', { name: 'Try a sample follow-up' }).click();
    await page.getByText('Sample follow-up', { exact: true }).waitFor();
    await page.getByRole('button', { name: 'Save sample' }).click();
    await page.getByRole('button', { name: 'Open sample details' }).click();
    await page.getByText('Follow-up added', { exact: true }).waitFor();
    await page.getByRole('button', { name: 'Draft message' }).click();
    await page.getByLabel('Follow-up message draft').waitFor();
    await page.getByRole('button', { name: 'Close', exact: true }).click();
    await page.getByRole('button', { name: 'Open sample details' }).click();
    await page.getByRole('button', { name: 'Mark resolved ✓' }).click();
    await page.getByRole('button', { name: 'Open sample details' }).click();
    await page.getByText('Marked as resolved', { exact: true }).waitFor();
    await page.getByRole('button', { name: 'Delete', exact: true }).click();
    await page.getByRole('button', { name: 'Delete follow-up' }).click();
    await page.getByRole('button', { name: 'Add your first follow-up' }).waitFor();
    await page.getByRole('button', { name: 'Add your first follow-up' }).click();
    await page.getByRole('button', { name: 'Save follow-up' }).click();
    await page.getByText('Add a short title for this follow-up.').waitFor();
    await page.getByLabel('What are you waiting on?').fill('Fictional repair update');
    await page.getByRole('button', { name: /Change$/ }).click();
    const chosenDate = new Date(Date.now() + 5 * 86400000).toISOString().slice(0, 10);
    await page.getByLabel('Next check-in date', { exact: true }).fill(chosenDate);
    await page.getByLabel('Person or organization').fill('Example repair team');
    await capture('create');
    await page.getByRole('button', { name: 'Save follow-up' }).click();
    await page.getByText('Follow-up saved', { exact: true }).waitFor({ state: 'hidden', timeout: 7000 });
    await capture('dashboard');
    await page.getByRole('button', { name: 'Trackers tab' }).click();
    await page.getByRole('button', { name: /Fictional repair update/ }).click();
    await page.getByText('Follow-up details', { exact: true }).waitFor();
    await page.getByRole('button', { name: 'Log contact' }).click();
    await page.getByLabel('Contact update').fill('Promised an update on Friday.');
    await page.getByRole('button', { name: 'Save contact' }).click();
    await page.getByRole('button', { name: /Fictional repair update/ }).click();
    if (process.env.CAPTURE_EVIDENCE) await page.waitForTimeout(2400); // Allow the contact toast to disappear.
    await capture('detail');
    await page.getByRole('button', { name: 'Draft message' }).click();
    await page.getByRole('button', { name: 'Firm' }).click();
    const draft = page.getByLabel('Follow-up message draft');
    if (!(await draft.inputValue()).includes('Promised an update on Friday.')) throw new Error('History missing from draft.');
    await capture('composer');
    await page.getByRole('button', { name: 'Copy draft' }).click();
    if (!(await page.evaluate(() => navigator.clipboard.readText())).includes('Promised an update on Friday.')) throw new Error('Clipboard draft missing.');
    await draft.fill('A fictional follow-up message.');
    await page.getByRole('button', { name: 'Log as sent' }).click();
    await page.getByRole('button', { name: /Fictional repair update/ }).click();
    await page.getByText('Follow-up message sent', { exact: true }).waitFor();
    await page.getByRole('button', { name: 'Mark resolved ✓' }).click();
    await page.getByRole('button', { name: 'Open settings and privacy' }).click();
    await page.getByRole('button', { name: /Build challenge evidence/ }).click();
    await page.getByText('Build evidence as you build the product', { exact: true }).evaluate(element => {
      element.scrollIntoView({ block: 'start' });
      for (let parent = element.parentElement; parent; parent = parent.parentElement) {
        if (parent.scrollHeight > parent.clientHeight && /auto|scroll/.test(getComputedStyle(parent).overflowY)) {
          parent.scrollTop -= 70;
          break;
        }
      }
    });
    await capture('challenge');
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Export JSON' }).click();
    const download = await downloadPromise;
    const exported = JSON.parse(fs.readFileSync(await download.path(), 'utf8'));
    if (exported.records.length !== 1 || exported.records[0].status !== 'done') throw new Error('Export missing resolved record.');
    exported.records[0].id = 'imported-fictional';
    exported.records[0].title = 'Imported fictional record';
    const chooserPromise = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Import JSON' }).click();
    const chooser = await chooserPromise;
    await chooser.setFiles({ name: 'await-backup.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(exported)) });
    await page.getByRole('button', { name: 'Merge and restore' }).click();
    await page.getByRole('button', { name: 'Trackers tab' }).click();
    await page.getByRole('button', { name: /Imported fictional record/ }).waitFor();
    await page.reload();
    const gate = page.getByRole('button', { name: 'Open Await' });
    await gate.or(page.getByRole('button', { name: 'Trackers tab' })).first().waitFor();
    if (await gate.isVisible()) await gate.click();
    await page.getByRole('button', { name: 'Trackers tab' }).click();
    await page.getByRole('button', { name: /Imported fictional record/ }).waitFor();
    await page.getByRole('button', { name: /Imported fictional record/ }).click();
    await page.getByRole('button', { name: 'Delete', exact: true }).click();
    await page.getByRole('button', { name: 'Cancel', exact: true }).click();
    await page.getByRole('button', { name: /Imported fictional record/ }).click();
    await page.getByRole('button', { name: 'Delete', exact: true }).click();
    await page.getByRole('button', { name: 'Delete follow-up' }).click();
    if (await page.getByRole('button', { name: /Imported fictional record/ }).count()) throw new Error('Delete did not remove the record.');
    // An existing local profile must not be bypassed by the account-free path.
    const legacyContext = await browser.newContext();
    try {
      await legacyContext.addInitScript(() => {
        localStorage.setItem('await.local-account.v1', JSON.stringify({
          encryptedProfile: { version: 1 }, passwordHash: 'synthetic-test-placeholder',
        }));
      });
      const legacyPage = await legacyContext.newPage();
      await legacyPage.goto('http://127.0.0.1:' + server.address().port + base);
      const legacyOpen = legacyPage.getByRole('button', { name: 'Open Await' });
      await legacyOpen.or(legacyPage.getByRole('button', { name: 'Sign in on this device' })).first().waitFor();
      if (await legacyOpen.isVisible()) await legacyOpen.click();
      await legacyPage.getByRole('button', { name: 'Sign in on this device' }).click();
      await legacyPage.getByLabel('Username').waitFor();
      if (await legacyPage.getByRole('button', { name: 'Open local workspace' }).count()) throw new Error('Existing account was bypassed.');
    } finally { await legacyContext.close(); }
    if (errors.length) throw new Error('Browser errors: ' + errors.join('; '));
    console.log(JSON.stringify({ result: 'pass', sampleWalkthrough: true, existingAccountGuard: true, create: true, composer: true, sentHistory: true, resolve: true, export: true, import: true, reload: true }));
  } finally {
    await context.close(); await browser.close(); server.close();
  }
}
main().catch(error => { console.error(error.message); server.close(); process.exitCode = 1; });
