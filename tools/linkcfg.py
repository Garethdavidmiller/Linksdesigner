"""The link being worked on, for the solvers: the same links/<LINK>/link.json tools/link.mjs reads. LINK=cea-26 unless said."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
LINK_DIR = os.path.join(HERE, '..', 'links', os.environ.get('LINK', 'cea-26'))
S = json.load(open(os.path.join(LINK_DIR, 'link.json'), encoding='utf-8'))
L, COVER = S['lines'], set(S['coverLines']); WORK = [k for k in range(1, L + 1) if k not in COVER]
WD = ['mon', 'tue', 'wed', 'thu', 'fri']
_each = lambda o: {'sun': o['sun'], **{d: o['weekday'] for d in WD}, 'sat': o['sat']}
ON, EARLY = _each(S['heads']), _each(S['earlies'])          # duties a day, and how many of them are earlies
CONTRACT = len(WORK) * S['contractHours'] * 60               # Monday-to-Saturday minutes a week
MAX_DUTIES = int(S['daysCeiling'] * L * 7 / 365 - S['coverWeekDuties'] * len(COVER) + 1e-9)
_m = lambda t: int(t[:2]) * 60 + int(t[3:])
OPEN = {c: _m(v[0]) for c, v in S['hours'].items()}; CLOSE = {c: _m(v[1]) for c, v in S['hours'].items()}
OFFICE = S['office']
