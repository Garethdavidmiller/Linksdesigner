"""DRAW ONE PRESENTATION (22 Dec 2026): python3 deck-draw.py <deck.json> <out.pptx>. deck.mjs writes the words and runs this.

Everything is a real PowerPoint title, table, chart or text box, so a slide can be edited. NOTHING IS LEFT TO SPILL: each text is measured
in Inter before it is drawn, takes the largest size that fits its box, and stops the build if the smallest does not. Needs python-pptx,
Pillow and the Inter fonts (apt install fonts-inter).

THE LOOK IS SATIN 1.1's, as the sheets' is, and its colours are READ FROM styles/satin.css, so a slide and a sheet cannot drift apart: green
better, orange worse, gold today, purple the design, navy structure. A tile is a colour's quiet tint with its edge."""
import glob, io, json, math, os, re, sys
from functools import lru_cache
from PIL import Image, ImageFont
from pptx import Presentation
from pptx.chart.data import CategoryChartData
from pptx.dml.color import RGBColor
from pptx.enum.chart import XL_CHART_TYPE, XL_LEGEND_POSITION, XL_LABEL_POSITION
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.oxml.ns import qn
from pptx.util import Emu, Inches, Pt

HERE = os.path.dirname(os.path.abspath(__file__)); ICON = lambda n: os.path.join(HERE, 'styles', 'icons', f'{n}.png')
LAB = {k: (float(l) / 100, float(c) * math.cos(math.radians(float(h or 0))), float(c) * math.sin(math.radians(float(h or 0)))) for k, l, c, h in
       re.findall(r'--([a-z-]+): oklch\(([\d.]+)% ([\d.]+) ([\d.]+)(?:deg)?\)', open(os.path.join(HERE, 'styles', 'satin.css')).read())}


def mix(name, pct=100):
    """A Satin colour as hex, `pct` of it in white, mixed in OKLAB as the stylesheet mixes it."""
    l, a, b = (v * pct / 100 + w * (1 - pct / 100) for v, w in zip(LAB[name], (1, 0, 0)))
    p, q, r = ((l + x * a + y * b) ** 3 for x, y in ((.3963377774, .2158037573), (-.1055613458, -.0638541728), (-.0894841775, -1.291485548)))
    lin = (4.0767416621 * p - 3.3077115913 * q + .2309699292 * r, -1.2684380046 * p + 2.6097574011 * q - .3413193965 * r, -.0041960863 * p - .7034186147 * q + 1.707614701 * r)
    return ''.join(f'{round(255 * max(0, min(1, 12.92 * v if v <= .0031308 else 1.055 * v ** (1 / 2.4) - .055))):02X}' for v in lin)


NAVY, INK, GREY, RULE, WHITE, LINKS = mix('navy'), mix('ink'), mix('mid'), mix('rule'), 'FFFFFF', mix('links')
WORD = {'good': mix('good-ink'), 'cost': mix('cost-ink'), 'links': LINKS, 'navy': NAVY, 'late': mix('late')}
EDGE = {'good': 34, 'cost': 50, 'links': 34, 'navy': 13, 'late': 46}; VERDICT = {'better': 'good', 'worse': 'cost'}
rgb, LEFT, CENTRE, LINE = RGBColor.from_string, PP_ALIGN.LEFT, PP_ALIGN.CENTER, 1.22


@lru_cache(None)
def face(bold):
    found = [f for d in ('/usr/share/fonts', os.path.expanduser('~/.fonts'), '/Library/Fonts') for e in ('otf', 'ttf') for f in glob.glob(f'{d}/**/Inter-{"Bold" if bold else "Regular"}.{e}', recursive=True)]
    if not found: raise SystemExit('deck-draw: the Inter fonts are not installed, so nothing can be measured. apt install fonts-inter')
    return ImageFont.truetype(found[0], 200)


@lru_cache(None)
def wide(text, size, bold): return face(bold).getlength(text.replace('\u2060', '')) * size / 200 / 72 * 1.02   # inches, and 2% for another machine's spacing


def lines(text, size, bold, w):
    out = ['']
    for part in text.split(' '):
        joined = f'{out[-1]} {part}'.strip()
        if wide(joined, size, bold) <= w: out[-1] = joined
        elif wide(part, size, bold) > w: return 99
        else: out.append(part)
    return len(out)


def fit(paras, w, h, big, small, gap=0):
    """The largest step down from `big` at which every paragraph fits. paras: [(text, bold, scale)]."""
    size = big
    while size >= small:
        if sum(lines(t, size * k, b, w) * size * k * LINE / 72 for t, b, k in paras) + gap * (len(paras) - 1) <= h: return size
        size -= .5
    raise SystemExit(f'deck-draw: this does not fit its place at {small} point: “{" / ".join(t for t, _, _ in paras)}”')


def tail(t):
    """The last three words kept together, so no line is one word alone."""
    w = t.split(' '); return t if len(w) < 9 else ' '.join(w[:-3]) + ' ' + '\u00a0'.join(w[-3:])


def put(frame, paras, size, align=LEFT, anchor=MSO_ANCHOR.TOP, gap=0):
    """paras: [(text, bold, colour, scale)] into a text frame with no margins."""
    frame.word_wrap = True; frame.vertical_anchor = anchor
    frame.margin_left = frame.margin_right = frame.margin_top = frame.margin_bottom = 0
    for i, (text, bold, colour, k) in enumerate(paras):
        p = frame.paragraphs[0] if i == 0 else frame.add_paragraph(); p.alignment = align
        if i and gap: p.space_before = Pt(gap * 72)
        r = p.add_run(); r.text = re.sub(r'(?<=\w)-(?=\w)', '\u2011', text);   # “six-day” is never split at its hyphen
        f = r.font; f.size = Pt(round(size * k, 1)); f.bold = bold; f.name = 'Inter'; f.color.rgb = rgb(colour); r._r.get_or_add_rPr().set('lang', 'en-GB')


class Deck:
    def __init__(self, d):
        self.d, self.p = d, Presentation(); self.p.slide_width, self.p.slide_height = Inches(10), Inches(5.625)
        self.p.core_properties.title, self.p.core_properties.author, self.p.core_properties.language = d['title'], 'Marylebone link design', 'en-GB'

    def text(self, x, y, w, h, paras, big, small=None, align=LEFT, anchor=MSO_ANCHOR.TOP, gap=0):
        size = fit([(t, b, k) for t, b, _, k in paras], w, h, big, small or big, gap)
        put(self.s.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h)).text_frame, paras, size, align, anchor, gap)

    def box(self, x, y, w, h, fill, shape=MSO_SHAPE.ROUNDED_RECTANGLE, radius=.09, edge=None):
        b = self.s.shapes.add_shape(shape, Inches(x), Inches(y), Inches(w), Inches(h)); b.fill.solid(); b.fill.fore_color.rgb = rgb(fill); b.shadow.inherit = False
        if edge: b.line.color.rgb = rgb(edge); b.line.width = Pt(.75)
        else: b.line.fill.background()
        if shape == MSO_SHAPE.ROUNDED_RECTANGLE: b.adjustments[0] = min(.5, radius / min(w, h))
        b._element.remove(b._element.find(qn('p:style'))); b._element.nvSpPr.cNvPr.set('descr', ''); return b   # the style carries a shadow

    def tile(self, x, y, w, h, c='navy', tint=None): return self.box(x, y, w, h, mix(c, tint or (4 if c == 'navy' else 8)), edge=mix(c, EDGE[c]))

    def mark(self, x, y, d, c, icon=None, glyph=None):
        """An icon or a mark on its own small tile, in the colour of what it says."""
        b = self.box(x, y, d, d, mix(c, 14), radius=d * .26, edge=mix(c, max(EDGE[c], 40)))
        if glyph: put(b.text_frame, [(glyph, True, WORD[c], 1)], round(d * 40), CENTRE, MSO_ANCHOR.MIDDLE)
        if icon:
            i = Image.open(ICON(icon)).convert('RGBA'); ink = Image.new('RGBA', i.size, '#' + WORD[c]); ink.putalpha(i.getchannel('A')); out = io.BytesIO(); ink.save(out, 'PNG'); out.seek(0); self.picture(out, x + d * .22, y + d * .22, d * .56)

    def under(self, b): self.s.shapes._spTree.remove(b._element); self.s.shapes._spTree.insert(2, b._element)

    def rule(self, x, y, w, colour, thick=.028): self.box(x, y, w, thick, colour, MSO_SHAPE.RECTANGLE)

    def picture(self, path, x, y, w, alt=''): self.s.shapes.add_picture(path, Inches(x), Inches(y), Inches(w))._element.nvPicPr.cNvPr.set('descr', alt)

    def slide(self, x):
        self.s = self.p.slides.add_slide(self.p.slide_layouts[5]); self.x = x; ends = x['kind'] in ('cover', 'close'); t = self.s.shapes.title
        self.s.background.fill.solid(); self.s.background.fill.fore_color.rgb = rgb(WHITE)
        if ends: self.under(self.box(0, 0, 10, 2.72 if x['kind'] == 'cover' else 2.62, mix('links', 7), MSO_SHAPE.RECTANGLE))   # behind the title
        box, big, small = ((.5, 1.75, 8.8, .9), 44 if x['kind'] == 'cover' else 38, 28) if ends else ((.5, .3, 9, .62), 28, 20)
        t.left, t.top, t.width, t.height = (Inches(v) for v in box); put(t.text_frame, [(x['title'], True, NAVY, 1)], fit([(x['title'], True, 1)], box[2], box[3], big, small), LEFT, MSO_ANCHOR.MIDDLE)
        if self.d['draft']: self.box(7.9 if ends else 8.35, .12, 1.6 if ends else 1.15, .24, mix('cost', 14), edge=mix('cost', 50)); self.text(7.9 if ends else 8.35, .12, 1.6 if ends else 1.15, .24, [('DRAFT', True, WORD['cost'], 1)], 10, align=CENTRE, anchor=MSO_ANCHOR.MIDDLE)
        if not ends:
            self.text(.5, .93, 9, .36, [(x['sub'], False, GREY, 1)], 15, 12, anchor=MSO_ANCHOR.MIDDLE)
            self.rule(.5, 1.33, 9, NAVY); self.tile(.5, 4.55, 9, .6, 'links'); self.text(.7, 4.57, 8.6, .56, [(tail(x['bar']), True, NAVY, 1)], 14, 11, anchor=MSO_ANCHOR.MIDDLE); self.text(.5, 5.25, 9, .22, [(x['tag'], False, GREY, 1)], 9, 7)
        getattr(self, x['kind'])(x)
        self.s.notes_slide.notes_text_frame.text = x['notes']

    def cover(self, x): self.mark(.5, .75, .8, 'links', x['icon']); self.rule(0, 2.72, 10, LINKS, .045); self.text(.5, 2.9, 9, .5, [(x['sub'], False, INK, 1)], 20, 15); self.text(.5, 4.85, 9, .35, [(x['foot'], False, GREY, 1)], 13, 11)

    def close(self, x):
        self.mark(.5, .75, .8, 'links', x['icon']); self.rule(0, 2.62, 10, LINKS, .045)
        self.text(.5, 2.85, 8.9, 1.8, [(f'{i + 1}.  {t}' if x['numbered'] else f'•  {t}', False, INK, 1) for i, t in enumerate(x['lines'])], 18, 14, gap=.08)
        self.text(.5, 4.85, 8.9, .35, [(x['foot'], False, GREY, 1)], 13, 11)

    def tiles(self, x):
        n = len(x['tiles']); g = .15; w = (9 - g * (n - 1)) / n
        for i, t in enumerate(x['tiles']):
            a = .5 + i * (w + g); self.tile(a, 1.6, w, 2.6)
            self.text(a + .05, 1.85, w - .1, .75, [(t['big'], True, NAVY, 1)], 30, 22, CENTRE, MSO_ANCHOR.MIDDLE)
            self.text(a + .05, 2.8, w - .1, .6, [(l, True, INK, 1) for l in t['label']], 14, 11.5, CENTRE); self.text(a + .04, 3.55, w - .08, .45, [(t['small'], False, GREY, 1)], 12, 10, CENTRE)

    def icons(self, x):
        for i, t in enumerate(x['items']): y = 1.52 + i * .76; self.mark(.5, y, .52, 'navy', t['icon']); self.text(1.2, y - .04, 8.3, .3, [(t['head'], True, INK, 1)], 16, 13); self.text(1.2, y + .26, 8.3, .28, [(t['text'], False, GREY, 1)], 13, 11)

    def status(self, x):
        step = 2.95 / len(x['items'])
        for i, t in enumerate(x['items']): y = 1.51 + i * step; self.mark(.5, y, .44, 'good' if t['ok'] else 'cost', glyph='✓' if t['ok'] else '?'); self.text(1.1, y - .04, 8.4, .28, [(t['head'], True, INK, 1)], 15, 12); self.text(1.1, y + .23, 8.4, .25, [(t['text'], False, GREY, 1)], 12, 10.5)

    def grid(self, x, rows, top, room, widths, big, small, header):
        """One native table. rows: [label, today, now, mark]."""
        h = room / (len(rows) + header); t = self.s.shapes.add_table(len(rows) + 1, 3, Inches(.5), Inches(top), Inches(9), Inches(room)).table
        pr = t._tbl.tblPr; [pr.set(k, '0') for k in ('bandRow',)]; pr.find(qn('a:tableStyleId')).text = '{2D5ABB26-0587-4C30-8999-92F81FD0307C}'   # no style: the fills below are all it has
        for c, w in zip(t.columns, widths): c.width = Inches(w)
        t.rows[0].height = Inches(h * header)
        for r in list(t.rows)[1:]: r.height = Inches(h)
        size = min(fit([(r[0], False, 1)], widths[0] - .3, h, big, small) for r in rows); now = min(fit([(sign(r[3]) + r[2], True, 1)], widths[2] - .1, h, big + 2, small) for r in rows); then = min(fit([(r[1], False, 1)], widths[1] - .1, h, big + 1, small) for r in rows)
        for j, head in enumerate(['', *x['head']]):   # today is underlined in gold and the design in purple, as on the sheets
            self.cell(t.cell(0, j), head, True, NAVY, min(size, 13), None, LEFT if j == 0 else CENTRE, widths[j], h * header, (NAVY, 1.25) if j == 0 else (mix('now'), 3) if j == 1 else (LINKS, 3))
        for i, r in enumerate(rows):
            v = VERDICT.get(r[3]); last = (RULE, .75)
            self.cell(t.cell(i + 1, 0), r[0], False, INK, size, None, LEFT, widths[0], h, last); self.cell(t.cell(i + 1, 1), r[1], False, GREY, then, None, CENTRE, widths[1], h, last)
            self.cell(t.cell(i + 1, 2), sign(r[3]) + r[2], True, WORD.get(v, NAVY), now, v and mix(v, 11), CENTRE, widths[2], h, (mix(v, EDGE[v]), .75) if v else last)

    def cell(self, c, text, bold, colour, size, fill, align, w, h, under):
        """A cell of a native table: no box round it, a rule under it, and a tint where it carries a verdict."""
        c.fill.solid() if fill else c.fill.background()
        if fill: c.fill.fore_color.rgb = rgb(fill)
        pr = c._tc.get_or_add_tcPr(); ln = pr.makeelement(qn('a:lnB'), {'w': str(int(Pt(under[1])))}); f = ln.makeelement(qn('a:solidFill'), {}); f.append(f.makeelement(qn('a:srgbClr'), {'val': under[0]})); ln.append(f); pr.insert(0, ln)
        if text: size = fit([(text, bold, 1)], w - (.3 if align == LEFT else .1), h, size, 8.5); put(c.text_frame, [(text, bold, colour, 1)], size, align)
        else: put(c.text_frame, [(' ', False, colour, 1)], size, align)
        c.vertical_anchor = MSO_ANCHOR.MIDDLE; c.margin_top = c.margin_bottom = 0; c.margin_left = Inches(.2 if align == LEFT else .05); c.margin_right = Inches(.05)

    def table(self, x): n = len(x['rows']); self.grid(x, [[r['label'], r['today'], r['now'], r['mark']] for r in x['rows']], 1.42, 2.98, [4.75, 1.95, 2.3], 16 if n < 4 else 14, 11, .75)
    def glance(self, x): self.grid(x, [[*r, ''] for r in x['rows']], 1.42, 3.02, [4.4, 2.2, 2.4], 11.5, 9.5, 1)

    def times(self, x):
        self.tile(.5, 1.5, 3.6, 2.9, 'good'); self.mark(.7, 1.62, .45, 'good', 'check'); self.text(1.28, 1.62, 2.75, .45, [(f'You work these today ({len(x["known"])})', True, WORD['good'], 1)], 14, 12, anchor=MSO_ANCHOR.MIDDLE)
        half = max(5, -(-len(x['known']) // 2))
        for i, part in enumerate((x['known'][:half], x['known'][half:])):
            if part: self.text(.75 + i * 1.67, 2.2, 1.62, 2.12, [(t, False, INK, 1) for t in part], 16, 11.5, gap=.04)
        self.tile(4.3, 1.5, 5.2, 2.9, 'links'); self.mark(4.5, 1.62, .45, 'links', 'star'); self.text(5.1, 1.62, 4.3, .45, [(f'New times ({x["freshCount"]})', True, LINKS, 1)], 14, 12, anchor=MSO_ANCHOR.MIDDLE)
        self.text(4.55, 2.2, 4.8, 2.12, [(t, False, INK, 1) for t in x['fresh']] or [('None. You know them all.', False, INK, 1)], 15, 11.5, gap=.09)

    def strip(self, x): self.picture(self.d['strip'], .5, 1.5, 9, x['alt'])

    def cards(self, x):
        n = len(x['cards']); rows = -(-n // 2); g = .1; h = (2.95 - g * (rows - 1)) / rows
        size = min(fit([(c['head'], True, 1.12), (tail(c['text']), False, 1)], 4.16, h - .08, 12.5, 10) for c in x['cards'])   # one size for all
        for i, c in enumerate(x['cards']): a = .5 + (i % 2) * 4.56; y = 1.48 + (i // 2) * (h + g); self.tile(a, y, 4.44, h, 'cost'); self.text(a + .15, y + .04, 4.16, h - .08, [(c['head'], True, INK, 1.12), (tail(c['text']), False, INK, 1)], size, anchor=MSO_ANCHOR.MIDDLE)

    def chart(self, x):
        d = CategoryChartData(number_format='0.0'); d.categories = x['groups']; [d.add_series(s['name'], s['values']) for s in x['series']]
        f = self.s.shapes.add_chart(XL_CHART_TYPE.COLUMN_CLUSTERED, Inches(.5), Inches(1.42), Inches(9), Inches(3), d); c = f.chart
        f._element.nvGraphicFramePr.cNvPr.set('descr', '. '.join(f'{s["name"]}: ' + ', '.join(f'{g} {v:.1f}' for g, v in zip(x['groups'], s['values'])) for s in x['series']))
        c.font.name, c.font.size, c.has_legend = 'Inter', Pt(13), True; c.font.color.rgb = rgb(INK); c.legend.position, c.legend.include_in_layout = XL_LEGEND_POSITION.TOP, False
        c.value_axis.visible = c.value_axis.has_major_gridlines = False; c.value_axis.minimum_scale = 0; p = c.plots[0]; p.gap_width, p.overlap, p.has_data_labels = 60, 0, True; p.data_labels.position, p.data_labels.number_format, p.data_labels.number_format_is_linked = XL_LABEL_POSITION.OUTSIDE_END, '0.0', False
        for s, col in zip(p.series, (mix('now'), LINKS)): s.format.fill.solid(); s.format.fill.fore_color.rgb = rgb(col)

    def ticks(self, x):
        n = len(x['items']); step = min(.52, 2.96 / n); h = step - .05
        for i, t in enumerate(x['items']):
            y = 1.48 + i * step; fill, g = {'tick': ('good', '✓'), 'plus': ('navy', '+'), 'minus': ('cost', '−'), 'dot': ('navy', None)}[t['mark']]
            if g: self.mark(.5, y + (h - .34) / 2, .34, fill, glyph=g)
            else: self.box(.6, y + (h - .12) / 2, .12, .12, WORD[fill], MSO_SHAPE.OVAL)
            self.text(1, y, 8.5, h, [(t['text'], False, INK, 1)], 15, 10, anchor=MSO_ANCHOR.MIDDLE)

    def panels(self, x):
        paras = {k: [q for it in x[k]['items'] for q in ((it['head'], True, INK, 1.15), (tail(it['text']), False, GREY, 1))] or [('Nothing these figures show.', False, GREY, 1)] for k in ('left', 'right')}
        size = min(fit([(t, b, s) for t, b, _, s in p], 3.95, 2.42, 13, 10, .05) for p in paras.values())
        for a, side, col in ((.5, 'left', 'good'), (5.1, 'right', 'cost')):
            self.tile(a, 1.47, 4.4, 2.93, col); self.text(a + .22, 1.55, 3.95, .35, [(x[side]['head'], True, WORD[col], 1)], 16, 14)
            self.text(a + .22, 1.93, 3.95, 2.42, paras[side], size, gap=.05)


def sign(m): return {'better': '✓ ', 'worse': '▲ '}.get(m, '')


if __name__ == '__main__':
    d = json.load(open(sys.argv[1], encoding='utf-8')); deck = Deck(d)
    for x in d['slides']: deck.slide(x)
    deck.p.save(sys.argv[2])
