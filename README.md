# gryskll-site

The new GRYSKLL website, replacing Squarespace. Plain HTML, CSS and JavaScript, no build step, served by a Cloudflare Worker.

**Status: ready to review, not live (v0.5.0-mockup).** Every page on the live site has a match here, checked against gryskll.com on December 30, 2026. The preview keeps its mockup banner and stays out of search. `scripts/launch.py` turns it into the live version (DNS-MIGRATION.md).

## Pages

| Address | What it is |
|---|---|
| `/` | Home, copied from the live home page |
| `/mcp/` | McCain Chose Palin, copied from the live /mcp page |
| `/the-gryskll-saga/` | The GRYSKLL Saga and the full catalog |
| `/early/` | Early listening sign-up. Never listed, never in search |
| `/gcu-collabs/` | GCU Collabs, including GRYSKLL Meets Tha Beggas |
| `/arcade/` | GRYSKLL Arcade, drawn from the shared arcade hub (ARCADE.md) |
| `/shop/` | Everything for sale, opening in the Squarespace shop (SHOP.md) |
| `/services/` | Work with the crew (draft list, needs Leadership's yes) |
| `/about/` | The crew |
| `/bettermoves/`, `/gryspace/`, `/gradeskll/` | Crewmunity programs |

Addresses match the Squarespace ones where they existed, so old links keep working.

## Where things live

- `public/css/theme.css`: colors and fonts. Change the look here only.
- `public/js/config.js`: every outside link, the store address, the arcade hub address, the version, and the mockup switch.
- `public/js/site.js`: header and footer for every page.
- `public/data/collectibles.json`: the shop list, written by `tools/shop-import.py` from the live shop.
- `public/data/catalog.json`: every release, newest first, with its cover.
- Artwork still lives on Squarespace's image host. `scripts/pull-art.sh` copies it into `public/img/art/` (run it on your own computer before Squarespace is cancelled), then set `localArt: true` in `js/config.js`.
- `public/_headers`: security settings. `public/_redirects`: old Squarespace addresses.
- `public/kit/`: the shared look (header, nav, footer, Listen button, colors, fonts) that arcade.gryskll.com copies.
- `handoff/arcade/`: retired; kept only as the test stand-in for arcade.gryskll.com. See ARCADE.md.
- `scripts/arcade-redirects.py`: writes the old game addresses into `_redirects` from the arcade's catalog.json.
- `js/config.js`: `GRYSKLL_SITE_VERSION` is the one place the version lives; the footer shows it.
- `tests/site.spec.mjs`: the main pages at phone and desktop size: header, footer, Listen button, no sideways scroll, shop filter, arcade chips and nav from the arcade's list, Decks player, Saga episodes, no script errors.
- `tests/all-pages.spec.mjs`: every page in public/ at phone size: header and footer drawn, no sideways scroll, no script errors.

## Run it

```
npm install
npx playwright install chromium
npm test        # all checks
npx wrangler dev   # local preview
```

## Docs

- SETUP.md: Cloudflare setup, step by step
- DNS-MIGRATION.md: moving gryskll.com off Squarespace without breaking email or gryCE
- SHOP.md: the shop, which stays on Squarespace for now
- ANALYTICS.md: what gets counted, and where
- ARCADE.md: the shared arcade hub

Writing on the site follows the GRYSKLL Master Reference. Credit: Designed BetweenKeys.
