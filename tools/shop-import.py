# Writes public/data/collectibles.json from the live Squarespace shop, so the shop page always
# lists what's for sale there. Run it again whenever the shop changes:
#   python3 -I tools/shop-import.py            (downloads gryskll.com/shop?format=json)
#   python3 -I tools/shop-import.py shop.json  (reads a saved copy)
# After the switch, Squarespace answers at shop.gryskll.com: SHOP=https://shop.gryskll.com python3 -I tools/shop-import.py
import json, os, re, sys, urllib.request
SHOP = os.environ.get('SHOP', 'https://www.gryskll.com')
raw = open(sys.argv[1]).read() if len(sys.argv) > 1 else urllib.request.urlopen(urllib.request.Request(SHOP + '/shop?format=json', headers={'User-Agent': 'gryskll-site'})).read()
d = json.loads(raw)
TOP = {'mccain-chose-palin': 'mcp', 'music': 'music'}
flat = []
def walk(cs):
    for c in cs:
        flat.append(c); walk(c.get('children') or [])
walk(d['nestedCategories']['categories'])
cols, by = [], {}
for c in flat:
    slug = (c.get('fullUrl') or '').rstrip('/').split('/')[-1]
    if slug in ('merch', 'apparel', ''): continue
    by[c['id']] = TOP.get(slug, slug); cols.append({'id': by[c['id']], 'label': c['displayName']})
cols.sort(key=lambda c: (c['id'] != 'mcp', c['id'] == 'music'))
ART = 'https://images.squarespace-cdn.com/content/v1/616f2871c498bc464cb4170d/'
def money(v): return '$' + ('%.2f' % v).removesuffix('.00')
items = []
for i in d['items']:
    vs = i.get('variants') or []
    ps = sorted({float((v['salePriceMoney'] if v.get('onSale') else v['priceMoney'])['value']) for v in vs}) or [float(i['priceMoney']['value'])]
    out = bool(vs) and not any(v.get('unlimited') or v.get('qtyInStock') for v in vs)
    pic = next((x.get('assetUrl') for x in i.get('items') or [] if (x.get('assetUrl') or '').startswith(ART)), '') or (i['assetUrl'] if i.get('assetUrl', '').startswith(ART) else '')
    items.append({'name': i['title'].strip(), 'collections': sorted({by[c] for c in i.get('categoryIds') or [] if c in by}),
        'price': money(ps[0]) if len(ps) == 1 else 'From ' + money(ps[0]), 'art': pic.replace(ART, '').split('?')[0], 'path': i['fullUrl'], 'status': 'sold-out' if out else 'available'})
used = {c for i in items for c in i['collections']}
out = {'_readme': 'Written by tools/shop-import.py from the live Squarespace shop. Do not edit by hand: change the item in Squarespace, then run the script again.', 'collections': [c for c in cols if c['id'] in used], 'items': items}
json.dump(out, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'data', 'collectibles.json'), 'w'), ensure_ascii=False, indent=1)
print(len(items), 'items,', len(out['collections']), 'collections, no picture:', [i['name'] for i in items if not i['art']])
