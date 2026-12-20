// Site settings in one place. Change a link here and every page picks it up.
// Anything in [brackets] is a placeholder waiting on its value.
window.GRYSKLL = {
  version: '0.2.0-mockup',
  mockup: true, // shows the mint "mockup" banner on every page. Set to false at launch.

  // Artwork. Each piece loads from public/img/art/ when the site has its own copy, and falls
  // back to Squarespace's image host when it doesn't yet. Once every piece is copied in
  // (scripts/pull-art.sh, or by hand), set localArt to true to stop using Squarespace at all.
  localArt: false,
  artBase: 'https://images.squarespace-cdn.com/content/v1/616f2871c498bc464cb4170d/',

  // The Square Online store. Free plan address until a paid plan lets shop.gryskll.com point there.
  storeBase: 'https://gryskll.square.site',

  // Square Payment Links for Push the Project tips (no monthly fee). [create in Square Dashboard]
  tips: { 10: '[Square payment link $10]', 25: '[Square payment link $25]', 50: '[Square payment link $50]', 150: '[Square payment link $150]', custom: '[Square payment link, custom amount]' },

  // Central arcade. While the hub isn't live, the arcade falls back to the preview copy in /hub/.
  arcadeHub: 'https://arcade.betweenkeys.org',
  arcadeFallback: '/hub/catalog.json',

  links: {
    gryce: 'https://gryce.gryskll.com',
    patreon: 'https://patreon.com/gryskll',
    bandcamp: 'https://gryskll.bandcamp.com',
    bandcampCrewmunity: 'https://gryskll.bandcamp.com/crewmunity',
    betweenkeys: 'https://betweenkeys.org',
    bookingEmail: '[booking email]'
  },

  socials: [
    ['Bandcamp', 'https://gryskll.bandcamp.com'],
    ['Patreon', 'https://patreon.com/gryskll'],
    ['Spotify', 'https://open.spotify.com/artist/7JfIuA90IoBJDoJYjxFqz4'],
    ['Instagram', 'https://instagram.com/GRYSKLLthecrew/'],
    ['YouTube', 'https://youtube.com/channel/UCxNcGdHt59aUTElIrbc5a1Q/videos'],
    ['Facebook', 'https://facebook.com/GRYSKLLthecrew'],
    ['Threads', 'https://threads.net/@gryskllthecrew'],
    ['TikTok', 'https://tiktok.com/@gryskllthecrew'],
    ['X', 'https://x.com/GRYSKLL']
  ],

  // Same menu as the live site, plus Services.
  nav: [
    { href: '/mcp/', label: 'MCP', chip: true },
    { label: 'Music', items: [['/the-gryskll-saga/', 'The GRYSKLL Saga'], ['/gcu-collabs/', 'GCU Collabs'], ['https://gryskll.bandcamp.com', 'More Music']] },
    { href: '/arcade/', label: 'Arcade' },
    { href: '/shop/', label: 'Shop' },
    { label: 'Crewmunity', items: [['https://gryskll.bandcamp.com/crewmunity', 'Bandcamp'], ['/bettermoves/', 'Better Moves'], ['/gryspace/', 'GRYSpace'], ['/gradeskll/', 'GradeSKLL'], ['https://patreon.com/gryskll', 'Patreon']] },
    { href: '/services/', label: 'Services' },
    { href: '/about/', label: 'About' }
  ]
};
