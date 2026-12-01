// Shop page. Reads data/collectibles.json and links each card to its product
// page in the Square Online store. Nothing is sold on this site directly, so
// Square Online and its Printful connection keep handling every order.
(async function () {
  const C = window.GRYSKLL;
  const grid = document.getElementById('products');
  const filters = document.getElementById('filters');
  document.getElementById('store-link').href = C.storeBase;

  const LABEL = { available: 'Available', limited: 'Limited run', coming: 'Coming soon', 'sold-out': 'Sold out' };

  let data;
  try {
    data = await (await fetch('/data/collectibles.json', { cache: 'no-cache' })).json();
  } catch (e) {
    grid.innerHTML = '';
    const p = document.createElement('p');
    p.className = 'muted';
    p.textContent = 'The collectibles list did not load. The full store still works.';
    grid.append(p);
    return;
  }

  // Text from the data file is always inserted as text, never as HTML.
  function card(item) {
    const a = document.createElement('article');
    a.className = 'card product';
    a.dataset.collection = item.collection;

    const art = document.createElement('div');
    art.className = 'art';
    const img = document.createElement('img');
    img.src = item.image || '/img/skull.png';
    img.alt = '';
    img.loading = 'lazy';
    art.append(img);
    const tag = document.createElement('span');
    tag.className = 'tag' + (item.status === 'coming' ? ' green' : item.status === 'sold-out' ? ' rust' : '');
    tag.textContent = LABEL[item.status] || '';
    art.append(tag);

    const body = document.createElement('div');
    body.className = 'body';
    const h = document.createElement('h3');
    h.textContent = item.name;
    body.append(h);
    if (item.note) { const n = document.createElement('p'); n.className = 'muted'; n.textContent = item.note; body.append(n); }
    const price = document.createElement('p');
    price.className = 'price';
    price.textContent = item.price;
    body.append(price);

    const row = document.createElement('div');
    row.className = 'btn-row';
    const btn = document.createElement('a');
    btn.className = 'btn small';
    if (item.status === 'coming' || item.status === 'sold-out' || !item.squarePath) {
      btn.className += ' ghost';
      btn.textContent = item.status === 'sold-out' ? 'Sold out' : 'Coming soon';
      btn.setAttribute('aria-disabled', 'true');
      btn.removeAttribute('href');
    } else {
      btn.href = C.storeBase + item.squarePath;
      btn.textContent = 'Get it';
    }
    row.append(btn);
    body.append(row);

    a.append(art, body);
    return a;
  }

  function render(filter) {
    grid.innerHTML = '';
    data.items.filter(i => !filter || i.collection === filter).forEach(i => grid.append(card(i)));
    filters.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.f || '') === (filter || ''))));
  }

  const all = [{ id: '', label: 'Everything' }, ...data.collections];
  all.forEach(c => {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.f = c.id;
    b.textContent = c.label;
    b.addEventListener('click', () => render(c.id));
    filters.append(b);
  });
  render('');
})();
