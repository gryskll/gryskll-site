# Turns the preview into the live site, in one go. Run it on a branch only when Shaah says go
# (DNS-MIGRATION.md), then open a pull request. `--check` only lists what's still open.
#   python3 scripts/launch.py --check
#   python3 scripts/launch.py
import glob, json, os, re, sys
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public'))
SITE, SHOP, HIDE = 'https://www.gryskll.com', 'https://shop.gryskll.com', {'early/index.html', '404.html'}
rd = lambda f: open(f, encoding='utf-8').read()
def wr(f, t): open(f, 'w', encoding='utf-8').write(t)
pages = sorted(glob.glob('**/*.html', recursive=True))
open_ = []
for f in pages:
    t = re.sub(r'<(script|style).*?</\1>', '', rd(f), flags=re.S)
    open_ += [f + ': ' + m for m in re.findall(r'(?:href|src)="(\[[^"]*|store:[^"]*\[[^"]*)"', t)]
    if 'data-mockup-form' in t: open_.append(f + ': form not connected')
c = rd('js/config.js')
for k in ('cloudflare', 'ga4'):
    if re.search(k + r": ''", c): open_.append('js/config.js: no ' + k + ' id yet')
print('\n'.join(['Still open:'] + open_) if open_ else 'Nothing open.')
if '--check' in sys.argv: sys.exit(0)
c = c.replace('mockup: true', 'mockup: false').replace("storeBase: 'https://www.gryskll.com'", "storeBase: '" + SHOP + "'")
wr('js/config.js', re.sub(r"(SITE_VERSION = ')[^']+", r'\g<1>1.0.0', c))
for f in pages:
    t = rd(f).replace(' data-mockup="true"', '')
    if f not in HIDE: t = re.sub(r'\s*<meta name="robots" content="noindex">', '', t)
    wr(f, t)
wr('_headers', rd('_headers').replace('  X-Robots-Tag: noindex\n', '', 1) + '\n/early/*\n  X-Robots-Tag: noindex\n')
wr('_redirects', rd('_redirects').replace(SITE + '/', SHOP + '/').replace('PREVIEW ONLY until then: on the live address these lines would loop.', 'Done.'))
wr('robots.txt', 'User-agent: *\nAllow: /\n\nUser-agent: GPTBot\nUser-agent: ClaudeBot\nUser-agent: CCBot\nUser-agent: Google-Extended\nUser-agent: anthropic-ai\nDisallow: /\n\nSitemap: ' + SITE + '/sitemap.xml\n')
urls = [SITE + '/' + f[:-10] for f in pages if f.endswith('index.html') and f not in HIDE]
wr('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join('<url><loc>%s</loc></url>\n' % u for u in urls) + '</urlset>\n')
print('Launch version written:', len(urls), 'pages in the sitemap.')
