#!/usr/bin/env python3
"""Bundle the admin prototype into dist/: index.html, app.js (all of src/ in load order), img/ and local.html."""
import glob
import os
import shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src')
DIST = os.path.join(ROOT, 'dist')

parts = (
    [os.path.join(SRC, 'data.js'), os.path.join(SRC, 'store.js')]
    + sorted(glob.glob(os.path.join(SRC, 'templates', '*.js')))
    + sorted(glob.glob(os.path.join(SRC, 'screens', '*.js')))
    + [os.path.join(SRC, 'app.js')]
)
prelude = ('// Nivasi admin prototype. Built by tools/build.py from src/.\n'
           'const { html, render, Component } = htmPreact;\nconst T = {};\nconst SC = {};\n')
os.makedirs(DIST, exist_ok=True)
with open(os.path.join(DIST, 'app.js'), 'w', encoding='utf-8') as out:
    out.write(prelude)
    for p in parts:
        out.write('\n// ---- ' + os.path.relpath(p, ROOT) + '\n')
        out.write(open(p, encoding='utf-8').read())
shutil.copy(os.path.join(ROOT, 'index.html'), os.path.join(DIST, 'index.html'))
shutil.rmtree(os.path.join(DIST, 'img'), ignore_errors=True)
shutil.copytree(os.path.join(ROOT, 'img'), os.path.join(DIST, 'img'))

# Local preview page: the artifact host adds the doctype and head at publish time, so add them here for local testing.
page = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
with open(os.path.join(DIST, 'local.html'), 'w', encoding='utf-8') as f:
    f.write('<!doctype html><html lang="en"><head><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">'
            '<style>:root{color-scheme:light}body{margin:0;font:14px system-ui}[hidden]{display:none!important}</style></head><body>'
            + page + '</body></html>')
print('built', len(parts), 'files ->', os.path.relpath(DIST, ROOT))
