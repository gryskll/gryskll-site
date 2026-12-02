// Header, footer and the Join the Crewmunity band for every page, written once.
// Pages only need <div id="site-head"></div> and <div id="site-foot"></div>.
// Also fills in artwork: <img data-art="asset-id/File+Name.png"> gets its address here,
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

  const head = document.getElementById('site-head');
  if (head) {
    const nav = C.nav.map(n => n.items
      ? `<details><summary>${esc(n.label)}</summary><div>${n.items.map(([h, l]) => `<a href="${h}">${esc(l)}</a>`).join('')}</div></details>`
      : `<a href="${n.href}"${n.chip ? ' class="mcp-chip"' : ''}${here.startsWith(n.href) ? ' aria-current="page"' : ''}>${esc(n.label)}</a>`).join('');
    head.replaceWith(el(`
      <header class="site-head">
        ${C.mockup ? '<div class="mock-banner">Mockup preview. Nothing here is live yet. Prices and some links are placeholders.</div>' : ''}
        <div class="wrap">
          <a class="logo" href="/" aria-label="GRYSKLL home"><img src="/img/gryscale-skull.png" alt="GRYSKLL" width="39" height="46"></a>
          <nav class="nav" id="nav">${nav}</nav>
          <div class="head-right">
            <a class="btn small" href="${C.links.gryce}">Members</a>
            <button class="menu-btn" aria-expanded="false" aria-controls="nav">Menu</button>
          </div>
        </div>
      </header>`));
    const btn = document.querySelector('.menu-btn'), n = document.getElementById('nav');
    btn.addEventListener('click', () => btn.setAttribute('aria-expanded', String(n.classList.toggle('open'))));
    // Close dropdowns when another opens or on an outside click
    document.addEventListener('click', e => document.querySelectorAll('.nav details[open]').forEach(d => { if (!d.contains(e.target)) d.open = false; }));
  }

  const foot = document.getElementById('site-foot');
  if (foot) {
    const L = C.links;
    foot.replaceWith(el(`
      <div>
        <section class="join band tight">
          <div class="wrap">
            <div>
              <h2>Welcome to the Crewmunity.</h2>
              <p>Connect with The Crew on Patreon. Follow on Bandcamp for every release.</p>
            </div>
            <div class="btn-row">
              <a class="btn solid" href="${L.patreon}">Join on Patreon</a>
              <a class="btn" href="${L.bandcampCrewmunity}">Join on Bandcamp</a>
            </div>
          </div>
        </section>
        <footer class="site-foot">
          <div class="wrap">
            <div class="foot-top">
              <a href="/" aria-label="GRYSKLL home"><img src="/img/gryscale-skull.png" alt="GRYSKLL" width="63" height="74"></a>
              <nav class="socials" aria-label="GRYSKLL elsewhere">${C.socials.map(([n, u]) => `<a href="${u}">${esc(n)}</a>`).join('')}</nav>
            </div>
            <div class="foot-base">
              <span>More than music. It's a movement. · v${esc(C.version)}</span>
              <a class="bk" href="${L.betweenkeys}">Designed Between<b>Keys</b></a>
            </div>
          </div>
        </footer>
      </div>`));
  }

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

  // Links written as store:/product/... point into the Square Online store
  window.storeLink = h => h && h.startsWith('store:') ? C.storeBase + h.slice(6) : h;
  document.querySelectorAll('a[href^="store:"]').forEach(a => { a.href = window.storeLink(a.getAttribute('href')); });

  // Forms that have nowhere to send yet say so instead of pretending
  document.querySelectorAll('form[data-mockup-form]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const n = f.querySelector('.form-note');
    if (n) n.textContent = 'Mockup: this form is not connected yet, so nothing was sent.';
  }));

  fillArt();
})();
