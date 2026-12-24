// Capture real screens from a disposable local browser profile using fictional records.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright-core');
const root = path.resolve(__dirname, '../dist');
const output = path.resolve(__dirname, '../pwa-screenshots');
const base = '/await-follow-up-tracker/';
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.ttf': 'font/ttf', '.ico': 'image/x-icon' };
const server = http.createServer((req, res) => {
  let name;
  try { name = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
  catch { res.writeHead(400).end(); return; }
  if (!name.startsWith(base)) { res.writeHead(404).end(); return; }
  let file = path.resolve(root, name.slice(base.length) || 'index.html');
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) { res.writeHead(404).end(); return; }
  res.setHeader('Content-Type', mime[path.extname(file)] || 'application/octet-stream');
  fs.createReadStream(file).pipe(res);
});

async function main() {
  if (!fs.existsSync(path.join(root, 'index.html'))) throw new Error('Run npm run release:web first.');
  fs.mkdirSync(output, { recursive: true });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const executablePath = process.env.CHROME_PATH || (process.platform === 'darwin'
    ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : '/usr/bin/google-chrome');
  let browser;
  try {
    browser = await chromium.launch({ executablePath, headless: true });
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    const page = await context.newPage();
    await page.goto('http://127.0.0.1:' + server.address().port + base);
    const open = page.getByRole('button', { name: 'Open Await' });
    await open.or(page.getByRole('button', { name: 'Open local workspace' })).first().waitFor();
    if (await open.isVisible()) await open.click();
    await page.getByRole('button', { name: 'Open local workspace' }).click();
    for (const [index, title] of ['Repair service update', 'Refund confirmation', 'Application response'].entries()) {
      await page.getByRole('button', { name: index === 0 ? 'Add your first follow-up' : 'New follow-up' }).click();
      await page.getByLabel('What are you waiting on?').fill(title);
      await page.getByRole('button', { name: `Category: ${['Repair', 'Refund', 'Application'][index]}` }).click();
      await page.getByRole('button', { name: 'Save follow-up' }).click();
      await page.getByText(title, { exact: true }).first().waitFor();
    }
    await page.getByText('Follow-up saved', { exact: true }).waitFor({ state: 'hidden' });
    async function capture(name) {
      await page.waitForTimeout(800);
      await page.screenshot({ path: path.join(output, name), animations: 'disabled' });
    }
    await capture('dashboard-wide.png');
    await page.getByRole('button', { name: 'Trackers tab' }).click();
    await page.getByLabel('Search follow-ups').waitFor();
    await capture('trackers-wide.png');
    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole('button', { name: 'Dashboard tab' }).click();
    await page.getByText('Next check-ins', { exact: true }).waitFor();
    await capture('dashboard-narrow.png');
    console.log('Captured three fictional-data PWA screenshots.');
  } finally {
    if (browser) await browser.close();
    server.close();
  }
}
main().catch(error => { console.error(error.message); process.exitCode = 1; server.close(); });
