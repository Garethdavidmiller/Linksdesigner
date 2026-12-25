"""THE SOLVERS STILL FIND WHAT THEY FOUND (about 15 seconds; needs `pip install ortools pulp`).
1. exact-rota.py rebuilds Clockface and Short Working, cell for cell, from the recipes in its own header.
2. The chosen link, Balanced V6, fits the model with its own floors, and with one tighter it does not.
3. The same solver, on links/_example-28's settings alone, lays a 28-line rota that the judge says can be run.
4. The repair model's train profile is the engine's (engine/demand.js), which Python cannot import.
5. exact-floor.py really runs on the pulp installed (25 December 2026; about 10 seconds more). Importing pulp was not enough:
   pulp 4 imports, and the script then stopped at its first variable. Tested on pulp 3.3.2 and 4.3.1."""
import hashlib, json, os, re, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
HERE = os.path.dirname(os.path.abspath(__file__)); TOOLS = os.path.join(HERE, '..'); LINK = os.path.join(TOOLS, '..', 'links', 'cea-26')
try: import ortools, pulp  # noqa: F401
except ImportError: sys.exit('solvers: pip install ortools pulp')
DAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']; tmp = tempfile.mkdtemp()
def fp(f):
    p = json.load(open(f))['patterns']
    return hashlib.sha256(json.dumps([[p[k][d] for d in DAYS] for k in sorted(p, key=int)], separators=(',', ':')).encode()).hexdigest()[:8]
def solve(name, table, env, secs=60):
    out = f'{tmp}/{name}.json'
    r = subprocess.run([sys.executable, 'exact-rota.py', table, out, str(secs)], cwd=TOOLS, env={**os.environ, **env}, capture_output=True, text=True)
    return out if os.path.exists(out) else sys.exit(f'{name}: no rota\n{r.stdout[-400:]}{r.stderr[-400:]}')
g = lambda n: os.path.join(LINK, 'grids', n); t = lambda n: os.path.join(LINK, 'results', n)
both = dict(LV_BEST='28', LV_FOUR='15', LV_WORST='20', FF11_FIXED='9', FF11_WORST='12', ISO='4', GAP='5', BLOCK='5', FAMILY='1', CLOSE_APART='2',
            OBJ='gentle', GENTLE_STARTS='15:45', GENTLE_SHARED='0', WORKERS='2')
clockface = dict(both, H55='3405', H7='3010', HEAVY='2520', LIGHT='1530', REST='875', FF17='-3', ONE_MIN='18', SKELETON=g('even-step.json'), NEAR=g('even-step.json'), NEAR_CAP='330110')
working = dict(both, H55='3410', H7='3100', HEAVY='2550', LIGHT='1470', REST='860', FF17='0', ONE_MIN='19', SKELETON=g('short-run.json'), NEAR=g('short-run.json'), NEAR_CAP='327825')
bad = 0
def ok(c, what):
    global bad; print(('ok   ' if c else 'FAIL ') + what); bad += not c
with ThreadPoolExecutor(2) as ex:
    a = ex.submit(solve, 'clockface', t('clockface-table.json'), clockface); b = ex.submit(solve, 'short-working', t('short-working-table.json'), working)
    ok(fp(a.result()) == '62abf5eb', f'Clockface rebuilt: {fp(a.result())}'); ok(fp(b.result()) == 'be95ed62', f'Short Working rebuilt: {fp(b.result())}')
v6 = dict(COVER_EDGE='3', DUTIES_MIN='3', DUTIES_MAX='6', REST='860', LV_WORST='19', LV_BEST='30', BEST_LEN='30', LV_FOUR='14', FF11_FIXED='9', FF11_WORST='18', ISO='11', GAP='6',
          WEEKENDS='6', HEAVY='2575', LIGHT='1470', H7='3060', H55='3515', MIXED='3', BF='3', BW='5', BLOCK='5', FF17='-3', SWITCH_REST='2', FIX=t('balanced-v6.json'), WORKERS='4')
def fits(env): return subprocess.run([sys.executable, 'exact-rota.py', t('balanced-v7-table.json'), f'{tmp}/v6.json', '60'], cwd=TOOLS, env={**os.environ, **env}, capture_output=True, text=True).stdout
ok('INFEASIBLE' not in fits(v6) and 'OPTIMAL' in fits(v6), 'Balanced V6 fits the model with its own floors'); ok('INFEASIBLE' in fits(dict(v6, ISO='10')), '…and not with ten single rest days, one fewer than it has')
ex28 = dict(LINK='_example-28', REST='720', HEAVY='2700', H7='3300', GAP='7', ISO='16', BLOCK='8', WEEKENDS='6', FF17='20', FF11_FIXED='13', FF11_WORST='20', LV_WORST='0', LV_BEST='0', LV_FOUR='28', OBJ='one', WORKERS='4')
rota = solve('example-28', os.path.join(HERE, 'fixtures', 'example-28-table.json'), ex28)
j = subprocess.run(['node', os.path.join(TOOLS, 'judge.mjs'), rota], env={**os.environ, 'LINK': '_example-28'}, capture_output=True, text=True)
ok(j.returncode == 0, 'a 28-line rota from settings alone: ' + (j.stdout.strip().split('\n')[-1] or j.stderr[-300:]))
src = open(os.path.join(TOOLS, 'exact', 'model.py')).read(); body = re.search(r"^DEMAND = (\{.*?\}\})", src, re.S | re.M).group(1); mine = eval(body)
js = "import('../engine/demand.js').then(m=>console.log(JSON.stringify(m.DEC_2026_DEMAND)))"
eng = json.loads(subprocess.run(['node', '-e', js], cwd=TOOLS, capture_output=True, text=True).stdout)
kinds = (('wk', 'weekday'), ('sat', 'sat'), ('sun', 'sun'))   # the first and last hour hold only the trains while the station is open
ok(all(eng[k]['cars'][h] == v or (h in (min(mine[c]), max(mine[c])) and v < eng[k]['cars'][h]) for c, k in kinds for h, v in mine[c].items()), "the repair model's trains are the engine's")
def floor(args, secs):   # exact-floor.py, the pulp script: what it printed, or how it stopped
    r = subprocess.run([sys.executable, 'exact-floor.py', *args], cwd=TOOLS, env={**os.environ, 'LIMIT': str(secs), 'WORKERS': '2'}, capture_output=True, text=True)
    return r.stdout.strip() if r.returncode == 0 else f'stopped: {r.stderr.strip()[-300:]}'
said = floor(['1', '6', 'fam'], 10); ok('Infeasible' in said, f'exact-floor.py on pulp {pulp.__version__} says so when a layout cannot be made: {said}')
said = floor(['5', '6'], 8); ok(re.search(r'minimum single rest days = \d+ \(', said), f'…and finds one when it can: {said}')
print('solvers: ' + (f'{bad} FAILED' if bad else 'all as they were')); sys.exit(1 if bad else 0)
