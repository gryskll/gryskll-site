# Importing pages from the live Squarespace site

How the pages carried over from gryskll.com were built (Dec 20, 2026). Re-run if a live page changes before launch.

1. Download every page in the live sitemap into `live/html/` (one file per address, `/` replaced by `__`).
2. `python3 -I extract.py live/html live/json` reads each page's sections and blocks, in phone reading order.
3. Images: every `images.squarespace-cdn.com` picture the pages use is saved as webp in `public/img/live/`, listed in `live/img-map.json`.
4. `python3 -I build_pages.py live public` writes the pages. `pages.py` says which live pages are games (they belong to arcade.gryskll.com), member pages, and pages built by hand.

Text, links, images, videos, audio and forms are the live page's own. Em dashes become commas, and the one broken link on the live Music page (`/https:/distrokid.com/...`) is repaired.
