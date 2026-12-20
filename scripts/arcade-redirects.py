#!/usr/bin/env python3
"""Rewrites the arcade block of public/_redirects from the arcade's own list of games.

Every game in catalog.json that has an oldPath gets: <oldPath> https://arcade.gryskll.com<url> 301
plus /arcade and /arcade/ to the arcade's front page. Everything outside the markers is left alone.

  python3 scripts/arcade-redirects.py                       # reads https://arcade.gryskll.com/catalog.json
  python3 scripts/arcade-redirects.py path/to/catalog.json  # or a local copy
"""
import json, sys, urllib.request, pathlib
ARCADE = 'https://arcade.gryskll.com'
START, END = '# >>> arcade (written by scripts/arcade-redirects.py, do not edit by hand)', '# <<< arcade'
src = sys.argv[1] if len(sys.argv) > 1 else ARCADE + '/catalog.json'
cat = json.load(open(src)) if not src.startswith('http') else json.load(urllib.request.urlopen(src))
lines = [START, '/arcade ' + ARCADE + '/ 301', '/arcade/ ' + ARCADE + '/ 301']
missing = []
for g in cat.get('games', []):
    if g.get('status') != 'live' or not g.get('url'): continue
    if not g.get('oldPath'): missing.append(g['slug']); continue
    url = g['url'] if g['url'].startswith('http') else ARCADE + g['url']
    lines.append(f"{g['oldPath']} {url} 301")
lines.append(END)
p = pathlib.Path(__file__).resolve().parent.parent / 'public' / '_redirects'
text = p.read_text()
if START in text:
    a = text.index(START); b = text.index(END, a) + len(END)
    text = text[:a] + '\n'.join(lines) + text[b:]
else:
    text = text.rstrip('\n') + '\n\n' + '\n'.join(lines) + '\n'
p.write_text(text)
print(f'{len(lines) - 4} games redirected.' + (f' No oldPath in the catalog for: {", ".join(missing)}' if missing else ''))
