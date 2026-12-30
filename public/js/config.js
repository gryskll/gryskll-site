// Site settings in one place. Change a link here and every page picks it up.
// Anything in [brackets] is a placeholder waiting on its value.
// The one place the site's version lives. The footer shows it (kit/gryskll-chrome.js reads it).
window.GRYSKLL_SITE_VERSION = '0.5.0-mockup';

window.GRYSKLL = {
  version: window.GRYSKLL_SITE_VERSION,
  mockup: true, // the mint "mockup" banner is data-mockup on each page's kit script; remove it at launch.

  // Artwork. Each piece loads from public/img/art/ when the site has its own copy, and falls
  // back to Squarespace's image host when it doesn't yet. Once every piece is copied in
  // (scripts/pull-art.sh, or by hand), set localArt to true to stop using Squarespace at all.
  localArt: false,
  artBase: 'https://images.squarespace-cdn.com/content/v1/616f2871c498bc464cb4170d/',

  // The shop. It stays on Squarespace for now (SHOP.md). Until the switch that's www.gryskll.com;
  // scripts/launch.py changes it to https://shop.gryskll.com. No slash at the end.
  storeBase: 'https://www.gryskll.com',

  // Analytics (ANALYTICS.md). An empty id is off. Cloudflare's counter uses no cookies and always runs;
  // the Google and Meta tags wait for a yes on the cookie bar, as on the live site.
  analytics: {
    cloudflare: '',               // Web Analytics token, from Cloudflare
    ga4: '',                      // Google Analytics 4, G-XXXXXXXXXX
    googleAds: 'AW-16693305187',  // already on the live site
    metaPixel: '3450311228596713' // already on the live site
  },

  // Tip links live in kit/gryskll-chrome.js (TIPS), shared by the site, Decks and the arcade.

  // The arcade and its list of games live at arcade.gryskll.com (gryskll/gryskll-arcade).
  arcade: 'https://arcade.gryskll.com/',
  decks: 'https://decks.gryskll.com/',

  links: {
    gryce: 'https://gryce.gryskll.com',
    patreon: 'https://patreon.com/gryskll',
    bandcamp: 'https://gryskll.bandcamp.com',
    bandcampCrewmunity: 'https://gryskll.bandcamp.com/crewmunity',
    betweenkeys: 'https://betweenkeys.org',
    bookingEmail: '[booking email]'
  },

  // The menu, footer links and socials are in kit/gryskll-chrome.js, shared with the arcade.
};
