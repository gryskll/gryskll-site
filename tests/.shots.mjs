import { chromium, devices } from 'playwright';
import { createServer } from 'node:http'; import { readFile, stat } from 'node:fs/promises'; import { join, extname } from 'node:path';
const ROOT = new URL('../public/', import.meta.url).pathname;
const T = { '.html':'text/html','.css':'text/css','.js':'text/javascript','.json':'application/json','.png':'image/png','.webp':'image/webp','.gif':'image/gif' };
const srv = createServer(async (q, r) => { let p = join(ROOT, decodeURIComponent(new URL(q.url,'http://x').pathname)); try { if ((await stat(p)).isDirectory()) p = join(p,'index.html'); r.writeHead(200,{'content-type':T[extname(p)]||'application/octet-stream'}); r.end(await readFile(p)); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch(); const ctx = await b.newContext({ ...devices['iPhone 13'] });
await ctx.route(/fonts\.g/, r => r.abort());
const pg = await ctx.newPage();
const list = process.argv.slice(2);
for (const p of list) {
  await pg.goto(`http://127.0.0.1:${srv.address().port}${p}`); await pg.waitForTimeout(1500);
  await pg.screenshot({ path: `/home/claude/out/phone/s-${p.replace(/\W+/g,'_')}.png`, fullPage: true });
}
await b.close(); srv.close();
