# One arcade hub, many arcades

## The idea

Every game lives in one place, the **arcade hub**. The GRYSKLL Arcade and Tha Beggas House of Traps are two **cabinets**: two views of the same hub, each with its own games, order and colors.

```
arcade hub (its own Cloudflare Worker)
├── catalog.json        every game, and which cabinets show it
├── cabinet.js          draws a cabinet on any website
└── games/<slug>/       one page per game

gryskll.com/arcade/          <div data-arcade="gryskll">         + cabinet.js
thabeggas.com/house-of-traps <div data-arcade="house-of-traps">  + cabinet.js
```

Adding a game to both arcades is one entry in `catalog.json`:

```json
"cabinets": { "gryskll": { "order": 1 }, "house-of-traps": { "order": 2, "featured": true } }
```

## Why it's built this way

- **Two lines on each site.** No copy of any game on either site. Works on Squarespace too, so thabeggas.com doesn't have to move first.
- **Each game has its own page.** Squarespace code blocks crushed full-window games before (Freq Phase), so games never sit inside another site's page.
- **The game knows where you came from.** Play adds `?cab=gryskll` and the game page shows "Back to GRYSKLL Arcade" in that arcade's colors. The back link comes from the catalog, never from the address, so it can't be abused as a redirect.
- **Free.** Static files on a Worker, well inside the free plan.

## Try it in this repo

- `arcade-hub/` is the hub as it would be deployed.
- `public/hub/` is a preview copy (made by `scripts/copy-hub-preview.sh`) so the mockup's Arcade page works before the hub exists.
- `/hub/demo/house-of-traps.html` shows the same catalog as House of Traps.
- Skull Catch is a small sample game living on the hub itself, the way every game will.

## To decide

1. **Where the hub lives.** It serves two brands, so it's suggested at arcade.betweenkeys.org in its own repository (betweenkeys/arcade). It could be arcade.gryskll.com instead, once gryskll.com is on Cloudflare.
2. **Moving the 14 live games** from their Squarespace pages (gryskll.com/castlemania and the rest) into `games/<slug>/` on the hub, with their tiles. The catalog already lists all 14 and links to the current pages until they move.
5. **Which games show in House of Traps.** The catalog's picks (Begga Kung Fu 1 and 2, Castlemania, Dodge Challengers, Ones and Twos, Crate Digger) are a first guess.
3. **Scores and favorites across arcades.** Not built. Could come later with a small Supabase table, free plan.
4. **Whether some games stay on one arcade only.** The catalog already handles that.
