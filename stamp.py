#!/usr/bin/env python3
"""Stamp css/js links with a content hash so browsers never use a stale copy.

Run after editing css/style.css, js/main.js or js/publications.js:

    python3 stamp.py
"""
import hashlib, glob, re, os

def digest(path):
    return hashlib.sha1(open(path, 'rb').read()).hexdigest()[:8]

assets = {
    'css/style.css': digest('css/style.css'),
    'js/main.js': digest('js/main.js'),
    'js/publications.js': digest('js/publications.js'),
}
changed = 0
for page in sorted(glob.glob('*.html')):
    src = open(page).read()
    out = src
    for asset, h in assets.items():
        out = re.sub(r'(?<=["\'])' + re.escape(asset) + r'(?:\?v=[0-9a-f]+)?(?=["\'])',
                     f'{asset}?v={h}', out)
    if out != src:
        open(page, 'w').write(out)
        changed += 1
print('stamped', len(assets), 'assets in', changed, 'page(s):',
      ', '.join(f'{a}?v={h}' for a, h in assets.items()))
