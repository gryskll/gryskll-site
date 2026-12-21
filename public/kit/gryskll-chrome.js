/* GRYSKLL kit v1.1.0: the header, nav, Join the Crewmunity band, footer and the Listen on
   GRYSKLL Decks button, shared by gryskll.com and arcade.gryskll.com.
   The site owns this file (gryskll/gryskll-site, public/kit/). The arcade keeps a copy.

   On every page, right after <body>:
     <div id="site-head"></div>
     <script src="/kit/gryskll-chrome.js"></script>
   and at the end of the page, before </body>:
     <div id="site-foot"></div>

   Settings, as attributes on that script tag (all optional):
     data-site-base="https://www.gryskll.com"  where nav links go. Leave it off on gryskll.com itself.
     data-listen="off"                         no Listen button (game pages, which play their own music)
     data-mockup="true"                        the mint preview banner (site only, until launch)
     data-version="0.3.0"                      shown in the footer. Or leave it off and set
                                               window.GRYSKLL_SITE_VERSION in the site's one version file.

   The header draws the moment this script runs, so put it straight after the placeholder:
   no flash of a missing or different header. */
(function () {
  'use strict';
  var me = document.currentScript || {};
  var opt = function (k) { return me.getAttribute ? me.getAttribute('data-' + k) : null; };
  var base = (opt('site-base') || '').replace(/\/$/, '');
  var ARCADE = 'https://arcade.gryskll.com/';
  var DECKS = 'https://decks.gryskll.com';
  var GRYCE = 'https://gryce.gryskll.com';
  var at = function (p) { return /^https?:/.test(p) ? p : base + p; };

  // The live gryskll.com menu (MCP, Music, Arcade, Shop, Crewmunity, About), plus Services.
  var NAV = [
    { href: '/mcp/', label: 'MCP', chip: true },
    { label: 'Music', items: [['/the-gryskll-saga/', 'The GRYSKLL Saga'], ['/gcu-collabs/', 'GCU Collabs'], ['/shop/music', 'More Music']] },
    { href: ARCADE, label: 'Arcade' },
    { href: '/shop/', label: 'Shop' },
    { label: 'Crewmunity', items: [['https://gryskll.bandcamp.com/crewmunity', 'Bandcamp'], ['/bettermoves/', 'Better Moves'], ['/gryspace/', 'GRYSpace'], ['https://patreon.com/gryskll', 'Patreon']] },
    { href: '/services/', label: 'Services' },
    { href: '/about/', label: 'About' }
  ];
  var SOCIALS = [
    ['Bandcamp', 'https://gryskll.bandcamp.com'],
    ['Patreon', 'https://patreon.com/gryskll'],
    ['Spotify', 'https://open.spotify.com/artist/7JfIuA90IoBJDoJYjxFqz4'],
    ['Instagram', 'https://instagram.com/GRYSKLLthecrew/'],
    ['YouTube', 'https://youtube.com/channel/UCxNcGdHt59aUTElIrbc5a1Q/videos'],
    ['Facebook', 'https://facebook.com/GRYSKLLthecrew'],
    ['Threads', 'https://threads.net/@gryskllthecrew'],
    ['TikTok', 'https://tiktok.com/@gryskllthecrew'],
    ['X', 'https://x.com/GRYSKLL']
  ];
  window.GRYSKLL_KIT = { version: '1.1.0', nav: NAV, socials: SOCIALS, at: at };

  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var make = function (html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };
  var onSite = !base;
  var here = location.pathname;
  var isHere = function (h) { return onSite ? (h !== '/' && here.indexOf(h) === 0) : h === ARCADE && location.origin + '/' === ARCADE; };
  // The skull sits next to this file in kit/, so each site uses its own copy.
  var skull = me.src ? new URL('gryscale-skull.png', me.src).href : '/kit/gryscale-skull.png';

  function drawHead() {
    var head = document.getElementById('site-head');
    if (!head) return;
    var nav = NAV.map(function (n) {
      if (n.items) return '<details><summary>' + esc(n.label) + '</summary><div>' + n.items.map(function (i) { return '<a href="' + esc(at(i[0])) + '">' + esc(i[1]) + '</a>'; }).join('') + '</div></details>';
      return '<a href="' + esc(at(n.href)) + '"' + (n.chip ? ' class="gk-chip"' : '') + (isHere(n.href) ? ' aria-current="page"' : '') + '>' + esc(n.label) + '</a>';
    }).join('');
    head.replaceWith(make(
      '<header class="gk-head" id="site-head">' +
        (opt('mockup') === 'true' ? '<div class="gk-mock">Mockup preview. Nothing here is live yet. Prices and some links are placeholders.</div>' : '') +
        '<div class="gk-wrap">' +
          '<a class="gk-logo" href="' + esc(at('/')) + '" aria-label="GRYSKLL home"><img src="' + esc(skull) + '" alt="GRYSKLL" width="39" height="46"></a>' +
          '<nav class="gk-nav" id="gk-nav">' + nav + '</nav>' +
          '<div class="gk-right">' +
            '<a class="gk-btn gk-small" href="' + GRYCE + '">Members</a>' +
            '<button class="gk-menu" type="button" aria-expanded="false" aria-controls="gk-nav">Menu</button>' +
          '</div>' +
        '</div>' +
      '</header>'));
    var btn = document.querySelector('.gk-menu'), list = document.getElementById('gk-nav');
    btn.addEventListener('click', function () { btn.setAttribute('aria-expanded', String(list.classList.toggle('gk-open'))); });
    document.addEventListener('click', function (e) {
      document.querySelectorAll('.gk-nav details[open]').forEach(function (d) { if (!d.contains(e.target)) d.open = false; });
    });
  }

  function drawFoot() {
    var foot = document.getElementById('site-foot');
    if (!foot) return;
    var v = opt('version') || window.GRYSKLL_SITE_VERSION;
    foot.replaceWith(make(
      '<div>' +
        '<section class="gk-join"><div class="gk-wrap">' +
          '<div><h2>Welcome to the Crewmunity.</h2><p>Connect with The Crew on Patreon. Follow on Bandcamp for every release.</p></div>' +
          '<div class="gk-row"><a class="gk-btn gk-solid" href="https://patreon.com/gryskll">Join on Patreon</a><a class="gk-btn" href="https://gryskll.bandcamp.com/crewmunity">Join on Bandcamp</a></div>' +
        '</div></section>' +
        '<footer class="gk-foot"><div class="gk-wrap">' +
          '<div class="gk-foot-top">' +
            '<a href="' + esc(at('/')) + '" aria-label="GRYSKLL home"><img src="' + esc(skull) + '" alt="GRYSKLL" width="63" height="74"></a>' +
            '<nav class="gk-socials" aria-label="GRYSKLL elsewhere">' + SOCIALS.map(function (s) { return '<a href="' + esc(s[1]) + '">' + esc(s[0]) + '</a>'; }).join('') + '</nav>' +
          '</div>' +
          '<div class="gk-foot-base"><span>More than music. It\'s a movement.' + (v ? ' · v' + esc(v) : '') + '</span>' +
            '<a class="gk-bk" href="https://betweenkeys.org">Designed Between<b>Keys</b></a></div>' +
        '</div></footer>' +
      '</div>'));
  }

  // Listen on GRYSKLL Decks, the same button as the live site: opens the small player window,
  // or brings back the one already open without restarting the song.
  function drawListen() {
    if (opt('listen') === 'off' || document.getElementById('wgry-listen')) return;
    var btn = make('<button id="wgry-listen" type="button" aria-label="Listen on GRYSKLL Decks"><img src="' + DECKS + '/img/decks-logo.png" alt=""><span>Listen on GRYSKLL Decks</span></button>');
    document.body.appendChild(btn);
    var label = btn.querySelector('span');
    var SKINS = /^(redskll|grydient|atd|atdwhite)$/;
    var wear = function (skin) {
      if (!SKINS.test(skin)) return;
      btn.setAttribute('data-skin', skin);
      try { localStorage.setItem('gryskllDecksSkin', skin); } catch (e) {}
    };
    try { wear(localStorage.getItem('gryskllDecksSkin') || 'redskll'); } catch (e) { wear('redskll'); }
    btn.addEventListener('click', function () { window.GRYSKLL_openDecks(); });
    addEventListener('message', function (e) {
      if (e.origin !== DECKS || !e.data) return;
      if (typeof e.data.wgryDecksSkin === 'string') wear(e.data.wgryDecksSkin);
      if (!e.data.wgryDecks) return;
      if (e.data.wgryDecks.skin) wear(e.data.wgryDecks.skin);
      var on = !!e.data.wgryDecks.playing;
      btn.classList.toggle('on', on);
      label.textContent = on ? 'Back to the player' : 'Listen on GRYSKLL Decks';
    });
  }
  window.GRYSKLL_openDecks = function () {
    var w = window.open('', 'wgryDecks', 'popup,width=440,height=300');
    if (!w) { location.href = DECKS + '/'; return; }
    try { if (w.location.href === 'about:blank') w.location.href = DECKS + '/?mini'; } catch (e) { /* already on GRYSKLL Decks */ }
    w.focus();
  };

  drawHead();
  var rest = function () { drawFoot(); drawListen(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', rest); else rest();
})();
