# The GRYSKLL Arcade

**Retired here (Dec 20, 2026):** the `arcade-hub/` folder and the `public/hub/` preview are gone from this repo for good. The arcade, its games, `catalog.json` and `cabinet.js` live only in gryskll/gryskll-arcade. `handoff/arcade/` is kept only as the test stand-in for arcade.gryskll.com (tests/site.spec.mjs); the arcade does not copy from it any more.

Settled Dec 20, 2026: the arcade lives at **arcade.gryskll.com**, in **gryskll/gryskll-arcade** (Cloudflare Pages project `gryskll-arcade`). It owns the games (one folder each, `/<game-slug>/`), the one list of games (`catalog.json`), the cabinet (`cabinet.js`) and the play stats. This repo builds no games and keeps no list of its own.

What this site does:

- **Nav:** Arcade goes to `https://arcade.gryskll.com/` (kit/gryskll-chrome.js).
- **Home page:** the cabinet teaser's chips read arcade.gryskll.com/catalog.json (js/arcade.js). If the list can't be reached, the chips copied from the live home page stay.
- **/arcade:** redirects to arcade.gryskll.com, which has its own front page since Dec 20, 2026 (302 while this is a mockup, 301 at launch): one front page, one list, nothing to keep in step.
- **The shared look:** public/kit/. What the arcade copies, the catalog fields and the headers it needs are in `handoff/arcade/README.md`.

## Old game addresses

Every game page on gryskll.com today (from the live sitemap, Dec 20, 2026). Each one gets a redirect to `https://arcade.gryskll.com/<slug>/` when that game moves.

**On the live /arcade page (14):**

| Old address | Game |
|---|---|
| /castlemania | CastleMania |
| /the-beauty | The Beauty |
| /dodge-challengers | Dodge Challengers |
| /the-1520-collection | The 1520 Collection |
| /root-and-rhyme | Root & Rhyme |
| /acapulco-goals | Acapulco Goals |
| /ones-and-twos | Ones and Twos |
| /stack-or-melt | Stack or Melt |
| /begga-kung-fu-1 | Begga Kung Fu |
| /begga-kung-fu-2 | Begga Kung Fu 2 |
| /return-to-sender | Return to Sender |
| /crate-digger | Crate Digger |
| /second-look | Second Look |
| /dyor | DYOR |

**Live but not on the /arcade page (12), each waiting on Shaah: move, redirect to another game, or drop:**

/castlemania2 (CastleMania v2), /castlemania2025 (CastleMania 2025), /castlemania-1 and /castlemania-2 (CastleMania; their page titles name the game it's a tribute to, which should come out), /bloom-and-seek (Bloom & Seek), /pioneer-pack, /back-to-school-jam and /crate-queens (inside The 1520 Collection), /freq-phase (Freq Phase), /dodge-challengers-2 (page title "McCain Game"; Dodge Challengers 2 is already at arcade.gryskll.com/dodge-challengers-2/), /arcadev1 (an older arcade page), /arcade-feedback (a contact form).

While gryskll.com is on Squarespace, each redirect is one line in Squarespace's URL Mappings setting, for example:

```
/castlemania -> https://arcade.gryskll.com/castlemania/ 301
```

After gryskll.com moves to Cloudflare, the same lines go in `public/_redirects`.

## Redirects

`python3 scripts/arcade-redirects.py` rewrites the arcade block at the end of `public/_redirects` from https://arcade.gryskll.com/catalog.json: every live game with an `oldPath`, plus /arcade, goes to arcade.gryskll.com with a 301. Run it whenever the arcade's list changes, then open a pull request. Games the catalog doesn't list with an `oldPath` yet sit in their own short block just above, by hand.

## Moved (Dec 20, 2026)

19 game folders are live at arcade.gryskll.com, and their old addresses redirect there in `public/_redirects`. Still on Squarespace, waiting on Shaah: /castlemania-1, /castlemania-2, /castlemania2, /castlemania2025, /freq-phase, /arcadev1, /arcade-feedback.
