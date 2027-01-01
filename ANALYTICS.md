# Analytics

`public/js/analytics.js` runs on every page. Ids live in `public/js/config.js`. Nothing is counted on the preview.

| What | Needs a yes to cookies | Status |
|---|---|---|
| Cloudflare Web Analytics: visits, pages, where people came from, country, device, speed | No | Needs its token |
| Google Analytics 4: the same, plus everything in the list below | Yes | Needs a G- id |
| Google Ads tag AW-16693305187 | Yes | Carried over from the live site |
| Meta Pixel 3450311228596713 | Yes | Carried over from the live site |

## What gets counted

early_choice and early_signup (now or lab, never a name or email), listening_lab_tap, shop_tap, decks_tap, arcade_tap, patreon_tap, bandcamp_tap, tip_tap, stream_tap, youtube_tap, social_tap, video_play, episode_play, page_not_found.

People who say no to cookies are missing from Google and Meta, so use the Google Form for the true sign-up count, Squarespace for sales, Decks for plays, and DropCue for early listens.

## Links that say where people came from

Add these to links in posts and emails: `?utm_source=instagram&utm_medium=social&utm_campaign=mcp`. Use patreon, bandcamp, email, threads or decks as the source.

The privacy page names Google Analytics, the Meta Pixel and Squarespace. Add Cloudflare to it before launch.
