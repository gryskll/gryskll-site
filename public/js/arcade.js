// The GRYSKLL Arcade lives at arcade.gryskll.com, and so does its one list of games
// (catalog.json, owned by gryskll/gryskll-arcade). This file only reads that list.
// If it can't be reached, the page keeps the text and buttons already in it.
(function () {
  'use strict';
  const ARCADE = 'https://arcade.gryskll.com/';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  async function catalog() {
    const r = await fetch(ARCADE + 'catalog.json', { cache: 'no-cache' });
    if (!r.ok) throw new Error('catalog ' + r.status);
    return r.json();
  }
  const mine = cat => (cat.games || [])
    .filter(g => g.cabinets && g.cabinets.gryskll && g.status === 'live')
    .sort((a, b) => (a.cabinets.gryskll.order ?? 99) - (b.cabinets.gryskll.order ?? 99));

  // Home page: the colored chips in the cabinet teaser
  const chips = document.querySelector('[data-arcade-chips]');
  if (chips) catalog().then(cat => {
    const games = mine(cat);
    if (!games.length) return;
    const shown = games.slice(0, 8);
    // Game addresses in the list are relative to the arcade. Chips without a color of their own
    // take the home page's chip colors in turn.
    const PALETTE = ['var(--a-green)', 'var(--a-blue)', 'var(--a-lilac)', 'var(--a-yellow)', 'var(--a-salmon)', 'var(--a-pink)'];
    chips.innerHTML = shown.map((g, i) => `<a href="${esc(new URL(g.url, ARCADE).href)}" style="background:${esc(g.color || PALETTE[i % PALETTE.length])}">${esc(g.title.toUpperCase())}${g.new ? '<sup>NEW</sup>' : ''}</a>`).join('')
      + (games.length > shown.length ? `<a class="more" href="${ARCADE}">+${games.length - shown.length} MORE</a>` : '');
    const count = document.querySelector('[data-arcade-count]');
    if (count) count.firstChild.textContent = `${games.length} free games. Play in your browser, no downloads.`;
  }).catch(() => {});

  // Arcade page: the cabinet, drawn by the arcade's own cabinet.js
  const host = document.querySelector('#arcade[data-arcade]');
  if (host) {
    const s = document.createElement('script');
    s.src = ARCADE + 'cabinet.js';
    s.onerror = () => { document.querySelector('[data-arcade-fallback]')?.removeAttribute('hidden'); host.remove(); };
    document.body.append(s);
  }
})();
