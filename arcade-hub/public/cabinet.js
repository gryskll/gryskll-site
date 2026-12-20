/* Arcade cabinet: shows one arcade's games on any website.
 *
 * Put these two lines on a page (GRYSKLL site, Tha Beggas site, even a Squarespace code block):
 *
 *   <div data-arcade="gryskll"></div>
 *   <script src="https://arcade.betweenkeys.org/cabinet.js" defer></script>
 *
 * Change "gryskll" to "house-of-traps" for Tha Beggas. The script reads catalog.json from
 * the same folder it was loaded from, keeps only the games for that cabinet, and draws them.
 * Play opens the game on its own page on the hub, so a game never has to fit inside
 * someone else's page.
 *
 * Optional attributes on the div:
 *   data-catalog="/path/catalog.json"  use another catalog (the mockup uses this)
 *   data-hub="https://.../"            base for game links, if not the folder the catalog is in
 *   data-show="featured"               only featured games (for a home page strip)
 */
(function () {
  const me = document.currentScript;
  const scriptBase = me ? new URL('./', new URL(me.src, location.href)).href : location.href; // folder cabinet.js was loaded from

  const CSS = `
    :host { display:block; font: 15px/1.5 Inter, system-ui, -apple-system, sans-serif; color: var(--text); }
    * { box-sizing: border-box; }
    .head { display:flex; align-items:baseline; justify-content:space-between; gap:12px; flex-wrap:wrap; margin-bottom:18px; }
    .title { font: 400 clamp(16px,3vw,30px)/1.3 var(--titleFont, 'Archivo Black', Impact, sans-serif); margin:0; color: var(--text); text-shadow: 3px 3px 0 var(--accent2); }
    .count { color: var(--muted); font-size: 13px; }
    .grid { display:grid; gap:16px; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); }
    .game { background: var(--panel); border: 2px solid #ffffff14; border-radius: 4px; overflow:hidden; display:flex; flex-direction:column; }
    .game.featured { border-color: var(--accent); }
    .screen { aspect-ratio: 1; background: repeating-linear-gradient(0deg, #ffffff06 0 2px, transparent 2px 4px), radial-gradient(circle at 50% 40%, color-mix(in srgb, var(--accent) 35%, var(--bg)), var(--bg) 70%); display:grid; place-items:center; position:relative; }
    .screen img { width:100%; height:100%; object-fit:cover; }
    .screen { container-type: inline-size; }
    .screen .glyph { overflow-wrap: anywhere; font: 400 clamp(18px, 13cqi, 34px)/1.05 'Archivo Black', Impact, sans-serif; color: var(--text); opacity:.85; text-shadow: 3px 3px 0 var(--accent2); padding: 0 12px; text-align:center; }
    .badge { position:absolute; top:10px; left:10px; font: 700 10px/1 Inter, sans-serif; letter-spacing:1.2px; text-transform:uppercase; padding:6px 8px; border-radius:999px; background:#000a; color: var(--accent); }
    .badge.kids { left:auto; right:10px; color: var(--accent2); }
    .body { padding: 14px 16px 16px; display:flex; flex-direction:column; gap:4px; flex:1; }
    .body h3 { margin:0; font: 700 17px/1.25 Inter, sans-serif; }
    .body p { margin:0; color: var(--muted); font-size: 14px; }
    .by { font-size: 12px; text-transform:uppercase; letter-spacing:1px; color: var(--muted); }
    .play { margin-top:auto; padding-top: 12px; }
    .play a, .play span { display:inline-flex; justify-content:center; width:100%; padding: 12px 14px; border-radius: 0; font: 400 11px/1 var(--titleFont, Inter, sans-serif); text-decoration:none; text-transform: uppercase; }
    .play a { background: var(--accent); color: #111; }
    .play a:hover { filter: brightness(1.08); }
    .play span { border: 2px solid #ffffff22; color: var(--muted); }
    .err { color: var(--muted); }
  `;

  function h(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  async function mount(host) {
    const cab = host.dataset.arcade;
    const catalogUrl = host.dataset.catalog || new URL('catalog.json', scriptBase).href;
    const hub = host.dataset.hub || new URL('./', new URL(catalogUrl, location.href)).href; // folder the catalog sits in
    const root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    const style = h('style'); style.textContent = CSS; root.append(style);

    let cat;
    try {
      const r = await fetch(catalogUrl, { cache: 'no-cache' });
      if (!r.ok) throw new Error(r.status);
      cat = await r.json();
    } catch (e) {
      root.append(h('p', 'err', 'The arcade is taking a break. Try again in a minute.'));
      return;
    }
    const info = cat.cabinets && cat.cabinets[cab];
    if (!info) { root.append(h('p', 'err', 'Unknown arcade: ' + cab)); return; }

    // Theme comes from the catalog, so each site's arcade looks like that site.
    const t = info.theme || {};
    for (const k of ['bg', 'panel', 'text', 'muted', 'accent', 'accent2', 'titleFont']) if (t[k]) host.style.setProperty('--' + k, t[k]);

    let games = (cat.games || []).filter(g => g.cabinets && g.cabinets[cab]);
    if (host.dataset.show === 'featured') games = games.filter(g => g.cabinets[cab].featured);
    games.sort((a, b) => (a.cabinets[cab].order ?? 99) - (b.cabinets[cab].order ?? 99) || a.title.localeCompare(b.title));

    const head = h('div', 'head');
    head.append(h('h2', 'title', info.name));
    const live = games.filter(g => g.status === 'live').length;
    head.append(h('span', 'count', `${live} to play now${games.length > live ? `, ${games.length - live} on the way` : ''}`));
    root.append(head);

    const grid = h('div', 'grid');
    for (const g of games) {
      const c = h('article', 'game' + (g.cabinets[cab].featured ? ' featured' : ''));
      const s = h('div', 'screen');
      if (g.thumb) { const i = h('img'); i.src = new URL(g.thumb, hub).href; i.alt = ''; i.loading = 'lazy'; s.append(i); }
      else s.append(h('div', 'glyph', g.title.replace(/[\[\]]/g, '')));
      if (g.status !== 'live') s.append(h('span', 'badge', 'Coming soon'));
      else if (g.new) s.append(h('span', 'badge', 'New'));
      else if (g.cabinets[cab].featured) s.append(h('span', 'badge', 'Featured'));
      if (g.kids) s.append(h('span', 'badge kids', 'For kids'));
      else if (g.age) s.append(h('span', 'badge kids', g.age));
      c.append(s);

      const b = h('div', 'body');
      if (g.by) b.append(h('span', 'by', g.by));
      b.append(h('h3', null, g.title));
      if (g.blurb) b.append(h('p', null, g.blurb));
      const p = h('div', 'play');
      if (g.status === 'live' && g.url) {
        const a = h('a', null, 'Press start');
        const u = new URL(g.url, hub);
        u.searchParams.set('cab', cab);
        a.href = u.href;
        p.append(a);
      } else p.append(h('span', null, 'Coming soon'));
      b.append(p);
      c.append(b);
      grid.append(c);
    }
    root.append(grid);
  }

  function start() { document.querySelectorAll('[data-arcade]').forEach(mount); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
