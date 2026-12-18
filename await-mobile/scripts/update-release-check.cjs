// Verify an installed web app offers a voluntary reload after a worker update.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright-core');
const root = path.resolve(__dirname, '../dist');
const base = '/await-follow-up-tracker/';
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.ttf': 'font/ttf', '.ico': 'image/x-icon' };
let release = 1;
const server = http.createServer((req, res) => {
  let name;
  try { name = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
  catch { res.writeHead(400).end(); return; }
  if (!name.startsWith(base)) { res.writeHead(404).end(); return; }
  const file = path.resolve(root, name.slice(base.length) || 'index.html');
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    res.writeHead(404).end(); return;
  }
  res.setHeader('Content-Type', mime[path.extname(file)] || 'application/octet-stream');
  res.setHeader('Cache-Control', 'no-store');
  if (name === base + 'sw.js' && release > 1) {
    const source = fs.readFileSync(file, 'utf8').replace(/const CACHE = ("[^"]+");/, (_, cache) =>
      'const CACHE = ' + JSON.stringify(JSON.parse(cache) + '-test-' + release) + ';');
    res.end(source);
  } else fs.createReadStream(file).pipe(res);
});
async function main() {
  if (!fs.existsSync(path.join(root, 'sw.js'))) throw new Error('Run npm run release:web first.');
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const chrome = process.env.CHROME_PATH || (process.platform === 'darwin'
    ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : '/usr/bin/google-chrome');
  const browser = await chromium.launch({ executablePath: chrome, headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();
  try {
    await page.goto('http://127.0.0.1:' + server.address().port + base);
    await page.evaluate(async () => {
      await navigator.serviceWorker.ready;
      if (!navigator.serviceWorker.controller) await new Promise(resolve =>
        navigator.serviceWorker.addEventListener('controllerchange', resolve, { once: true }));
    });
    const notice = page.getByRole('status', { name: 'Await update available' });
    if (await notice.count()) throw new Error('First install should not show an update.');
    release = 2;
    await page.evaluate(async () => (await navigator.serviceWorker.ready).update());
    await notice.waitFor({ timeout: 30000 });
    await page.getByRole('button', { name: 'Later' }).click();
    await notice.waitFor({ state: 'hidden' });
    release = 3;
    await page.evaluate(async () => (await navigator.serviceWorker.ready).update());
    await notice.waitFor({ timeout: 30000 });
    await page.getByRole('button', { name: 'Reload Await' }).click();
    await notice.waitFor({ state: 'hidden' });
    console.log(JSON.stringify({ result: 'pass', firstInstallQuiet: true, updateNotice: true, dismiss: true, reload: true }));
  } finally {
    await context.close(); await browser.close(); server.close();
  }
}
main().catch(error => { console.error(error.message); server.close(); process.exitCode = 1; });
