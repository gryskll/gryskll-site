> **Retired Dec 20, 2026.** The arcade now has its own copy of everything here, and the kit is copied from `public/kit/`. This folder is kept only as the test stand-in for arcade.gryskll.com.

# For gryskll/gryskll-arcade: what to copy from the site

The arcade at arcade.gryskll.com owns its games, its list of games and the cabinet. The site owns the shared look. Nothing here is loaded from the site at run time: the arcade keeps its own copies, so a slow or broken site can never break the arcade.

## 1. The shared look (copy from gryskll-site `public/kit/`)

Copy all four into the arcade's `public/kit/`, and replace them whenever the version line at the top of `gryskll.css` or `gryskll-chrome.js` changes (today: kit v1.0.0).

| File | What it is |
|---|---|
| `kit/gryskll.css` | Colors, fonts, spacing, header, nav, Join the Crewmunity band, footer, buttons, Listen button. Every class starts `gk-`, every variable `--gk-`, so nothing clashes with a game. |
| `kit/gryskll-chrome.js` | Draws the header, nav, band, footer and Listen button. Nav links go back to gryskll.com; Arcade goes to arcade.gryskll.com. |
| `kit/gryscale-skull.png` | The skull in the header and footer. |
| `kit/fonts.html` | The font lines to paste into each page's `<head>` (not served, just copied). |

Values, for anything the arcade draws itself: red `#8F0707`, deep red `#6E0505`, MCP chip red `#C4161C`, Frosted Mint `#C2E9FF`, black `#000000` (header and footer), navy `#0B0A1A`, ink `#141225`, cream `#F3F1EA`, muted text `#B9B6CC`. Fonts: Space Grotesk (headings and text), Courier Prime (bracket titles), Archivo expanded 125% (wide titles), Press Start 2P (pixel), Inter and Archivo Black (GRYSKLL Decks look). Header height 70px, content width 1180px, side padding 24px.

### On every arcade page

```html
<head>
  ...the lines from kit/fonts.html...
  <link rel="stylesheet" href="/kit/gryskll.css">
</head>
<body>
<div id="site-head"></div>
<script src="/kit/gryskll-chrome.js" data-site-base="https://www.gryskll.com"></script>
  ...the page...
<div id="site-foot"></div>
</body>
```

On game pages add `data-listen="off"` to that script tag: the games play their own music, so the Listen on GRYSKLL Decks button stays off there. Keep the script straight after the placeholder, not at the end of the page and not `defer`: the header draws before the rest of the page, so there's no flash of a missing or different header.

A game that needs the whole screen can leave out `<div id="site-foot"></div>`, or both placeholders, and link back with its own button.

## 2. The list of games: `catalog.json` at arcade.gryskll.com/catalog.json

Start from `handoff/arcade/catalog.json`. It has the 14 games on the live gryskll.com/arcade page, in that page's order. Fields the site reads, per game:

| Field | Needed | What |
|---|---|---|
| `slug` | yes | folder name, `castlemania` |
| `title` | yes | as shown, `CastleMania` |
| `url` | yes | where it's played today: its gryskll.com page, then `https://arcade.gryskll.com/<slug>/` once moved |
| `status` | yes | `live` or `coming` |
| `cabinets` | yes | which arcades show it and where: `{"gryskll": {"order": 1}, "house-of-traps": {"order": 3}}` |
| `oldPath` | yes | its gryskll.com address, `/castlemania`. Redirects are made from this. |
| `thumb` | for tiles | tile image, relative to catalog.json (`tiles/castlemania.webp`) or a full address |
| `blurb` | for tiles | one line |
| `new` | no | `true` shows NEW |
| `color` | no | the chip color on the gryskll.com home page |
| `age` | no | `21+` |

Two tiles still point at Squarespace's image host (Return to Sender, DYOR). Swap them for files in `tiles/` before Squarespace goes.

## 3. The cabinet: `cabinet.js` at arcade.gryskll.com/cabinet.js

Copy `handoff/arcade/cabinet.js` and `handoff/arcade/tiles/` to the arcade's `public/`. gryskll.com's Arcade page and thabeggas.com both show a cabinet with:

```html
<div id="arcade" data-arcade="gryskll"></div>   <!-- or "house-of-traps" -->
<script src="https://arcade.gryskll.com/cabinet.js"></script>
```

House of Traps has no games in it yet: add `"house-of-traps": {"order": n}` to each game Tha Beggas pick.

## 4. Headers the arcade needs (its `public/_headers`)

```
/catalog.json
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=300
/cabinet.js
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=300
```

`*` is safe here: both files are public and hold nothing private. The cabinet itself only draws on the sites listed in each cabinet's `allow`.

## 5. Old addresses

When a game moves, its old gryskll.com address sends people to the new one. While gryskll.com is on Squarespace, that's a line in Squarespace's URL Mappings (Shaah adds them); after the move to Cloudflare it's a line in gryskll-site's `public/_redirects`. The full list is in gryskll-site `ARCADE.md`.
