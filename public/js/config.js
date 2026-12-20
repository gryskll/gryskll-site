// Site settings in one place. Change a link here and every page picks it up.
// Anything in [brackets] is a placeholder waiting on its value.
window.GRYSKLL = {
  version: '0.3.0-mockup',
  mockup: true, // the mint "mockup" banner is data-mockup on each page's kit script; remove it at launch.

  // Artwork. Each piece loads from public/img/art/ when the site has its own copy, and falls
  // back to Squarespace's image host when it doesn't yet. Once every piece is copied in
  // (scripts/pull-art.sh, or by hand), set localArt to true to stop using Squarespace at all.
  localArt: false,
  artBase: 'https://images.squarespace-cdn.com/content/v1/616f2871c498bc464cb4170d/',

  // The Square Online store. Free plan address until a paid plan lets shop.gryskll.com point there.
  storeBase: 'https://gryskll.square.site',

  // Square Payment Links for Push the Project tips (no monthly fee). [create in Square Dashboard]
  tips: { 10: '[Square payment link $10]', 25: '[Square payment link $25]', 50: '[Square payment link $50]', 150: '[Square payment link $150]', custom: '[Square payment link, custom amount]' },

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
