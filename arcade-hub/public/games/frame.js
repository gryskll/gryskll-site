/* The bar at the top of every game page.
 * It reads ?cab= from the address, looks that arcade up in catalog.json, and shows
 * "Back to <arcade>" linking to that arcade's own page. The link always comes from the
 * catalog, never from the address, so nobody can turn a game page into a redirect.
 * It also tints the page with that arcade's colors.
 */
(async function () {
  const bar = document.getElementById('arcade-bar');
  const cab = new URLSearchParams(location.search).get('cab') || 'gryskll';
  let cat = null;
  try { cat = await (await fetch('../../catalog.json', { cache: 'no-cache' })).json(); } catch (e) { /* bar falls back to a plain link */ }
  const info = cat && cat.cabinets && cat.cabinets[cab];
  const t = (info && info.theme) || {};
  for (const k of ['bg', 'panel', 'text', 'muted', 'accent', 'accent2']) if (t[k]) document.documentElement.style.setProperty('--' + k, t[k]);
  if (!bar) return;
  const a = document.createElement('a');
  a.href = info ? info.site : '../../';
  // If the player came from one of this arcade's own sites, send them back to that exact page.
  try {
    const ref = new URL(document.referrer);
    if (info && (ref.origin === location.origin || (info.allow || []).includes(ref.hostname))) a.href = ref.href;
  } catch (e) { /* no referrer */ }
  a.textContent = '← Back to ' + (info ? info.name : 'the arcade');
  bar.append(a);
})();
