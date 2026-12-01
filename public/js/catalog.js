// Home page catalog strip. Reads data/catalog.json, newest first.
(async function () {
  const box = document.getElementById('catalog');
  if (!box) return;
  let data;
  try { data = await (await fetch('/data/catalog.json', { cache: 'no-cache' })).json(); }
  catch (e) { box.textContent = ''; return; }
  for (const r of data.releases) {
    const a = document.createElement('a');
    a.href = window.storeLink(r.link);
    const img = document.createElement('img');
    img.src = window.artUrl(r.art, 500);
    img.alt = r.title;
    img.loading = 'lazy';
    const t = document.createElement('span');
    t.className = 't';
    t.textContent = r.title;
    a.append(img, t);
    box.append(a);
  }
})();
