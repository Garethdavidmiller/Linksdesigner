# Shared definitions for the exact repair solver (model.py). Adapted from docs/links-24/tooling/exact (removed 7 Nov 2026; `git checkout 924b9dbc -- docs/links-24` restores it), whose
# model was checked against the sheets' own code (its check_model.py); this one is checked the same way, against the
# JS judge itself (verdict.mjs, check_model.py). Paths are relative to this folder.
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TOOLING = os.path.join(HERE, '..')
DAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']
WD = ['mon', 'tue', 'wed', 'thu', 'fri']
import sys; sys.path.insert(0, TOOLING)
import linkcfg
from linkcfg import L as LINES, CONTRACT, MAX_DUTIES, LINK_DIR   # the link's own shape (links/<LINK>/link.json)
def mins(t): h, m = t.split(':'); return int(h) * 60 + int(m)
def st(s): return mins(s.split('-')[0])
def en(s):
    a, b = s.split('-'); a, b = mins(a), mins(b); return b if b > a else b + 1440
def dur(s): return en(s) - st(s)
def load(f):
    j = json.load(open(f)); return j.get('patterns', j)
def times_of(p): return {p[k][d] for k in p for d in DAYS if p[k][d] not in ('RD', 'SPARE', 'OFF')}
def spare_lines(p): return {int(k) for k in p if all(p[k][d] == 'SPARE' for d in DAYS)}
_wk = lambda o: {'wk': o['weekday'], 'sat': o['sat'], 'sun': o['sun']}
OPEN, CLOSE = _wk(linkcfg.OPEN), _wk(linkcfg.CLOSE)
def cls(d): return 'sun' if d == 'sun' else 'sat' if d == 'sat' else 'wk'
EARLY = lambda v: 300 <= st(v) < 420           # link-designer-fatigue.js isEarlyStart: 05:00-07:00
# the plan's ticket office (report-data.mjs OFFICE.plan): Mon-Fri and Saturday are fixed pairs; Sunday is any two
# identical 07:15 earlies and two identical lates to 22:30 (rosteredPairs)
PAIRS_FIXED = {c: tuple(t for t, _ in linkcfg.OFFICE[k]) for c, k in (('wk', 'weekday'), ('sat', 'sat'))}
TODAY = sorted(times_of(json.load(open(os.path.join(LINK_DIR, linkcfg.S['today'])))['today']))
# link.json's `repair`: other times a repair may use, and designs whose times it may use. The 26-line link's times include
# Even Keel's, kept when that design was deleted (8 Nov 2026), so every repair already run comes out the same.
REPAIR = linkcfg.S.get('repair', {})
LEAST = linkcfg.S['least']; CLOSER = f"{linkcfg.S['weekdayCloserFrom']}-{linkcfg.S['hours']['weekday'][1]}"   # the one weekday closer a repair may use
def universe(base):
    """The shift times a repair may use: the design's own, today's, and link.json's `repair` times and designs."""
    u = times_of(base) | set(TODAY) | set(REPAIR.get('times', []))
    for f in REPAIR.get('designs', []): u |= times_of(load(os.path.join(LINK_DIR, 'designs', f)))
    return sorted(u, key=lambda s: (st(s), en(s)))
