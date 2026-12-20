# The shop: Square Online behind the GRYSKLL site

## How it fits together

- **Square Online is the store.** Products, checkout, taxes, shipping and orders all live there. Printful connects to Square and fulfills orders the way it does today.
- **gryskll.com/shop is the shop window.** It lists collectibles from `public/data/collectibles.json`, and every Get it button opens that product in the Square Online store.
- **gryCE reads sales from Square** later, for collectibles splits (Line for Lines first). One Square item per collectible makes that matching possible.

## The catch: the store's address

On Square Online's free plan, the store lives at a `square.site` address (for example gryskll.square.site). Putting it on shop.gryskll.com needs a paid Square Online plan. So the choice is:

1. **Free:** store at gryskll.square.site, linked from gryskll.com/shop. Buyers see the address change at checkout. This is what the mockup does.
2. **Paid:** upgrade Square Online, then point shop.gryskll.com at it with one record in Cloudflare DNS. Check Square's current price before deciding.
3. **Buy buttons (Square Payment Links):** checkout buttons right on gryskll.com, no monthly fee. The open question is whether Printful picks up orders paid through payment links, since its Square connection is built around Square Online. Test one order before relying on it.

## What Yani needs to do in Square (per item)

- Create the item in Square (or sync it from Printful), with sizes as variations.
- Publish it in Square Online.
- Send the product page address. Its path goes in `squarePath` in `collectibles.json`, with the price and a photo.

## Words

Collectibles, not merch. CSTL Capsules, never Capsules alone. The Crew discount code stays Behind The CSTL Wall, never on the public site.
