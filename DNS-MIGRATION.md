# Moving gryskll.com to the new site

**Status: plan only. Nothing has moved.** Checked against the live records on December 30, 2026. This replaces the older plan, which had two things wrong: gryskll.com is registered at **GoDaddy**, not Squarespace (Squarespace runs its DNS), and the shop now stays on Squarespace.

## Records that have to come along

| Name | Type | Value |
|---|---|---|
| @ | MX | mx.zoho.com (10), mx2.zoho.com (20), mx3.zoho.com (50) |
| @ | TXT | `v=spf1 include:zohomail.com ~all` |
| @ | TXT | the zoho-verification line |
| zmail._domainkey | TXT | the Zoho DKIM key (copy it whole from Squarespace) |
| gryce | CNAME | gryce.pages.dev |
| arcade | CNAME | gryskll-arcade.pages.dev |
| decks | CNAME | wgry-decks.pages.dev |
| cca | CNAME | collective-content-assistant.pages.dev |
| @ and www | A, CNAME | Squarespace, until Part 3 |

This list came from looking records up by name, so it can miss one. Compare it with the full list in Squarespace, Domains, gryskll.com, DNS before Part 1. `spotifypod` and `applepod`, which the podcast notes link to, don't answer today.

## Part 1. Move the DNS, with nothing visible changing

1. Cloudflare, the account that runs gryCE: Add a domain, gryskll.com, Free plan. Compare every record with the table and with Squarespace. All CNAMEs **DNS only** (grey cloud).
2. GoDaddy, gryskll.com, Nameservers: change to the two Cloudflare gives. This can take from minutes to two days to reach everybody.
3. When Cloudflare says active: send an email to and from a gryskll.com address, sign in to gryCE, play a song on Decks, open the arcade and the CCA. The Squarespace site still shows.

## Part 2. Give the shop its own address

4. Squarespace, Domains: connect `shop.gryskll.com` as a third-party subdomain, and add the two CNAME records it shows to Cloudflare, DNS only.
5. When it says Connected, open https://shop.gryskll.com/shop. It forwards to www.gryskll.com until step 7, because Squarespace sends every connected address to the primary one.

## Part 3. Switch

Do this late at night, on a day nobody is announcing anything. Never the day before a release.

6. On a branch, run `python3 scripts/launch.py`, run the tests, open a pull request, and merge only when Shaah says merge. Don't merge before step 7, or shop links have nowhere to go.
7. Squarespace: make `shop.gryskll.com` the primary domain. Put one item in the cart and go as far as checkout.
8. Cloudflare: delete the @ and www records that point to Squarespace, then add www.gryskll.com and gryskll.com as Custom Domains on the `gryskll-site` Worker. Add a redirect rule from gryskll.com to https://www.gryskll.com, keeping the path. www stays the main address, as it is today, so old links and search results keep working.
9. Check on a phone: home, /mcp, /early (send one test), one podcast episode plays, one shop item opens at shop.gryskll.com, one old game address, and email.

**To back out:** put the Squarespace @ and www records back in Cloudflare and make www.gryskll.com primary in Squarespace again. Both copies of the site stay up.

Keep the Squarespace plan. The shop, the contact and application forms, the podcast audio and most of the artwork still live there.
