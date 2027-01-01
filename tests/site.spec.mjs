import { readFileSync } from 'node:fs';
// Clicks through every page at phone and desktop size. Run with: node tests/site.spec.mjs
// Needs Playwright (npm i -D playwright, then npx playwright install chromium).
import { chromium, devices } from 'playwright';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname } from 'node:path';

const ROOT = new URL('../public/', import.meta.url).pathname;
// The security headers the site ships with, so a page that breaks under them fails here too.
const CSP = /Content-Security-Policy: (.+)/.exec(await readFile(join(ROOT, '_headers'), 'utf8'))[1];
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.txt': 'text/plain' };
const server = createServer(async (req, res) => {
  let p = join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  try { if ((await stat(p)).isDirectory()) p = join(p, 'index.html'); res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream', 'content-security-policy': CSP }); res.end(await readFile(p)); }
  catch { res.writeHead(404, { 'content-type': 'text/html' }); res.end(await readFile(join(ROOT, '404.html'))); }
}).listen(0);
const base = `http://localhost:${server.address().port}`;

const shopList = JSON.parse(readFileSync(new URL('../public/data/collectibles.json', import.meta.url)));
const storeBase = /storeBase: '([^']+)'/.exec(readFileSync(new URL('../public/js/config.js', import.meta.url), 'utf8'))[1];
const pages = ['/', '/early/', '/mcp/', '/the-gryskll-saga/', '/decks/', '/gcu-collabs/', '/about/', '/shop/', '/services/', '/bettermoves/', '/gryspace/', '/gradeskll/', '/nope/'];
// Stand-in for arcade.gryskll.com: the cabinet and list the arcade will copy from handoff/arcade/.
const ARCADE_DIR = new URL('../handoff/arcade/', import.meta.url).pathname;
const arcadeUp = async ctx => ctx.route('https://arcade.gryskll.com/**', async r => {
  const f = new URL(r.request().url()).pathname.slice(1);
  try { r.fulfill({ status: 200, contentType: TYPES[extname(f)] || 'application/octet-stream', body: await readFile(join(ARCADE_DIR, f)) }); } catch { r.fulfill({ status: 404, body: '' }); }
});
let fails = 0;
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };

const browser = await chromium.launch();
for (const [label, opts] of [['phone', devices['iPhone 13']], ['desktop', { viewport: { width: 1280, height: 900 } }]]) {
  const ctx = await browser.newContext({ ...opts, browserName: undefined, defaultBrowserType: undefined });
  await arcadeUp(ctx);
  await ctx.route('https://decks.gryskll.com/**', r => r.fulfill({ status: 200, contentType: 'text/html', body: '<!doctype html><title>Decks</title>' }));
  await ctx.route('https://fonts.*/**', r => r.abort());
  // Artwork and video stills come from outside hosts the test machine can't reach
  await ctx.route(/squarespace-cdn|ytimg/, r => r.fulfill({ status: 200, contentType: 'image/png', body: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64') }));
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  for (const p of pages) {
    await page.goto(base + p);
    await page.waitForLoadState('networkidle');
    ok(await page.locator('.gk-head').count() === 1 && await page.locator('.gk-foot').count() === 1 && await page.locator('.gk-join').count() === 1, `${label} ${p} header, Crewmunity band and footer`);
    ok(await page.locator('#wgry-listen').count() === (p === '/decks/' ? 0 : 1), `${label} ${p} Listen on GRYSKLL Decks button (none on the Decks page itself)`);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
    ok(!overflow, `${label} ${p} no sideways scroll`);
  }
  await page.goto(base + '/shop/'); await page.waitForSelector('.product');
  ok(await page.locator('.product').count() === shopList.items.length, `${label} shop shows every item from the live shop`);
  await page.getByRole('button', { name: 'Mean Mugs' }).click();
  ok(await page.locator('.product').count() === shopList.items.filter(i => i.collections.includes('mugs')).length, `${label} shop filter works`);
  ok((await page.locator('.product a.btn').first().getAttribute('href')).startsWith(storeBase + '/shop/p/'), `${label} Get it opens the Squarespace shop`);

  await page.goto(base + '/');
  await page.waitForFunction(() => document.querySelector('[data-arcade-chips] a')?.textContent === 'CASTLEMANIA');
  ok((await page.locator('[data-arcade-chips] .more').textContent()) === '+6 MORE', `${label} home arcade chips read the arcade's list`);
  ok((await page.locator('.press').getAttribute('href')) === 'https://arcade.gryskll.com/', `${label} Press Start goes to arcade.gryskll.com`);
  ok((await page.locator('.gk-nav a', { hasText: 'Arcade' }).getAttribute('href')) === 'https://arcade.gryskll.com/', `${label} nav Arcade goes to arcade.gryskll.com`);
  await page.goto(base + '/decks/');
  ok((await page.locator('#wgry-page iframe').getAttribute('src')) === 'https://decks.gryskll.com/?embed', `${label} Decks page shows the player`);
  await page.goto(base + '/the-gryskll-saga/');
  ok(await page.locator('#gry-saga .ep').count() === 4, `${label} Saga page shows Episodes 0 to 3`);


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
