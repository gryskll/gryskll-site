// Site settings in one place. Change a link here and every page picks it up.
// Anything in [brackets] is a placeholder waiting on its value.
window.GRYSKLL = {
  version: '0.1.0-mockup',
  mockup: true, // shows the yellow "mockup" banner on every page. Set to false at launch.

  // The Square Online store. Free plan address until (and unless) a paid Square plan
  // lets shop.gryskll.com point there. Product links in data/collectibles.json build on this.
  storeBase: 'https://gryskll.square.site',

  // Central arcade. The hub serves catalog.json, cabinet.js and every game.
  // While the hub doesn't exist yet, the arcade page falls back to the preview copy in /hub/
  // (made by scripts/copy-hub-preview.sh). Delete public/hub/ once the hub is live.
  arcadeHub: 'https://arcade.betweenkeys.org',
  arcadeFallback: '/hub/catalog.json',

  links: {
    gryce: 'https://gryce.gryskll.com',
    patreon: 'https://patreon.com/gryskll',
    bandcamp: 'https://gryskll.bandcamp.com',
    instagram: 'https://instagram.com/gryskllthecrew',
    youtube: 'https://youtube.gryskll.com',
    discord: '[Discord invite link]',
    thabeggas: 'https://thabeggas.com',
    betweenkeys: 'https://betweenkeys.org',
    bookingEmail: '[booking email]'
  },

  nav: [
    { href: '/music/', label: 'Music' },
    { href: '/crew/', label: 'Crew' },
    { href: '/shop/', label: 'Shop' },
    { href: '/services/', label: 'Services' },
    { href: '/arcade/', label: 'Arcade' }
  ]
};
