# Builds the new site's pages from the live gryskll.com content (live/json, made by extract.py).
# Every word, link, image and video comes from the live page. Layout uses the site's own styles.
# Usage: python3 -I build_pages.py <live dir> <site public dir>
import sys, os, re, json, html as H, glob
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pages import GAMES, MEMBERS, HAND

LIVE, PUB = sys.argv[1], sys.argv[2]
IMG = json.load(open(os.path.join(LIVE, 'img-map.json')))
J = lambda n: json.load(open(os.path.join(LIVE, 'json', n + '.json')))

# Pages built from live content. Shaah: keep a-tension-deficit-original and the-interlude-original.
# Waiting on Shaah (not built): mcp-1, the-gryskll-saga-1, community (empty on the live site).
# Kept from the mockup instead of the live page: bettermoves (built from Shaah's Better Moves Page Copy doc).
GENERIC = ['about', 'services', 'premium-sizing', 'more-music', 'music2021-2022', 'a-tension-deficit', 'a-tension-deficit-original',
           'the-interlude', 'the-interlude-original', 'not-checkers', 'rhhr', 'gryskll-day', 'lloyd-bond', 'project2025',
           'gryskll-meets-tha-beggas', 'gcu-collabs', 'gryspace', 'gradeskll', 'seus', 'she-hulk-live', 'gryskill-application',
           'contact', 'press', 'privacy'] + MEMBERS
POSTS = sorted(os.path.basename(f)[9:-5] for f in glob.glob(os.path.join(LIVE, 'json', 'theshow__*.json')))
BUILT = set(GENERIC) | set(HAND) | {'bettermoves', 'theshow', 'gryskll-site'} | {'theshow/' + p for p in POSTS}
BUILT.discard('home')

esc = lambda s: H.escape(s or '', quote=True)
CDN = re.compile(r'https://images\.squarespace-cdn\.com/content/[^"\'\s\\)?<>]+?(?:/)?(?=[?"\'\s\\)<>]|$)(\?[^"\'\s\\)<>]*)?')

def img(u):
    u = (u or '').split('?')[0].rstrip('/')
    return IMG.get(u) or IMG.get(u + '/') or u

def fix_imgs(s):
    def r(m):
        base = m.group(0).split('?')[0].rstrip('/')
        return IMG.get(base, m.group(0))
    return CDN.sub(r, s)

def fix_href(h):
    if not h: return h
    h = H.unescape(h).strip()
    h = re.sub(r'^/(https?):/+', r'\1://', h)  # live site typo: /https:/distrokid.com/...
    h = re.sub(r'^https?://(www\.)?gryskll\.com', '', h) or '/'
    if h.startswith('/'):
        path, _, frag = h.partition('#')
        path, _, q = path.partition('?')
        key = path.strip('/')
        if key in BUILT: path = '/' + key + '/' if key else '/'
        h = path + ('?' + q if q else '') + ('#' + frag if frag else '')
    return h

def fix_links(s):
    # No em dashes: a leading one (a quote's credit) goes, one between words becomes a comma.
    s = re.sub(r'>(\s*)—\s*', r'>\1', s); s = s.replace(' — ', ', ').replace('—', ', ')
    s = re.sub(r'href="([^"]*)"', lambda m: 'href="' + esc(fix_href(m.group(1))) + '"', s)
    return fix_imgs(s)

def title_of(d):
    t = d['title'].replace(' — ', ' · ').replace('<br/>', ' ')
    return t

# ---------- blocks ----------
def r_text(b): return '<div class="lv-text">' + fix_links(b['html']) + '</div>'
def r_button(b):
    if not b['text']: return ''
    ext = re.match(r'https?://', b['href'] or '') and 'gryskll.com' not in (b['href'] or '')
    return '<p class="lv-btn"><a class="btn" href="' + esc(fix_href(b['href'])) + '"' + (' target="_blank" rel="noopener"' if ext else '') + '>' + esc(b['text']) + '</a></p>'
def r_image(b):
    if not b.get('img'): return ''
    i = '<img src="' + esc(img(b['img']['src'])) + '" alt="' + esc(b['img'].get('alt', '')) + '" loading="lazy">'
    if b.get('link'): i = '<a href="' + esc(fix_href(b['link'])) + '">' + i + '</a>'
    cap = ''
    if b.get('title'): cap += '<strong>' + esc(b['title']) + '</strong>'
    if b.get('caption'): cap += fix_links(b['caption'])
    if b.get('button'): cap += '<a class="btn small" href="' + esc(fix_href(b['button']['href'])) + '">' + esc(b['button']['text']) + '</a>'
    return '<figure class="lv-img">' + i + ('<figcaption>' + cap + '</figcaption>' if cap else '') + '</figure>'
def r_video(b):
    yt = b.get('yt')
    if yt == 'videoseries' or (not yt and b.get('src')):
        src = b['src'].replace('www.youtube.com', 'www.youtube-nocookie.com')
        if src.startswith('//'): src = 'https:' + src
        return '<div class="lv-video"><div class="video"><iframe src="' + esc(src) + '" title="' + esc(b.get('title') or 'Video') + '" allow="encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div></div>'
    if not yt: return ''
    t = b.get('title') or 'Video'
    return ('<div class="lv-video"><a class="video" data-yt="' + esc(yt) + '" data-title="' + esc(t) + '" href="https://www.youtube.com/watch?v=' + esc(yt) + '">'
            '<img src="https://i.ytimg.com/vi/' + esc(yt) + '/hqdefault.jpg" alt="" loading="lazy"><span class="play"><span></span></span></a>'
            + ('<p class="video-cap">' + esc(t) + '</p>' if b.get('title') else '') + '</div>')
def r_audio(b):
    if not b.get('url'): return ''
    return ('<figure class="lv-audio">' + ('<figcaption>' + esc(b['title']) + (' · ' + esc(b['author']) if b.get('author') else '') + '</figcaption>' if b.get('title') else '')
            + '<audio controls preload="none" src="' + esc(b['url']) + '"></audio></figure>')
def r_code(b): return '<div class="lv-code">' + fix_links(b['html']) + '</div>'
def r_form(b):
    out = ['<form class="lv-form inquiry" data-mockup-form>']
    for i, f in enumerate(b['fields']):
        fid = 'f%d' % i; req = ' required' if f['required'] else ''
        lab = '<label for="' + fid + '">' + esc(f['title']) + (' <span class="muted">(required)</span>' if f['required'] else '') + '</label>'
        desc = '<p class="form-note">' + esc(f['desc']) + '</p>' if f['desc'] else ''
        if f['type'] == 'textarea': ctl = '<textarea id="' + fid + '"' + req + '></textarea>'
        elif f['type'] == 'radio':
            ctl = '<div class="lv-radios">' + ''.join('<label><input type="radio" name="' + fid + '" value="' + esc(o) + '"' + req + '> ' + esc(o) + '</label>' for o in f['options']) + '</div>'
        else:
            typ = {'email': 'email', 'phone': 'tel', 'website': 'url'}.get(f['type'], 'text')
            ctl = '<input id="' + fid + '" type="' + typ + '"' + req + '>'
        out.append('<div class="lv-field">' + lab + desc + ctl + '</div>')
    out.append('<button class="btn solid" type="submit">' + esc(b['button']) + '</button><p class="form-note" aria-live="polite"></p></form>')
    return ''.join(out)
def r_misc(b):
    return '<div class="lv-text"><p>' + esc(b.get('text', '')) + '</p></div>' if b.get('text') else ''
R = {'text': r_text, 'button': r_button, 'image': r_image, 'video': r_video, 'audio': r_audio, 'code': r_code, 'form': r_form, 'hr': lambda b: '<hr class="lv-hr">',
     'product': r_misc, 'donation': r_misc, 'newsletter': r_misc, 'other': r_misc}

def section(sec, i):
    bl = [b for b in sec['blocks'] if b['t'] != 'skip']
    if not bl: return ''
    kinds = [b['t'] for b in bl]
    media = [b for b in bl if b['t'] in ('image', 'video')]
    rest = [b for b in bl if b['t'] not in ('image', 'video', 'hr')]
    tail_hr = bl[-1]['t'] == 'hr'
    if all(k == 'code' for k in kinds):
        inner = ''.join(r_code(b) for b in bl); cls = 'lv-full'
    elif len(media) >= 3 and len(media) >= len(rest):
        inner = ''.join(R[b['t']](b) for b in bl if b['t'] not in ('image', 'video')) + '<div class="lv-grid">' + ''.join(R[b['t']](b) for b in media) + '</div>'; cls = 'lv-stack'
    elif len(media) == 1 and rest:
        inner = '<div class="lv-split"><div class="lv-media">' + R[media[0]['t']](media[0]) + '</div><div class="lv-body">' + ''.join(R[b['t']](b) for b in bl if b is not media[0] and b['t'] != 'hr') + '</div></div>'; cls = 'lv-stack'
    else:
        inner = ''.join(R[b['t']](b) for b in bl if not (tail_hr and b is bl[-1])); cls = 'lv-stack'
    tone = 'navy' if i % 2 == 0 else 'black'
    return '<section class="band tight lv ' + tone + '"><div class="wrap ' + cls + '">' + inner + '</div></section>'

HEAD = open(os.path.join(PUB, 'decks', 'index.html')).read()
HEAD = HEAD[:HEAD.index('<main')]
TAIL = '</main>\n<div id="site-foot"></div>\n<script src="/js/config.js"></script>\n<script src="/js/site.js"></script>\n</body>\n</html>\n'

def shell(title, desc, og, main, note=''):
    h = HEAD
    h = re.sub(r'<title>.*?</title>', '<title>' + esc(title) + '</title>', h)
    h = re.sub(r'(<meta name="description" content=")[^"]*', lambda m: m.group(1) + esc(desc), h)
    h = re.sub(r'(<meta property="og:title" content=")[^"]*', lambda m: m.group(1) + esc(title), h)
    h = re.sub(r'(<meta property="og:description" content=")[^"]*', lambda m: m.group(1) + esc(desc), h)
    h = re.sub(r'(<meta property="og:image" content=")[^"]*', lambda m: m.group(1) + esc(img(og) if og else '/img/og.png'), h)
    return h + '<main class="lv-page">\n' + (note and '<!-- ' + note + ' -->\n') + main + '\n' + TAIL

def write(path, s):
    p = os.path.join(PUB, path, 'index.html'); os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'w').write(s)

made = []
for n in GENERIC:
    d = J(n)
    body = ''.join(section(s, i) for i, s in enumerate(d['sections']))
    write(n, shell(title_of(d), d['desc'], d['og'], body, 'Built from the live gryskll.com/' + n + ' page.'))
    made.append(n)

# The Show: the list and every episode
eps = []
for p in POSTS:
    d = J('theshow__' + p)
    eps.append((d.get('date') or '', p, d))
eps.sort(reverse=True)
L = json.load(open(os.path.join(LIVE, 'theshow-list.json')))
TH = json.load(open(os.path.join(LIVE, 'show-thumbs.json')))  # each episode's picture in the live list
cards = ''.join('<a class="lv-ep" href="/theshow/' + p + '/"><img src="' + esc(img(TH.get(p, ''))) + '" alt="" loading="lazy"><span class="lv-date">' + esc(dt) + '</span><strong>' + esc(d.get('postTitle') or d['title']) + '</strong></a>' for dt, p, d in eps)
top = J('theshow')
intro = ''.join(r_text(b) for s in top['sections'] for b in s['blocks'] if b['t'] == 'text')
btns = '<div class="btn-row">' + ''.join('<a class="btn" href="' + esc(h) + '" target="_blank" rel="noopener">' + esc(t) + ' on ' + ('YouTube' if 'youtube' in h else 'Apple Podcasts' if 'apple' in h else 'Spotify') + '</a>' for t, h in L['buttons']) + '</div>'
write('theshow', shell(title_of(top), top['desc'], top['og'], '<section class="band tight lv navy"><div class="wrap lv-stack">' + intro + btns + '<div class="lv-eps">' + cards + '</div></div></section>', 'Built from the live gryskll.com/theshow list and its ' + str(len(eps)) + ' episodes.'))
for dt, p, d in eps:
    body = ''.join(section(s, i) for i, s in enumerate(d['sections']))
    back = '<section class="band tight lv black"><div class="wrap"><a class="btn" href="/theshow/">Back to The Show</a></div></section>'
    write('theshow/' + p, shell(title_of(d), d['desc'], TH.get(p, ''), body + back))
print(len(made), 'pages and', len(eps), 'episodes')
