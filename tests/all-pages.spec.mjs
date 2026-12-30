// Every page in public/: phone size, header and footer drawn, no sideways scroll, no script errors.
// Run with: node tests/all-pages.spec.mjs
import { chromium, devices } from 'playwright';
import { createServer } from 'node:http';
import { readFile, stat, readdir } from 'node:fs/promises';
import { join, extname, relative } from 'node:path';
const ROOT = new URL('../public/', import.meta.url).pathname;
// The security headers the site ships with, so a page that breaks under them fails here too.
const CSP = /Content-Security-Policy: (.+)/.exec(await readFile(join(ROOT, '_headers'), 'utf8'))[1];
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.gif': 'image/gif' };
const server = createServer(async (req, res) => {
  let p = join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  try { if ((await stat(p)).isDirectory()) p = join(p, 'index.html'); res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream', 'content-security-policy': CSP }); res.end(await readFile(p)); }
  catch { res.writeHead(404, { 'content-type': 'text/html' }); res.end(await readFile(join(ROOT, '404.html'))); }
}).listen(0);
const base = `http://localhost:${server.address().port}`;
async function* pages(dir) { for (const e of await readdir(dir, { withFileTypes: true })) { const p = join(dir, e.name); if (e.isDirectory()) yield* pages(p); else if (e.name === 'index.html') yield '/' + relative(ROOT, dir) + (relative(ROOT, dir) ? '/' : ''); } }
const list = []; for await (const p of pages(ROOT)) list.push(p.replace('//', '/'));
const browser = await chromium.launch();
const ctx = await browser.newContext({ ...devices['iPhone 13'] });
await ctx.route(/^https?:\/\/(?!localhost)/, r => r.abort());
const page = await ctx.newPage();
let fails = 0; const errs = [];
page.on('pageerror', e => errs.push(e.message));
for (const p of list.sort()) {
  errs.length = 0;
  await page.goto(base + p, { waitUntil: 'load' });
  const r = await page.evaluate(() => ({ head: !!document.querySelector('.gk-head'), foot: !!document.querySelector('.gk-foot'), wide: document.documentElement.scrollWidth > innerWidth + 1, w: document.documentElement.scrollWidth }));
  const bad = !r.head || !r.foot || r.wide || errs.length;
  if (bad) { fails++; console.log('FAIL', p, JSON.stringify(r), errs.slice(0, 2).join(' | ').slice(0, 200)); }
}
console.log(list.length, 'pages,', fails ? fails + ' failed' : 'all passed');
await browser.close(); server.close(); process.exit(fails ? 1 : 0);
