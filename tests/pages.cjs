// Serve only the files in the Pages artifact, under the real project subpath.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');

async function main() {
  if (!process.argv[2]) throw Error('Usage: node tests/pages.cjs <staged-site>');
  const root = path.resolve(process.argv[2]);
  const base = '/motion-postcards/';
  const cards = ['rain', 'coast', 'letter', 'vinyl', 'snow', 'wheat'];
  const routes = new Map([[base, 'index.html']]);
  for (const card of cards) routes.set(base + 'postcards/' + card + '.html', 'postcards/' + card + '.html');
  const server = http.createServer((request, response) => {
    const file = routes.get(request.url);
    if (!file || !fs.existsSync(path.join(root, file))) return response.writeHead(404).end();
    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    response.end(fs.readFileSync(path.join(root, file)));
  });
  const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
  try {
    await new Promise((resolve, reject) => {
      server.on('error', reject);
      server.listen(0, '127.0.0.1', resolve);
    });
    const origin = 'http://127.0.0.1:' + server.address().port;
    const page = await browser.newPage({
      isMobile: true, hasTouch: true, viewport: { width: 390, height: 844 }, reducedMotion: 'reduce'
    });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.route(/^https?:/, route => {
      const url = new URL(route.request().url());
      if (url.origin === origin && routes.has(url.pathname)) return route.continue();
      errors.push('Unexpected request: ' + url.href);
      return route.abort();
    });
    for (const [url, file] of routes) {
      const result = await page.goto(origin + url);
      assert.equal(result.status(), 200, file);
      await page.waitForSelector('html[data-ready=true]', { timeout: 15000 });
      const gallery = url === base;
      const key = gallery ? 'vinyl' : path.basename(file, '.html');
      assert.equal(await page.getAttribute('html', 'data-card'), key);
      assert.equal(await page.locator('.thumb').count(), gallery ? cards.length : 0);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true);
      if (gallery) {
        assert.equal(await page.innerText('#title'), '午夜唱片店');
        assert.equal(await page.getAttribute('#listen', 'aria-pressed'), 'false');
        await page.tap('#listen');
        assert.equal(await page.getAttribute('#listen', 'aria-pressed'), 'true');
        await page.tap('.thumb:first-child');
        assert.equal(await page.getAttribute('html', 'data-card'), 'rain');
        await page.tap('.thumb:nth-child(4)');
        assert.equal(await page.getAttribute('#listen', 'aria-pressed'), 'false');
      }
    }
    assert.deepEqual(errors, []);
    console.log('PASS • Pages subpath, record-store landing, touch audio controls and six direct links');
  } finally {
    server.close();
    await browser.close();
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
