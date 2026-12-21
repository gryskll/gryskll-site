/* GRYSKLL kit v1.2.0: the header, nav, Join the Crewmunity band, footer and the Listen on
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
  // Tips: Square Payment Links, one per amount. A link left empty hides that button, and with no
  // links at all the tip row never shows. CASHTAG shows under them once it's a Cash App for Business account.
  var TIPS = [
    { label: '$5', url: 'https://square.link/u/oT7hzyC1' },
    { label: '$10', url: 'https://square.link/u/da5FxXz7' },
    { label: '$25', url: 'https://square.link/u/gGXsBEdi' },
    { label: 'Other amount', url: 'https://square.link/u/1nro7Np4' }
  ];
  var CASHTAG = '';
  // What tips go toward right now. One line, changed here when the project changes.
  var PUSHING = 'Right now that\'s getting McCain Chose Palin heard.';

  window.GRYSKLL_KIT = { version: '1.2.0', nav: NAV, socials: SOCIALS, at: at, tips: TIPS, cashtag: CASHTAG, pushing: PUSHING };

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


  /* Proceeds Push Projects: share first, tip second, only at the end of something.
     Put <div data-gk-push></div> where a page, episode, song or game ends. Options as attributes:
       data-share-title, data-share-text   what the share sheet says (default: the page title)
       data-share-url                      what gets shared (default: this page)
       data-tip="off"                      share only, never a tip line (kids' games, GradeSKLL)
     The tip line shows at most once per visit to this site, and Not now hides it for 30 days.
     Sites are separate to the browser, so the site, Decks and the arcade each keep their own count. */
  var TIP_SEEN = 'gryskllTipShown', TIP_SNOOZE = 'gryskllTipSnooze';
  var store = function (kind, k, v) { try { var s = window[kind]; if (v === undefined) return s.getItem(k); s.setItem(k, v); } catch (e) { return null; } };
  function tipAllowed() {
    if (!TIPS.some(function (t) { return t.url; })) return false;
    if (store('sessionStorage', TIP_SEEN)) return false;
    var until = +store('localStorage', TIP_SNOOZE) || 0;
    return Date.now() > until;
  }
  function drawPush(el) {
    if (el.getAttribute('data-gk-drawn')) return;
    el.setAttribute('data-gk-drawn', '1');
    var title = el.getAttribute('data-share-title') || document.title.split(' · ')[0];
    var text = el.getAttribute('data-share-text') || '';
    var url = el.getAttribute('data-share-url') || location.href.split('#')[0];
    var tip = el.getAttribute('data-tip') !== 'off' && tipAllowed();
    if (tip) store('sessionStorage', TIP_SEEN, '1');
    el.classList.add('gk-push');
    el.innerHTML =
      '<div class="gk-push-share"><p class="gk-push-k">Pass it on</p>' +
      '<button class="gk-btn gk-small" type="button" data-gk-share>Share</button><span class="gk-push-note" aria-live="polite"></span></div>' +
      (tip ? '<div class="gk-push-tip"><p class="gk-push-k">Proceeds Push Projects</p>' +
        '<p>Every song and game here is made by volunteers. Tips push the next project. ' + esc(PUSHING) + '</p>' +
        '<div class="gk-row">' + TIPS.filter(function (t) { return t.url; }).map(function (t) { return '<a class="gk-btn gk-small gk-solid" href="' + esc(t.url) + '" target="_blank" rel="noopener">Tip ' + esc(t.label) + '</a>'; }).join('') + '</div>' +
        (CASHTAG ? '<p class="gk-push-cash">or Cash App ' + esc(CASHTAG) + '</p>' : '') +
        '<button class="gk-push-later" type="button" data-gk-later>Not now</button></div>' : '');
    var note = el.querySelector('.gk-push-note');
    el.querySelector('[data-gk-share]').addEventListener('click', function () {
      var data = { title: title, text: text, url: url };
      if (navigator.share) { navigator.share(data).catch(function () {}); return; }
      var done = function () { note.textContent = 'Link copied'; };
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, function () { note.textContent = url; });
      else note.textContent = url;
    });
    var later = el.querySelector('[data-gk-later]');
    if (later) later.addEventListener('click', function () {
      store('localStorage', TIP_SNOOZE, String(Date.now() + 30 * 864e5));
      var t = el.querySelector('.gk-push-tip'); t.innerHTML = '<p class="gk-push-k">Got it</p><p>No more tip reminders on this device for 30 days.</p>';
    });
  }
  window.GRYSKLL_push = drawPush;

  drawHead();
  var rest = function () { drawFoot(); drawListen(); document.querySelectorAll('[data-gk-push]').forEach(drawPush); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', rest); else rest();
})();
