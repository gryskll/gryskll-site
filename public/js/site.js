// Builds the header and footer on every page, so they're written once.
// Pages only need <div id="site-head"></div> and <div id="site-foot"></div>.
(function () {
  const C = window.GRYSKLL;
  const here = location.pathname.replace(/index\.html$/, '');

  function el(html) { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; }
  function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

  // Header
  const head = document.getElementById('site-head');
  if (head) {
    const links = C.nav.map(n =>
      `<a href="${n.href}"${here.startsWith(n.href) ? ' aria-current="page"' : ''}>${esc(n.label)}</a>`).join('');
    head.replaceWith(el(`
      <header class="site-head">
        ${C.mockup ? '<div class="mock-banner">Mockup preview. Nothing here is live yet, and prices and links are placeholders.</div>' : ''}
        <div class="wrap">
          <a class="logo" href="/" aria-label="GRYSKLL home">
            <img src="/img/skull.png" alt="" width="27" height="38"><span>GRYSKLL</span>
          </a>
          <button class="menu-btn" aria-expanded="false" aria-controls="nav">Menu</button>
          <nav class="nav" id="nav">
            ${links}
            <a class="btn small green" href="${C.links.gryce}">Members</a>
          </nav>
        </div>
      </header>`));
    const btn = document.querySelector('.menu-btn');
    const nav = document.getElementById('nav');
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
  }

  // Footer
  const foot = document.getElementById('site-foot');
  if (foot) {
    const L = C.links;
    foot.replaceWith(el(`
      <footer class="site-foot">
        <div class="wrap">
          <div class="foot-grid">
            <div>
              <img src="/img/wordmark.png" alt="GRYSKLL" style="width:180px;background:var(--bone);padding:10px 14px;border-radius:12px;margin-bottom:14px">
              <p class="muted" style="max-width:320px">Hip Hop &amp; Creative Wellbeing. More than music. It's a movement.</p>
            </div>
            <div>
              <h4>Listen</h4>
              <a href="${L.bandcamp}">Bandcamp</a>
              <a href="${L.youtube}">YouTube</a>
              <a href="/music/">The GRYSKLL Saga</a>
              <a href="/listening-study/">MCP Listening Study</a>
            </div>
            <div>
              <h4>Programs</h4>
              <a href="/bettermoves/">Better Moves</a>
              <a href="/gryspace/">GRYSpace</a>
              <a href="/gradeskll/">GradeSKLL</a>
              <a href="/gryskll-meets-tha-beggas/">GRYSKLL Meets Tha Beggas</a>
            </div>
            <div>
              <h4>Join in</h4>
              <a href="${L.patreon}">Patreon</a>
              <a href="${L.instagram}">Instagram</a>
              <a href="/services/">Work with us</a>
              <a href="${L.gryce}">Members (gryCE)</a>
            </div>
          </div>
          <div class="foot-base">
            <span>© ${new Date().getFullYear()} GRYSKLL · v${esc(C.version)}</span>
            <a class="bk" href="${L.betweenkeys}">Designed Between<b>Keys</b></a>
          </div>
        </div>
      </footer>`));
  }
})();
