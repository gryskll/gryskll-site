// The header, nav, footer and Listen button come from kit/gryskll-chrome.js (shared with the arcade).
// This file fills in artwork: <img data-art="asset-id/File+Name.png"> gets its address here,
// so moving art off Squarespace is one switch in config.js.
(function () {
  const C = window.GRYSKLL;
  const here = location.pathname;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const el = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };

  // Artwork: the site's own copy in /img/art/<name>.webp comes first. Until every piece has
  // been copied in, anything missing falls back to the Squarespace image host.
  const artSlug = path => decodeURIComponent(path.split('/').pop().replace(/\+/g, ' ')).replace(/\.[a-z0-9]+$/i, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const localArt = path => '/img/art/' + artSlug(path) + '.webp';
  const remoteArt = (path, w) => C.artBase + path + (w ? '?format=' + w + 'w' : '');
  window.artUrl = (path, w) => (C.localArt ? localArt(path) : remoteArt(path, w));
  window.setArt = (img, path, w) => {
    img.src = localArt(path);
    if (!C.localArt) img.onerror = () => { img.onerror = null; img.src = remoteArt(path, w); };
  };
  function fillArt(root) {
    (root || document).querySelectorAll('img[data-art]').forEach(i => window.setArt(i, i.dataset.art, i.dataset.w || 750));
    (root || document).querySelectorAll('[data-sky]').forEach(s => {
      const probe = new Image();
      probe.onload = () => s.style.setProperty('--sky-art', `url("${probe.src}")`);
      probe.onerror = () => { if (!C.localArt) s.style.setProperty('--sky-art', `url("${remoteArt(s.dataset.sky, 2500)}")`); };
      probe.src = localArt(s.dataset.sky);
    });
  }
  window.fillArt = fillArt;

  // Catalog strip arrows
  document.querySelectorAll('.strip-wrap').forEach(w => {
    const s = w.querySelector('.strip');
    w.querySelectorAll('.strip-btn').forEach(b => b.addEventListener('click', () => s.scrollBy({ left: (b.classList.contains('next') ? 1 : -1) * s.clientWidth * .8, behavior: 'smooth' })));
  });

  // Video thumbnails turn into the player on tap (youtube-nocookie, nothing loads until then)
  document.querySelectorAll('.video[data-yt]').forEach(v => v.addEventListener('click', e => {
    e.preventDefault();
    v.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.dataset.yt)}?autoplay=1" title="${esc(v.dataset.title || 'Video')}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  }));

  // Links written as store:/product/... open the shop (storeBase in config.js)
  window.storeLink = h => h && h.startsWith('store:') ? C.storeBase + h.slice(6) : h;
  document.querySelectorAll('a[href^="store:"]').forEach(a => { a.href = window.storeLink(a.getAttribute('href')); });
  document.querySelectorAll('a[href^="/shop/p/"], a[href="/shop/music"], a[href^="/shop/merch"]').forEach(a => { a.href = C.storeBase + a.getAttribute('href'); });

  // Forms that have nowhere to send yet say so instead of pretending
  document.querySelectorAll('form[data-mockup-form]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const n = f.querySelector('.form-note');
    if (n) n.textContent = 'Mockup: this form is not connected yet, so nothing was sent.';
  }));

  fillArt();
  document.head.append(Object.assign(document.createElement('script'), { src: '/js/analytics.js' }));
})();
