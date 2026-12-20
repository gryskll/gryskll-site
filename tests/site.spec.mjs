// Clicks through every page at phone and desktop size. Run with: node tests/site.spec.mjs
// Needs Playwright (npm i -D playwright, then npx playwright install chromium).
import { chromium, devices } from 'playwright';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname } from 'node:path';

const ROOT = new URL('../public/', import.meta.url).pathname;
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.txt': 'text/plain' };
const server = createServer(async (req, res) => {
  let p = join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  try { if ((await stat(p)).isDirectory()) p = join(p, 'index.html'); res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' }); res.end(await readFile(p)); }
  catch { res.writeHead(404, { 'content-type': 'text/html' }); res.end(await readFile(join(ROOT, '404.html'))); }
}).listen(0);
const base = `http://localhost:${server.address().port}`;

const pages = ['/', '/mcp/', '/the-gryskll-saga/', '/gcu-collabs/', '/about/', '/shop/', '/services/', '/arcade/', '/bettermoves/', '/gryspace/', '/gradeskll/', '/nope/'];
let fails = 0;
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };

const browser = await chromium.launch();
for (const [label, opts] of [['phone', devices['iPhone 13']], ['desktop', { viewport: { width: 1280, height: 900 } }]]) {
  const ctx = await browser.newContext({ ...opts, browserName: undefined, defaultBrowserType: undefined });
  // The real hub doesn't exist yet, so block it fast instead of waiting on DNS.
  await ctx.route('https://arcade.betweenkeys.org/**', r => r.abort());
  await ctx.route('https://fonts.*/**', r => r.abort());
  // Artwork and video stills come from outside hosts the test machine can't reach
  await ctx.route(/squarespace-cdn|ytimg/, r => r.fulfill({ status: 200, contentType: 'image/png', body: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64') }));
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  for (const p of pages) {
    await page.goto(base + p);
    await page.waitForLoadState('networkidle');
    ok(await page.locator('.site-head').count() === 1 && await page.locator('.site-foot').count() === 1 && await page.locator('.join').count() === 1, `${label} ${p} header, Crewmunity band and footer`);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
    ok(!overflow, `${label} ${p} no sideways scroll`);
  }
  await page.goto(base + '/shop/'); await page.waitForSelector('.product');
  ok(await page.locator('.product').count() === 15, `${label} shop shows 15 collectibles`);
  await page.getByRole('button', { name: 'Mean Mugs' }).click();
  ok(await page.locator('.product').count() === 1, `${label} shop filter works`);
  ok((await page.locator('.product a.btn').first().getAttribute('href')).startsWith('https://gryskll.square.site/'), `${label} Get it links to Square Online`);

  await page.goto(base + '/arcade/');
  const cab = page.locator('[data-arcade="gryskll"]');
  await page.waitForFunction(() => document.querySelector('[data-arcade]').shadowRoot?.querySelector('.game'));
  const titles = await cab.evaluate(h => [...h.shadowRoot.querySelectorAll('h3')].map(e => e.textContent));
  ok(titles[0] === 'Acapulco Goals' && titles.length === 16, `${label} GRYSKLL cabinet shows all 16 entries in order`);
  const play = await cab.evaluate(h => [...h.shadowRoot.querySelectorAll('.play a')].map(a => a.href).find(u => u.includes('skull-catch')));
  ok(play && play.includes('/hub/games/skull-catch/?cab=gryskll'), `${label} hub game opens on its own page`);
  await page.goto(play); await page.waitForSelector('#arcade-bar a');
  ok((await page.locator('#arcade-bar a').textContent()).includes('GRYSKLL Arcade'), `${label} game page says Back to GRYSKLL Arcade`);
  await page.click('#go'); await page.waitForTimeout(800);
  ok(await page.locator('#ov').isHidden(), `${label} sample game starts`);

  await page.goto(base + '/hub/demo/house-of-traps.html');
  await page.waitForFunction(() => document.querySelector('[data-arcade]').shadowRoot?.querySelector('.game'));
  const t2 = await page.locator('[data-arcade]').evaluate(h => [...h.shadowRoot.querySelectorAll('h3')].map(e => e.textContent));
  ok(t2[0] === 'Begga Kung Fu' && !t2.includes('GradeSKLL') && t2.length < titles.length, `${label} House of Traps cabinet pulls its own games from the same catalog`);

  await page.goto(base + '/');
  await page.waitForSelector('#catalog a');
  ok(await page.locator('#catalog a').count() === 32, `${label} home catalog shows all 32 releases`);
  await page.goto(base + '/mcp/');
  ok(await page.locator('.single').count() === 7 && await page.locator('#study').count() === 1 && await page.locator('#push').count() === 1, `${label} MCP page has the singles, study and push sections`);
  ok(errors.length === 0, `${label} no script errors ${errors.join(' | ')}`);
  await ctx.close();
}
await browser.close(); server.close();
console.log(fails ? `${fails} failed` : 'All passed');
process.exit(fails ? 1 : 0);
