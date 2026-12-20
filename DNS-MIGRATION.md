# Moving gryskll.com to Cloudflare

**Status: plan only. Nothing has moved.** Today gryskll.com's DNS and site are at Squarespace, and gryCE (gryce.gryskll.com) and the GRYSKLL Arcade (arcade.gryskll.com) each live on Cloudflare Pages through one CNAME record in Squarespace DNS.

The order below keeps email and gryCE working the whole way, and keeps the Squarespace site up until the new one is checked.

## Before anything moves

1. **Write down every DNS record at Squarespace.** Squarespace, Domains, gryskll.com, DNS. Screenshot every record. Look hardest for email records (MX, plus TXT records for SPF, DKIM and DMARC), Google or Zoho verification records, and the `gryce` CNAME. Dragon's Pitchfork had mail records nobody remembered. Missing one breaks email.
2. **Find out where gryskll.com is registered.** If Squarespace is also the registrar, registration can stay there. Only the nameservers change.
3. **List every Squarespace page address** and fill in `public/_redirects`, so old links from Instagram, Patreon and press (like the AP News release) still land somewhere.
4. **Build and check the new site on its workers.dev address** (SETUP.md). Go through every page on a phone.
5. **Lower the TTL** on the Squarespace records to the lowest it allows, a day ahead, so the switch spreads faster.

## Move day

6. **Add gryskll.com to Cloudflare.** Cloudflare dashboard, as the account that owns gryCE's Pages project: Add a domain, gryskll.com, Free plan. Cloudflare scans and imports the existing records. Compare its list against your screenshots record by record, and add anything missing. At this point, leave the root and www records pointing at Squarespace.
7. **Check the gryce record in Cloudflare.** It should be a CNAME from `gryce` to the gryCE Pages project's pages.dev address. Keep it **DNS only** (grey cloud) for the switch. In the Pages project, Custom domains, gryce.gryskll.com should still show Active after nameservers change. If it asks to verify again, follow its prompt.
8. **Change the nameservers** at the registrar to the two Cloudflare gives you. Wait until Cloudflare emails that gryskll.com is active (minutes to a few hours). The Squarespace site still shows, because the root records still point there.
8b. **Check the arcade record in Cloudflare the same way.** A CNAME from `arcade` to the gryskll-arcade Pages project's pages.dev address, **DNS only** (grey cloud). In that Pages project, Custom domains, arcade.gryskll.com should still show Active. Open https://arcade.gryskll.com and play one game.
9. **Send a test email to and from a gryskll.com address**, and sign in to gryCE. Both must work before going further.

## Switching the site

10. Delete the root (`@`) and `www` records that point at Squarespace, then right away add gryskll.com and www.gryskll.com as Custom Domains on the `gryskll-site` Worker (or uncomment the routes in `wrangler.jsonc` and merge). The site is down for a minute or two between these, so do it late at night. Cloudflare makes the certificates. A security warning for a few minutes is normal.
11. **Point www at the root**: Cloudflare, Rules, Redirect Rules, www.gryskll.com to https://gryskll.com, keep the path.
12. Swap `public/robots.txt` for the launch version, remove `noindex` and `X-Robots-Tag`, set `mockup: false` in `js/config.js`, merge.
13. Keep the Squarespace subscription running for 30 days as a fallback. To back out, put the old root and www records back.

## Not changing

- gryCE's address and Supabase sign-in stay the same.
- arcade.gryskll.com stays on its Pages project, unchanged.
- Email stays with whoever hosts it today.
- The shop moves separately (SHOP.md). It can move before or after DNS.
