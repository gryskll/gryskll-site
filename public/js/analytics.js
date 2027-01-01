// Analytics (ANALYTICS.md). Loaded by site.js on every page. Ids live in config.js; an empty one is off.
// Cloudflare's counter uses no cookies, so it always runs. Google and Meta wait for a yes on the cookie bar.
(function () {
  const A = (window.GRYSKLL || {}).analytics || {};
  const live = !window.GRYSKLL.mockup;       // nothing is counted on the preview
  const KEY = 'gryskllCookies';
  const get = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const put = v => { try { localStorage.setItem(KEY, v); } catch (e) {} };
  const add = (src, more) => document.head.append(Object.assign(document.createElement('script'), { src, async: true }, more || {}));
  let on = false;
  const queue = [];
  // One place sends every event. Names and details never include what somebody typed.
  const track = window.GRYSKLL_track = (name, info) => {
    if (!on) { if (queue.length < 40) queue.push([name, info]); return; }
    if (window.gtag) window.gtag('event', name, info || {});
    if (window.fbq) window.fbq('trackCustom', name, info || {});
  };
  function start() {
    if (on || !live) return;
    on = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    const g = A.ga4 || A.googleAds;
    if (g) { window.gtag('js', new Date()); if (A.ga4) window.gtag('config', A.ga4); if (A.googleAds) window.gtag('config', A.googleAds); add('https://www.googletagmanager.com/gtag/js?id=' + g); }
    if (A.metaPixel) {
      const f = window.fbq = function () { f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments); };
      f.push = f; f.loaded = true; f.version = '2.0'; f.queue = []; window._fbq = f;
      add('https://connect.facebook.net/en_US/fbevents.js');
      f('init', A.metaPixel); f('track', 'PageView');
    }
    queue.splice(0).forEach(q => track(q[0], q[1]));
  }
  if (live && A.cloudflare) { const s = document.createElement('script'); s.defer = true; s.src = 'https://static.cloudflareinsights.com/beacon.min.js'; s.dataset.cfBeacon = JSON.stringify({ token: A.cloudflare }); document.head.append(s); }

  // What gets counted: taps on the things the campaign cares about.
  const PLACES = [['shop', /\/shop\/(p|merch|music)|\/shop$/], ['decks', /decks\.gryskll\.com/], ['arcade', /arcade\.gryskll\.com/], ['patreon', /patreon\.com/], ['bandcamp', /bandcamp\.com/], ['tip', /square\.link/], ['stream', /song\.link|album\.link|spotify\.com|music\.apple|music\.amazon|tidal\.com/], ['youtube', /youtube\.com|youtu\.be/], ['social', /instagram|threads|tiktok|facebook|x\.com|linktr\.ee/]];
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]'), b = e.target.closest('button');
    if (a) { const h = a.href, p = PLACES.find(x => x[1].test(h)); if (/#study$/.test(h)) track('listening_lab_tap'); if (p) track(p[0] + '_tap', { link: h.split('?')[0].slice(0, 100), page: location.pathname }); if (a.dataset.yt) track('video_play', { video: a.dataset.yt }); }
    if (b && b.id === 'wgry-listen') track('decks_tap', { link: 'listen button', page: location.pathname });
    if (b && b.dataset.go) track('early_choice', { choice: b.dataset.go });
  }, true);
  document.addEventListener('play', e => { if (e.target.tagName === 'AUDIO') track('episode_play', { page: location.pathname }); }, true);
  const early = document.getElementById('mcpe');
  if (early) new MutationObserver(() => ['done', 'labdone'].forEach(k => { const s = early.querySelector('[data-s="' + k + '"]'); if (s && !s.hidden && !s.dataset.sent) { s.dataset.sent = 1; track('early_signup', { choice: k === 'done' ? 'now' : 'lab' }); } })).observe(early, { subtree: true, attributes: true, attributeFilter: ['hidden'] });
  if (document.title.indexOf('404') > -1 || document.querySelector('[data-404]')) track('page_not_found', { page: location.pathname });

  // The cookie bar. No is as easy as yes, and the answer can be changed from the footer.
  const tags = A.ga4 || A.googleAds || A.metaPixel;
  function ask() {
    if (document.getElementById('gk-cookies')) return;
    const d = document.createElement('div'); d.id = 'gk-cookies'; d.setAttribute('role', 'region'); d.setAttribute('aria-label', 'Cookies');
    d.innerHTML = '<p>Can we use Google and Meta cookies to see how people find GRYSKLL? <a href="/privacy/">Privacy</a></p><div><button type="button" data-c="no">No thanks</button><button type="button" data-c="yes">Yes</button></div>';
    d.addEventListener('click', e => { const c = e.target.dataset.c; if (!c) return; put(c); d.remove(); if (c === 'yes') start(); });
    document.body.append(d);
  }
  if (tags) {
    const base = document.querySelector('.gk-foot-base');
    if (base) { const b = document.createElement('button'); b.type = 'button'; b.className = 'gk-cookie-set'; b.textContent = 'Cookie choices'; b.addEventListener('click', ask); base.append(b); }
    if (get() === 'yes') start(); else if (!get()) ask();
  }
})();
