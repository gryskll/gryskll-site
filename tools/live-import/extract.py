# Reads the downloaded live gryskll.com pages and writes one JSON per page: sections, blocks in
# phone reading order, and the content of each block. Run with python3 -I from anywhere.
import sys, os, re, json, glob, html as H
from bs4 import BeautifulSoup, Comment
SRC, OUT = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True)
KEEP = {'h1','h2','h3','h4','p','ul','ol','li','a','strong','b','em','i','br','blockquote','u','s','sup','sub','span','code'}

def clean_html(node):
    node = BeautifulSoup(str(node), 'lxml')
    for c in node.find_all(string=lambda t: isinstance(t, Comment)): c.extract()
    for t in node.find_all(True):
        if t.name in ('html','body'): continue
        if t.name not in KEEP: t.unwrap(); continue
        attrs = {}
        if t.name == 'a' and t.get('href'): attrs['href'] = t['href']
        if t.name == 'a' and t.get('target') == '_blank': attrs['target'] = '_blank'
        t.attrs = attrs
        if t.name == 'span': t.unwrap()
    body = node.body or node
    return ''.join(str(x) for x in body.contents).strip()

def img_of(b):
    i = b.find('img')
    if not i: return None
    src = i.get('data-src') or i.get('data-image') or i.get('src') or ''
    return {'src': src.split('?')[0], 'alt': i.get('alt', ''), 'w': i.get('data-image-dimensions', '')}

def block(b):
    k = (b.get('data-definition-name') or '').replace('website.components.', '')
    c = b.select_one('.sqs-block-content') or b
    if k == 'html':
        return {'t': 'text', 'html': clean_html(c.select_one('.sqs-html-content') or c)}
    if k in ('imageFluid', 'imageLayout'):
        a = c.find('a', href=True)
        cap = c.select_one('figcaption, .image-caption, .image-subtitle, .image-title')
        d = {'t': 'image', 'img': img_of(c), 'link': a['href'] if a else None}
        t = c.select_one('.image-title'); s = c.select_one('.image-subtitle, .image-caption')
        if t: d['title'] = t.get_text(' ', strip=True)
        if s: d['caption'] = clean_html(s)
        btn = c.select_one('.image-button a')
        if btn: d['button'] = {'text': btn.get_text(' ', strip=True), 'href': btn.get('href')}
        return d
    if k == 'video':
        w = c.select_one('[data-html]'); src = ''
        if w:
            m = re.search(r'src="([^"]+)"', H.unescape(w['data-html'])); src = m.group(1) if m else ''
        if not src:
            f = c.find('iframe'); src = f and (f.get('src') or f.get('data-src')) or ''
        u = c.select_one('[data-url]')
        thumb = c.select_one('img')
        yt = re.search(r'(?:youtube(?:-nocookie)?\.com/(?:embed/|watch\?v=)|youtube\.com%2Fembed%2F|youtu\.be/|v%3D)([A-Za-z0-9_-]{11})', H.unescape(str(c)))
        return {'t': 'video', 'yt': yt.group(1) if yt else '', 'src': src, 'url': u['data-url'] if u else '', 'title': (w.get('data-title') if w else '') or '', 'thumb': (thumb.get('data-src') or thumb.get('src') or '').split('?')[0] if thumb else ''}
    if k == 'button':
        a = c.find('a')
        return {'t': 'button', 'text': a.get_text(' ', strip=True) if a else '', 'href': a.get('href') if a else ''}
    if k == 'code':
        inner = c
        return {'t': 'code', 'html': ''.join(str(x) for x in inner.contents).strip()}
    if k == 'audio':
        a = c.select_one('.sqs-audio-embed') or c.select_one('[data-url]') or c.select_one('audio')
        url = a and (a.get('data-asset-url') or a.get('data-url') or a.get('src')) or ''
        return {'t': 'audio', 'url': url, 'title': (a.get('data-title') if a else '') or '', 'author': (a.get('data-author') if a else '') or '', 'ms': (a.get('data-length-in-milli-seconds') if a else '') or ''}
    if k == 'horizontalrule': return {'t': 'hr'}
    if k == 'spacer' or k == 'socialLinks': return {'t': 'skip', 'k': k}
    if k == 'form':
        ctx = c.select_one('script.sqs-form-block-context')
        d = json.loads(ctx.string) if ctx and ctx.string else {}
        fields = [{'type': x.get('type'), 'title': x.get('title'), 'required': bool(x.get('required')), 'options': [o if isinstance(o, str) else o.get('title', '') for o in (x.get('options') or [])], 'desc': x.get('description') or ''} for x in d.get('formFields') or []]
        msg = d.get('formSubmissionMessage') or {}
        return {'t': 'form', 'fields': fields, 'button': d.get('formSubmitButtonText') or 'Submit', 'after': clean_html(BeautifulSoup(msg.get('html', ''), 'lxml')) if isinstance(msg, dict) else str(msg), 'name': d.get('formName') or ''}
    if k in ('newsletter', 'donation', 'product'):
        fields = [l.get_text(' ', strip=True) for l in c.select('label, legend, .title')]
        btn = c.select_one('button, input[type=submit], a.sqs-block-button-element')
        return {'t': k, 'text': c.get_text(' ', strip=True)[:1500], 'fields': fields, 'button': btn.get_text(' ', strip=True) if btn else '', 'json': c.get('data-form-context') or b.get('data-block-json') or ''}
    return {'t': 'other', 'k': k, 'text': c.get_text(' ', strip=True)[:500]}

def order_key(style_text, bid):
    m = re.search(r'\.fe-block-' + re.escape(bid) + r'\s*\{[^}]*?grid-area:\s*(\d+)\s*/\s*(\d+)', style_text)
    return (int(m.group(1)), int(m.group(2))) if m else (9999, 0)

def page(f):
    s = BeautifulSoup(open(f, encoding='utf-8', errors='ignore').read(), 'lxml')
    meta = lambda **kw: (s.find('meta', attrs=kw) or {}).get('content', '')
    out = {'file': os.path.basename(f), 'title': s.title.get_text(strip=True) if s.title else '',
           'desc': meta(name='description'), 'og': meta(property='og:image').split('?')[0], 'sections': []}
    main = s.find('main') or s.body
    # Blog items (The Show) keep their content in article
    # Each fluid-engine grid is one band; its rows restart at 1, so blocks are ordered within it.
    grids = main.select('.fluid-engine') or main.select('article')[:1] or main.select('section.page-section')
    for g in grids:
        sec = g.find_parent('section') or g
        st = ' '.join(x.get_text() for x in sec.select('style'))
        bg = sec.select_one('.section-background img')
        blocks = []
        for b in g.select('.sqs-block'):
            if b.find_parent(class_='sqs-block'): continue
            fe = b.find_parent(class_='fe-block')
            key = (9999, 0)
            if fe:
                cid = [c for c in fe.get('class', []) if c.startswith('fe-block-')]
                if cid: key = order_key(st, cid[0][9:])
            d = block(b); d['_o'] = key
            blocks.append(d)
        blocks.sort(key=lambda d: d['_o'])
        for d in blocks: d.pop('_o')
        out['sections'].append({'theme': sec.get('data-section-theme', ''), 'bg': (bg.get('data-src') or bg.get('src') or '').split('?')[0] if bg else '', 'blocks': [d for d in blocks if d['t'] != 'skip']})
    if s.select_one('article .blog-item-title, .blog-item-title'):
        out['postTitle'] = s.select_one('.blog-item-title').get_text(' ', strip=True)
        t = s.select_one('time'); out['date'] = t.get('datetime') if t else ''
    return out

for f in sorted(glob.glob(os.path.join(SRC, '*.html'))):
    if os.path.basename(f).startswith('shop__'): continue
    json.dump(page(f), open(os.path.join(OUT, os.path.basename(f)[:-5] + '.json'), 'w'), ensure_ascii=False, indent=1)
print('done')
