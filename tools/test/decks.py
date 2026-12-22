"""THE PRESENTATIONS, DRAWN (about 20 seconds; needs `pip install python-pptx pillow` and the Inter fonts). deck.test.mjs reads the words;
this draws every design's two decks, reads them back out of the .pptx, and checks that text with no room stops the build."""
import json, os, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
from pptx import Presentation
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); SHEETS = os.path.join(ROOT, 'links', 'cea-26', 'sheets'); tmp = tempfile.mkdtemp(); bad = 0
STRIP = os.path.join(tempfile.mkdtemp(), 'strip.png'); Image.new('RGB', (3400, 1080), 'white').save(STRIP)   # the picture of the weeks, its size only: a browser draws the real one
def ok(c, what):
    global bad; print(('ok   ' if c else 'FAIL ') + what); bad += not c
js = '''import { decks, whoIs } from "%s/deck.mjs"; import { shippedDesigns } from "%s/tools/report-data.mjs"; import { writeFileSync } from "node:fs";
for (const d of shippedDesigns()) { const { patterns, who } = whoIs(d.name); for (const [k, x] of Object.entries(decks(patterns, who))) writeFileSync(`%s/${who.code}-${k}.json`, JSON.stringify({ ...x, strip: "%s" })); }''' % (SHEETS, ROOT, tmp, STRIP)
r = subprocess.run(['node', '--input-type=module', '-e', js], cwd=ROOT, capture_output=True, text=True); r.returncode and sys.exit(r.stderr[-800:])
draw = lambda f: subprocess.run([sys.executable, os.path.join(SHEETS, 'deck-draw.py'), f, f.replace('.json', '.pptx')], capture_output=True, text=True, env={**os.environ, 'PYTHONDONTWRITEBYTECODE': '1'})
files = sorted(os.path.join(tmp, f) for f in os.listdir(tmp))
with ThreadPoolExecutor(3) as ex: done = list(ex.map(draw, files))
ok(len(files) == 36 and not any(d.returncode for d in done), f'{len(files)} presentations drawn' + ''.join([f'\n     {os.path.basename(f)}: {d.stderr.strip()[-200:]}' for f, d in zip(files, done) if d.returncode][:3]))
if bad: sys.exit(1)
def said(shape): return [c.text for row in shape.table.rows for c in row.cells] if shape.has_table else [p.text for p in shape.text_frame.paragraphs] if shape.has_text_frame else []
lost, plain = [], lambda t: t.replace('\u00a0', ' ').replace('\u2011', '-').strip()
for f in files:
    d, p = json.load(open(f)), Presentation(f.replace('.json', '.pptx'))
    for x, s in zip(d['slides'], p.slides, strict=True):
        text = {plain(t) for sh in s.shapes for t in said(sh)}
        for t in [x['title'], x.get('sub'), x.get('bar'), *[c[k] for c in x.get('cards', []) for k in ('head', 'text')], *[r['label'] for r in x.get('rows', []) if isinstance(r, dict)]]:
            if t and plain(t) not in text: lost.append(f'{os.path.basename(f)}: {t}')
        if plain(s.shapes.title.text) != plain(x['title']) or s.notes_slide.notes_text_frame.text != x['notes']: lost.append(f'{os.path.basename(f)}: title or notes of “{x["title"]}”')
        if any(sh.left < 0 or sh.top < 0 or sh.left + sh.width > p.slide_width or sh.top + sh.height > p.slide_height for sh in s.shapes): lost.append(f'{os.path.basename(f)}: something is off the slide, “{x["title"]}”')
ok(not lost, 'every title, line, table and note is on its slide, and nothing is off the edge' + ''.join(f'\n     {t}' for t in lost[:6]))
d = json.load(open(files[0])); d['slides'][1]['bar'] = 'Too long to fit under any slide. ' * 12; json.dump(d, open(f'{tmp}/long.json', 'w')); r = draw(f'{tmp}/long.json')
ok(r.returncode != 0 and 'does not fit' in r.stderr and not os.path.exists(f'{tmp}/long.pptx'), 'a line too long for its place stops the build')
print('decks: ' + (f'{bad} FAILED' if bad else 'all as they should be')); sys.exit(1 if bad else 0)
