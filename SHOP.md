# The shop

**For now it stays on Squarespace** (Shaah, December 30, 2026). Products, checkout, taxes, orders and Printful all work the way they do today. The earlier plan to use Square Online is on hold, not dropped.

- gryskll.com/shop on the new site lists everything for sale from `public/data/collectibles.json`. Get it opens that item in the Squarespace shop.
- `python3 -I tools/shop-import.py` writes that file from the live shop: names, prices, pictures, categories and sold out. Run it when the shop changes. It isn't automatic yet.
- `storeBase` in `public/js/config.js` is the shop's address: www.gryskll.com until the switch, then shop.gryskll.com (`scripts/launch.py` changes it).
- After the switch, old gryskll.com/shop/p/... links forward to the same item at shop.gryskll.com.

Words: collectibles, not merch. CSTL Capsules in full. The Crew discount code never goes on the public site.
