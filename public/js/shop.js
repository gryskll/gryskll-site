// Shop page. Reads data/collectibles.json (tools/shop-import.py writes it from Squarespace); every
// Get it button opens that item in the Squarespace shop, which keeps handling orders.
(async function () {
  const C = window.GRYSKLL;
  const grid = document.getElementById('products');
  const filters = document.getElementById('filters');
  const LABEL = { available: 'Available', limited: 'Limited run', coming: 'Coming soon', 'sold-out': 'Sold out' };
  let data;
  try { data = await (await fetch('/data/collectibles.json', { cache: 'no-cache' })).json(); }
  catch (e) { grid.innerHTML = ''; const p = document.createElement('p'); p.className = 'muted'; p.textContent = 'The collectibles list did not load. The full store still works.'; grid.append(p); return; }

  const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  function card(item) {
    const a = mk('article', 'product'); a.dataset.collections = item.collections.join(' ');
    const pic = mk('div', 'pic');
    const img = mk('img'); img.alt = ''; img.loading = 'lazy';
    if (item.art) window.setArt(img, item.art, 600); else { img.src = '/img/redskll.png'; img.className = 'mark'; }
    pic.append(img, ...(item.status === 'available' ? [] : [mk('span', 'pill', LABEL[item.status] || '')]));
    const body = mk('div', 'body');
    body.append(mk('h3', null, item.name));
    if (item.note) body.append(mk('p', null, item.note));
    body.append(mk('p', 'price', item.price));
    const row = mk('div', 'btn-row');
    const btn = mk('a', 'btn small');
    if (item.status === 'coming' || item.status === 'sold-out' || !item.path) { btn.textContent = item.status === 'sold-out' ? 'Sold out' : 'Coming soon'; btn.setAttribute('aria-disabled', 'true'); }
    else { btn.href = C.storeBase + item.path; btn.textContent = 'Get it'; btn.classList.add('solid'); }
    row.append(btn); body.append(row);
    a.append(pic, body);
    return a;
  }
  function render(f) {
    grid.innerHTML = '';
    data.items.filter(i => !f || i.collections.includes(f)).forEach(i => grid.append(card(i)));
    filters.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.f === (f || ''))));
  }
  [{ id: '', label: 'Everything' }, ...data.collections].forEach(c => {
    const b = mk('button', null, c.label); b.type = 'button'; b.dataset.f = c.id;
    b.addEventListener('click', () => { render(c.id); history.replaceState(null, '', c.id ? '#' + c.id : location.pathname); });
    filters.append(b);
  });
  const start = location.hash.slice(1);
  render(data.collections.some(c => c.id === start) ? start : '');
})();
