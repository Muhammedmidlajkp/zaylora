#!/usr/bin/env python3
"""ZAYLORA site build (output mode A: one self-contained HTML file per page).

  python3 build.py                                          # demo build: hidden from search engines
  python3 build.py --url https://yourdomain.com --index     # live build: canonical links, sitemap, indexable

Reads ./src and ./assets, writes ./dist. Python 3.8+ standard library only.
Each page is ONE html file with its CSS and JavaScript inlined. Images and fonts stay as files in dist/assets/.
"""
import argparse, base64, hashlib, html, json, os, re, shutil, struct, sys

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, 'src')
ASSETS = os.path.join(HERE, 'assets')
DIST = os.path.join(HERE, 'dist')
WIDTHS = (480, 800, 1200, 1600)

ap = argparse.ArgumentParser()
ap.add_argument('--url', default='', help='public site URL, for example https://zaylora.example (no trailing slash)')
ap.add_argument('--index', action='store_true', help='let search engines index the site (needs --url)')
args = ap.parse_args()
URL = args.url.rstrip('/')
if args.index and not URL:
    sys.exit('--index needs --url, so canonical links and the sitemap are correct')
INDEXABLE = bool(args.index and URL)

def read(*p):
    with open(os.path.join(SRC, *p), encoding='utf-8') as f:
        return f.read()

def write(path, data):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(data)

def sha256(text):
    return 'sha256-' + base64.b64encode(hashlib.sha256(text.encode('utf-8')).digest()).decode()

# ------------------------------------------------------------------ images
IMG = os.path.join(ASSETS, 'img')
def webp_size(path):
    """Read width and height from a WebP header (standard library only)."""
    with open(path, 'rb') as f:
        d = f.read(40)
    if d[:4] != b'RIFF' or d[8:12] != b'WEBP':
        return None
    kind = d[12:16]
    if kind == b'VP8 ':
        w, h = struct.unpack('<HH', d[26:30]); return w & 0x3fff, h & 0x3fff
    if kind == b'VP8L':
        b = d[21:25]; bits = int.from_bytes(b, 'little')
        return (bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1
    if kind == b'VP8X':
        return int.from_bytes(d[24:27], 'little') + 1, int.from_bytes(d[27:30], 'little') + 1
    return None

def widths_for(name):
    return [w for w in WIDTHS if os.path.exists(os.path.join(IMG, '%s-%d.webp' % (name, w)))]
def srcset_for(name):
    return ', '.join('assets/img/%s-%d.webp %dw' % (name, w, w) for w in widths_for(name))
def dims_for(name):
    ws = widths_for(name)
    return webp_size(os.path.join(IMG, '%s-%d.webp' % (name, ws[-1]))) if ws else None

DEFAULT_SIZES = '(min-width:900px) 50vw, 100vw'
def fix_imgs(markup):
    def img(m):
        tag = m.group(0)
        sm = re.search(r'\ssrc="assets/img/([\w-]+)\.webp"', tag)
        if not sm or 'srcset=' in tag:
            return tag
        name = sm.group(1)
        ws = widths_for(name)
        if not ws:
            print('WARNING: no sized files for', name); return tag
        sz = re.search(r'\sdata-sizes="([^"]*)"', tag)
        sizes = sz.group(1) if sz else ('100vw' if 'fetchpriority="high"' in tag else DEFAULT_SIZES)
        tag = re.sub(r'\sdata-sizes="[^"]*"', '', tag)
        mid = 800 if 800 in ws else ws[-1]
        tag = tag.replace(sm.group(0), ' src="assets/img/%s-%d.webp" srcset="%s" sizes="%s"' % (name, mid, srcset_for(name), sizes), 1)
        d = dims_for(name)
        if d and ' width=' not in tag:
            tag = tag.replace('<img', '<img width="%d" height="%d"' % d, 1)
        if ' loading=' not in tag and 'fetchpriority="high"' not in tag:
            tag = tag.replace('<img', '<img loading="lazy"', 1)
        if ' decoding=' not in tag:
            tag = tag.replace('<img', '<img decoding="async"', 1)
        return tag
    markup = re.sub(r'<img\b[^>]*>', img, markup)
    markup = re.sub(r'(<source\b[^>]*?)srcset="assets/img/([\w-]+)\.webp"',
                    lambda m: '%ssrcset="%s" sizes="100vw"' % (m.group(1), srcset_for(m.group(2))), markup)
    return markup

# ------------------------------------------------------------------ products
PRODUCTS = json.loads(read('data', 'products.json'))
def inr(n):
    s = str(n)
    if len(s) <= 3:
        return '₹' + s
    head, tail = s[:-3], s[-3:]
    parts = []
    while len(head) > 2:
        parts.insert(0, head[-2:]); head = head[:-2]
    if head:
        parts.insert(0, head)
    return '₹' + ','.join(parts + [tail])

def card(p):
    def im(name, sizes, alt, h):
        return ('<img src="assets/img/%s-800.webp" srcset="assets/img/%s-480.webp 480w, assets/img/%s-800.webp 800w, assets/img/%s-1200.webp 1200w" sizes="%s" alt="%s" width="800" height="%d" loading="lazy" decoding="async">'
                % (name, name, name, name, sizes, html.escape(alt, quote=True), h))
    sz = '(min-width:900px) 25vw, 50vw'
    return ('<article class="card" data-cat="%s"><a href="product.html?id=%s"><div class="ph">%s%s</div>\n  <h3>%s</h3><div class="price">%s</div><div class="spec">%s</div></a></article>'
            % (html.escape(p['cat']), html.escape(p['id']), im(p['img'], sz, p['name'], 1000), im(p['hover'], sz, '', 800),
               html.escape(p['name']), inr(p['price']), html.escape(p['spec'])))

# ------------------------------------------------------------------ minifiers (safe, no external tools)
def min_css(css):
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
    css = re.sub(r'\s+', ' ', css)
    css = re.sub(r'\s*([{};,>])\s*', r'\1', css)
    css = re.sub(r':\s+', ':', css)
    return css.replace(';}', '}').strip()

def min_js(js):
    """Conservative: drop comment-only lines and indentation. Never joins lines (no ASI risk)."""
    out, in_block = [], False
    for line in js.split('\n'):
        t = line.strip()
        if in_block:
            if '*/' in t:
                in_block = False
            continue
        if t.startswith('/*') and not t.startswith('/*!'):
            if '*/' not in t:
                in_block = True
            continue
        if t.startswith('//') or not t:
            continue
        out.append(t)
    return '\n'.join(out)

BLOCK = r'(?:div|section|article|main|nav|header|footer|aside|ul|ol|li|p|h[1-6]|form|dl|dt|dd|details|summary|select|option|picture|source|hr|noscript|script|style|link|meta|title|head|body|html|label|button)'
def min_html(doc):
    parts = re.split(r'(<script\b.*?</script>|<style\b.*?</style>|<textarea\b.*?</textarea>)', doc, flags=re.S)
    res = []
    for i, part in enumerate(parts):
        if i % 2 == 1:
            res.append(part); continue
        part = re.sub(r'<!--.*?-->', '', part, flags=re.S)
        part = re.sub(r'\s+', ' ', part)
        part = re.sub(r'(</?%s\b[^>]*>)\s+' % BLOCK, r'\1', part)
        part = re.sub(r'\s+(?=</?%s\b)' % BLOCK, '', part)
        res.append(part)
    return ''.join(res).strip() + '\n'

# ------------------------------------------------------------------ clean dist
if os.path.isdir(DIST):
    shutil.rmtree(DIST)
os.makedirs(DIST)

# ------------------------------------------------------------------ shared pieces
CSS = min_css(read('css', 'fonts.css') + '\n' + read('css', 'styles.css'))
STYLE_HASH = sha256(CSS)
APP_JS = read('js', 'app.js')
products_json = json.dumps(PRODUCTS, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
header = read('partials', 'header.html')
footer = read('partials', 'footer.html')
drawers = read('partials', 'drawers.html')
OG_IMAGE = (URL + '/assets/img/og-image.jpg') if URL else 'assets/img/og-image.jpg'

def parse(name):
    raw = read('pages', name + '.html')
    _, fm, body = raw.split('---\n', 2)
    meta = dict(l.split(': ', 1) for l in fm.strip().split('\n'))
    return meta, body.strip()

def nav_current(markup, name):
    target = name + '.html'
    return re.sub(r'(<nav aria-label="Primary">.*?</nav>)',
                  lambda m: m.group(1).replace('href="%s"' % target, 'href="%s" aria-current="page"' % target), markup, flags=re.S)

pages = sorted(f[:-5] for f in os.listdir(os.path.join(SRC, 'pages')) if f.endswith('.html'))
script_hashes, sitemap, used_assets = [], [], set()

for name in pages:
    meta, body = parse(name)
    title, desc = meta['title'], meta['desc']
    full_title = 'ZAYLORA: modest fashion from India' if name == 'index' else '%s | ZAYLORA' % title
    noindex = (not INDEXABLE) or meta.get('noindex') == 'yes'
    canon = '%s/%s' % (URL, '' if name == 'index' else name + '.html') if URL else ''

    if name == 'index':
        body = body.replace('<div class="grid" id="grid"></div>', '<div class="grid" id="grid">%s</div>' % ''.join(card(p) for p in PRODUCTS if p.get('featured')))
    if name == 'collection':
        body = body.replace('<div class="grid" id="grid"></div>', '<div class="grid" id="grid">%s</div>' % ''.join(card(p) for p in PRODUCTS))

    body = fix_imgs(body)
    hdr = fix_imgs(nav_current(header, name))
    ftr = fix_imgs(footer)

    head = ['<meta charset="utf-8">',
            '<meta name="viewport" content="width=device-width,initial-scale=1">',
            '<title>%s</title>' % html.escape(full_title),
            '<meta name="description" content="%s">' % html.escape(desc, quote=True),
            '<meta name="theme-color" content="#F8F5EF">',
            '<meta name="robots" content="%s">' % ('noindex,nofollow' if noindex else 'index,follow'),
            '<meta name="referrer" content="strict-origin-when-cross-origin">']
    if canon:
        head.append('<link rel="canonical" href="%s">' % canon)
    head += ['<meta property="og:type" content="website">', '<meta property="og:site_name" content="ZAYLORA">',
             '<meta property="og:title" content="%s">' % html.escape(full_title, quote=True),
             '<meta property="og:description" content="%s">' % html.escape(desc, quote=True),
             '<meta property="og:image" content="%s">' % OG_IMAGE,
             '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">',
             '<meta name="twitter:card" content="summary_large_image">']
    if canon:
        head.append('<meta property="og:url" content="%s">' % canon)
    head += ['<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">', '<link rel="icon" href="assets/favicon.ico" sizes="48x48">',
             '<link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png">', '<link rel="manifest" href="manifest.webmanifest">',
             '<link rel="preload" href="assets/fonts/cormorant-garamond-latin.woff2" as="font" type="font/woff2" crossorigin>',
             '<link rel="preload" href="assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>']
    if name == 'index':
        head.append('<link rel="preload" as="image" href="assets/img/hero-phone-800.webp" imagesrcset="%s" imagesizes="100vw" media="(max-width:899px)" fetchpriority="high">' % srcset_for('hero-phone'))
        head.append('<link rel="preload" as="image" href="assets/img/hero-desktop-1600.webp" imagesrcset="%s" imagesizes="100vw" media="(min-width:900px)" fetchpriority="high">' % srcset_for('hero-desktop'))
        ld = {'@context': 'https://schema.org', '@type': 'Organization', 'name': 'ZAYLORA',
              'description': 'Modest fashion label from India.', 'logo': (URL + '/assets/img/logo-dark-960.webp') if URL else 'assets/img/logo-dark-960.webp'}
        if URL:
            ld['url'] = URL
        head.append('<script type="application/ld+json">%s</script>' % json.dumps(ld, ensure_ascii=False))
    head.append('<style>%s</style>' % CSS)

    page_js = ''
    pj = os.path.join(SRC, 'js', 'pages', name + '.js')
    if os.path.exists(pj):
        page_js = read('js', 'pages', name + '.js')
    js = min_js("'use strict';\n" + APP_JS.replace("'use strict';\n", '', 1) + '\n' + page_js.replace("'use strict';\n", '', 1))
    script_hashes.append(sha256(js))

    noscript = '<noscript><p class="noscript">This site works best with JavaScript turned on. Your bag, filters and checkout need it.</p></noscript>'
    doc = ('<!doctype html>\n<html lang="en">\n<head>\n' + '\n'.join(head) + '\n</head>\n<body>\n'
           + hdr + noscript + '\n' + body + '\n' + ftr + drawers + '\n'
           + '<script type="application/json" id="products-data">%s</script>\n' % products_json
           + '<script>%s</script>\n</body>\n</html>\n' % js)
    write(os.path.join(DIST, name + '.html'), min_html(doc))
    if not noindex:
        sitemap.append(canon)

# ------------------------------------------------------------------ assets (copy only what is used)
final_html = ''.join(open(os.path.join(DIST, p + '.html'), encoding='utf-8').read() for p in pages)
products_text = json.dumps(PRODUCTS)
def referenced(fname):
    stem = re.sub(r'-(480|800|1200|1600|960)\.(webp|png)$', '', fname)
    stem = re.sub(r'\.(webp|png|jpg)$', '', stem)
    return fname in final_html or ('assets/img/' + stem) in final_html or ('"%s"' % stem) in products_text or fname in ('icon-192.png', 'icon-512.png')
os.makedirs(os.path.join(DIST, 'assets', 'img'))
skipped = []
for f in sorted(os.listdir(IMG)):
    if referenced(f):
        shutil.copy(os.path.join(IMG, f), os.path.join(DIST, 'assets', 'img', f))
    else:
        skipped.append(f)
shutil.copytree(os.path.join(ASSETS, 'fonts'), os.path.join(DIST, 'assets', 'fonts'))
for f in ('favicon.ico', 'favicon.svg'):
    shutil.copy(os.path.join(ASSETS, f), os.path.join(DIST, 'assets', f))

# ------------------------------------------------------------------ site files
write(os.path.join(DIST, 'manifest.webmanifest'), json.dumps({
    'name': 'ZAYLORA', 'short_name': 'ZAYLORA', 'start_url': 'index.html', 'display': 'browser',
    'background_color': '#F8F5EF', 'theme_color': '#F8F5EF',
    'icons': [{'src': 'assets/img/icon-192.png', 'sizes': '192x192', 'type': 'image/png'}, {'src': 'assets/img/icon-512.png', 'sizes': '512x512', 'type': 'image/png'}]}, indent=2))
if INDEXABLE:
    sitemap += ['%s/product.html?id=%s' % (URL, p['id']) for p in PRODUCTS]
    write(os.path.join(DIST, 'robots.txt'), 'User-agent: *\nAllow: /\nDisallow: /checkout.html\nDisallow: /confirmation.html\nDisallow: /account.html\n\nSitemap: %s/sitemap.xml\n' % URL)
    write(os.path.join(DIST, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
          + ''.join('  <url><loc>%s</loc></url>\n' % html.escape(u) for u in sitemap) + '</urlset>\n')
else:
    write(os.path.join(DIST, 'robots.txt'), 'User-agent: *\nDisallow: /\n')

uniq = lambda xs: sorted(set(xs))
script_src = ' '.join("'%s'" % h for h in uniq(script_hashes))
CSP = ("default-src 'self'; script-src 'self' %s; style-src 'self' '%s'; style-src-elem 'self' '%s'; style-src-attr 'unsafe-inline'; "
       "img-src 'self' data:; font-src 'self'; connect-src 'self'; form-action 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'") % (script_src, STYLE_HASH, STYLE_HASH)
SEC = {'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'X-Frame-Options': 'DENY',
       'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()', 'Content-Security-Policy': CSP,
       'Strict-Transport-Security': 'max-age=31536000'}
lines = ['/*'] + ['  %s: %s' % kv for kv in SEC.items()]
lines += ['', '/*.html', '  Cache-Control: public, max-age=0, must-revalidate', '', '/assets/fonts/*', '  Cache-Control: public, max-age=31536000, immutable', '',
          '/assets/img/*', '  Cache-Control: public, max-age=604800']
write(os.path.join(DIST, '_headers'), '\n'.join(lines) + '\n')
write(os.path.join(DIST, 'vercel.json'), json.dumps({
    'cleanUrls': False, 'trailingSlash': False,
    'headers': [{'source': '/(.*)', 'headers': [{'key': k, 'value': v} for k, v in SEC.items()]},
                {'source': '/assets/fonts/(.*)', 'headers': [{'key': 'Cache-Control', 'value': 'public, max-age=31536000, immutable'}]},
                {'source': '/assets/img/(.*)', 'headers': [{'key': 'Cache-Control', 'value': 'public, max-age=604800'}]}]}, indent=2))
write(os.path.join(DIST, 'netlify.toml'), '[build]\n  publish = "."\n')

size = sum(os.path.getsize(os.path.join(dp, f)) for dp, _, fs in os.walk(DIST) for f in fs)
print('built %d pages -> %s' % (len(pages), DIST))
print('mode: %s | %s | dist size %.1f MB' % ('indexable' if INDEXABLE else 'noindex (demo)', URL or 'relative URLs', size / 1048576))
print('inline script hashes: %d, style hash: 1' % len(uniq(script_hashes)))
if skipped:
    print('not copied (unused): %s' % ', '.join(skipped))
