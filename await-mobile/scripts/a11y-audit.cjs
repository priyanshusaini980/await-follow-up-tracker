// Run against a fresh local web export using an isolated headless browser.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { chromium } = require('playwright-core');
const axe = require('axe-core');

const root = path.resolve(__dirname, '../dist');
const base = '/await-follow-up-tracker/';
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.ttf': 'font/ttf', '.ico': 'image/x-icon', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
  catch { res.writeHead(400).end(); return; }
  if (!pathname.startsWith(base)) { res.writeHead(404).end(); return; }
  const relative = pathname.slice(base.length) || 'index.html';
  const file = path.resolve(root, relative);
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    res.writeHead(404).end(); return;
  }
  res.setHeader('Content-Type', mime[path.extname(file)] || 'application/octet-stream');
  fs.createReadStream(file).pipe(res);
});

async function main() {
  if (!fs.existsSync(path.join(root, 'index.html'))) throw new Error('Run npm run release:web first.');
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const chrome = process.env.CHROME_PATH || (process.platform === 'darwin'
    ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : '/usr/bin/google-chrome');
  const browser = await chromium.launch({ executablePath: chrome, headless: true });
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const page = await context.newPage();
  const findings = [];
  async function scan(screen) {
    await page.waitForTimeout(700); // Allow modal transitions and focus management to settle.
    await page.evaluate(axe.source);
    const result = await page.evaluate(async () => window.axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
    }));
    findings.push({ screen, violations: result.violations.map(v => ({
      id: v.id, impact: v.impact, count: v.nodes.length,
      ...(process.env.A11Y_DETAILS ? { nodes: v.nodes.map(n => ({ target: n.target, html: n.html.slice(0, 350), reason: n.failureSummary })) } : {}),
    })) });
  }
  try {
    await page.goto('http://127.0.0.1:' + server.address().port + base);
    const open = page.getByRole('button', { name: 'Open Await' });
    await open.or(page.getByRole('button', { name: 'Create account' })).first().waitFor();
    if (await open.isVisible()) await open.click();
    await page.getByRole('button', { name: 'Create account' }).click();
    await scan('Registration');
    const password = crypto.randomBytes(24).toString('hex');
    await page.getByLabel('Name', { exact: true }).fill('Test Person');
    await page.getByLabel('Phone number').fill('2025550100');
    await page.getByLabel('Email address').fill('test@example.invalid');
    await page.getByLabel('Create a username').fill('audituser');
    await page.getByLabel('Date of birth').fill('05222003');
    await page.getByLabel('Set a password').fill(password);
    await page.getByRole('dialog').getByRole('button', { name: 'Create account', exact: true }).click();
    await page.getByRole('button', { name: 'Add your first follow-up' }).waitFor({ timeout: 30000 });
    await scan('Dashboard');
    await page.getByRole('button', { name: 'Add your first follow-up' }).click();
    await scan('New follow-up');
    await page.getByLabel('What are you waiting on?').fill('Fictional audit item');
    await page.getByRole('button', { name: 'Save follow-up' }).click();
    await page.getByRole('button', { name: 'Trackers tab' }).click();
    await page.getByRole('button', { name: /Fictional audit item/ }).click();
    await scan('Follow-up details');
    await page.getByRole('button', { name: 'Log contact' }).click();
    await scan('Contact log');
    await page.getByRole('button', { name: 'Cancel', exact: true }).click();
    await page.getByRole('button', { name: /Fictional audit item/ }).click();
    await page.getByRole('button', { name: 'Draft message' }).click();
    await page.getByLabel('Follow-up message draft').waitFor();
    await scan('Composer');
    await page.getByRole('button', { name: 'Close', exact: true }).click();
    const settings = page.getByRole('button', { name: 'Open settings and privacy' });
    await settings.focus();
    await page.keyboard.press('Enter');
    await page.getByText('Backup and restore', { exact: true }).waitFor();
    await scan('Settings');
    await page.getByRole('switch', { name: 'Dark appearance' }).click();
    await page.getByRole('button', { name: 'Dashboard tab' }).click();
    await scan('Dark dashboard');
    await page.setViewportSize({ width: 640, height: 900 });
    await page.evaluate(() => { document.documentElement.style.zoom = '200%'; });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    if (overflow && process.env.A11Y_DETAILS) console.log(JSON.stringify(await page.evaluate(() => ({
      width: innerWidth, scrollWidth: document.documentElement.scrollWidth,
      elements: [...document.querySelectorAll('body *')].map(el => ({ tag: el.tagName, cls: el.className?.toString().slice(0, 90), right: Math.round(el.getBoundingClientRect().right), width: Math.round(el.getBoundingClientRect().width) }))
        .filter(el => el.right > innerWidth + 1).slice(0, 16)
    }))));
    findings.push({ screen: '640px / 200% CSS zoom', violations: overflow ? [{ id: 'horizontal-overflow' }] : [] });
    console.log(JSON.stringify(findings, null, 2));
    if (findings.some(f => f.violations.length)) process.exitCode = 1;
  } finally {
    await context.close();
    await browser.close();
    server.close();
  }
}
main().catch(error => { console.error(error.message); server.close(); process.exitCode = 1; });
