# gryskll-site

The new GRYSKLL website, replacing Squarespace. Plain HTML, CSS and JavaScript, no build step, served by a Cloudflare Worker.

**Status: mockup (v0.1.0-mockup).** Every page shows a yellow mockup banner, search engines are kept out, and anything in [brackets] is a placeholder. Nothing points at gryskll.com yet.

## Pages

| Address | What it is |
|---|---|
| `/` | Home |
| `/music/` | The GRYSKLL Saga and recent releases |
| `/crew/` | All 16 members |
| `/shop/` | Collectibles, linking into the Square Online store (SHOP.md) |
| `/services/` | Work with the crew, with an inquiry form (draft list, needs Leadership's yes) |
| `/arcade/` | GRYSKLL Arcade, drawn from the shared arcade hub (ARCADE.md) |
| `/bettermoves/`, `/gryspace/`, `/gradeskll/`, `/gryskll-meets-tha-beggas/`, `/listening-study/` | Programs |

Addresses match the Squarespace ones where they existed, so old links keep working.

## Where things live

- `public/css/theme.css`: colors and fonts. Change the look here only.
- `public/js/config.js`: every outside link, the store address, the arcade hub address, the version, and the mockup switch.
- `public/js/site.js`: header and footer for every page.
- `public/data/collectibles.json`: the shop list. Yani or anyone can edit it without touching code.
- `public/_headers`: security settings. `public/_redirects`: old Squarespace addresses.
- `arcade-hub/`: the shared arcade, ready to move to its own repository.
- `tests/site.spec.mjs`: clicks through every page at phone and desktop size.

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
- SHOP.md: Square Online and the shop page
- ARCADE.md: the shared arcade hub

Writing on the site follows the GRYSKLL Master Reference. Credit: Designed BetweenKeys.
