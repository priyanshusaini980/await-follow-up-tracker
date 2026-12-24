// Render the Windows widget's Adaptive Card content as a picker preview.
// This is a design preview, not a screenshot from Windows.
const { chromium } = require('playwright-core');
const fs = require('node:fs');
const path = require('node:path');
const assets = path.resolve(__dirname, '../pwa-assets');
(async () => {
  const executablePath = process.env.CHROME_PATH || (process.platform === 'darwin'
    ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : '/usr/bin/google-chrome');
  const browser = await chromium.launch({ executablePath, headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 300, height: 304 }, deviceScaleFactor: 1 });
    const template = JSON.parse(fs.readFileSync(path.join(assets, 'widget-template.json')));
    const data = { pending: '6', overdue: '2', upcoming: '3', updated: 'Updated today' };
    await page.setContent(`<style>
      html,body{margin:0;width:300px;height:304px;background:transparent;font:15px "Segoe UI",Arial,sans-serif}
      article{box-sizing:border-box;width:100%;height:100%;border-radius:16px;padding:20px;background:#f3eddf;color:#193d2c}
      header{font-size:29px;font-weight:700;color:#28543e} p{margin:4px 0 15px}
      dl{margin:0;display:grid;grid-template-columns:1fr auto;gap:8px 12px}
      dt,dd{margin:0}dd{font-weight:700}small{display:block;margin-top:15px;color:#506656;font-size:11px}
      </style><article></article>`);
    await page.evaluate(({ template, data }) => {
      const card = document.querySelector('article');
      for (const block of template.body) {
        if (block.type === 'TextBlock') {
          const element = document.createElement(block.size === 'Large' ? 'header' : block.isSubtle ? 'small' : 'p');
          element.textContent = block.text.replace(/\$\{(\w+)\}/g, (_, key) => data[key] || ''); card.append(element);
        } else if (block.type === 'FactSet') {
          const list = document.createElement('dl');
          for (const fact of block.facts) {
            const dt = document.createElement('dt'), dd = document.createElement('dd');
            dt.textContent = fact.title; dd.textContent = fact.value.replace(/\$\{(\w+)\}/g, (_, key) => data[key] || '');
            list.append(dt, dd);
          }
          card.append(list);
        }
      }
    }, { template, data });
    await page.screenshot({ path: path.join(assets, 'widget-preview.png'), omitBackground: true });
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
