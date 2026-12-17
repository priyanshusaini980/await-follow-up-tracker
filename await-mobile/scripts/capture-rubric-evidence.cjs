// Capture the challenge panel from an isolated local web export.
// Run npm run release:web first. No personal data is loaded.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright-core');

const root = path.resolve(__dirname, '../dist');
const output = path.resolve(__dirname, '../../docs/assets/lifecycle-rubric.png');
const base = '/await-follow-up-tracker/';
const types = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.ttf': 'font/ttf', '.ico': 'image/x-icon' };
const server = http.createServer((req, res) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
  catch { res.writeHead(400).end(); return; }
  if (!pathname.startsWith(base)) { res.writeHead(404).end(); return; }
  let file = path.resolve(root, pathname.slice(base.length) || 'index.html');
  if (!file.startsWith(root + path.sep)) { res.writeHead(404).end(); return; }
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) file = path.join(root, 'index.html');
  res.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream');
  fs.createReadStream(file).pipe(res);
});

async function main() {
  if (!fs.existsSync(path.join(root, 'sw.js'))) throw new Error('Run npm run release:web first.');
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  let browser;
  try {
    const executablePath = process.env.CHROME_PATH || (process.platform === 'darwin'
      ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : '/usr/bin/google-chrome');
    browser = await chromium.launch({ executablePath, headless: true });
    const page = await browser.newPage({ viewport: { width: 1000, height: 1800 }, deviceScaleFactor: 1 });
    // Skip account entry only in this disposable test profile.
    await page.addInitScript(() => localStorage.setItem('await.onboarding.v1', 'true'));
    await page.goto('http://127.0.0.1:' + server.address().port + base);
    const gate = page.getByRole('button', { name: 'Open Await' });
    const settings = page.getByRole('button', { name: 'Open settings and privacy' });
    await gate.or(settings).first().waitFor();
    if (await gate.isVisible()) await gate.click();
    await settings.click();
    await page.getByRole('button', { name: /Build challenge evidence/ }).click();
    const card = page.getByText('THE 1-MONTH BUILD CHALLENGE', { exact: true }).locator('..');
    await card.getByText(/Lifecycle coverage and depth.*Evidence complete/).waitFor();
    await card.getByText('Read documentation evidence ›', { exact: true }).waitFor();
    fs.mkdirSync(path.dirname(output), { recursive: true });
    await card.screenshot({ path: output });
    console.log('Captured isolated local rubric evidence:', output);
  } finally {
    if (browser) await browser.close();
    server.close();
  }
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });
