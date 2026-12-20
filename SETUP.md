# Setup

Follows the BetweenKeys Web and App Development Master Reference. gryskll-site is a Worker, not Pages, because gryskll.com's DNS is moving to Cloudflare (DNS-MIGRATION.md).

## GitHub (as the gryskll account)

1. The repository exists: gryskll/gryskll-site. Make it private.
2. GitHub, Settings, Applications, Installed GitHub Apps, **Claude**, Configure, Repository access, Select repositories, add gryskll-site, Save. Claude can't push here until this is done.
3. Same page, **Cloudflare Workers and Pages**, Configure, add gryskll-site, Save.

## Cloudflare (the account that runs gryCE)

4. Workers & Pages, Create, Import a repository, gryskll account, gryskll-site. Don't click Continue to Pages.
5. Project name: `gryskll-site` (must match wrangler.jsonc). Build command: empty. Deploy command: `npx wrangler deploy`. Preview builds: on. Cloudflare Access: off.
6. Advanced settings, API token, Create new token, name it `gryskll-site-build`.
7. Deploy. Find the workers.dev address at the end of the build log and click through every page on a phone.

The custom domain waits for DNS-MIGRATION.md step 10.

## The arcade hub (once the plan in ARCADE.md is approved)

8. Move `arcade-hub/` into its own repository, give both GitHub apps access, and import it as a Worker named `arcade-hub` the same way.
9. Add its custom domain, set `arcadeHub` in `public/js/config.js`, then delete `public/hub/` and `scripts/copy-hub-preview.sh`.

## Launch robots.txt

```
User-agent: *
Allow: /

User-agent: GPTBot
User-agent: ClaudeBot
User-agent: CCBot
User-agent: Google-Extended
User-agent: anthropic-ai
Disallow: /

Sitemap: https://gryskll.com/sitemap.xml
```

## Manual checks before launch

- Every page on an iPhone in Safari.
- Every Get it button opens the right Square product.
- The services form opens an email to the right address (or the Worker version sends it).
- Arcade loads from the live hub with the network tab open: no fallback.
