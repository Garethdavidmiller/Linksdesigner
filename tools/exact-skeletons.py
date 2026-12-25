"""exact-floor.py's model (structural + family rules, fixed run ≤ RUN, GAP 5; needs `pip install pulp`: pulp 3 brings CBC; pulp 4 does not, and since 25 December 2026 the model then goes to OR-Tools CP-SAT on WORKERS processors, 4 unless set: below) turned into a generator: each solve must hit
SINGLES single rest days, ties broken by fewest family changes round the wheel, and after each solution a no-good cut
forces the next layout to differ in at least DIFF cells. Writes skeleton JSON that skeleton-start.mjs accepts.
Ends 1, and says nothing was written, when no layout is found (25 December 2026; it ended 0 before).
  [FOUR=14] python3 exact-skeletons.py RUN SINGLES COUNT DIFF outdir   (Short Run: 5 4 6 10 — its skeleton was the second, results/skeleton-run5.json)"""
import sys, json, pulp
RUN, SINGLES, COUNT, DIFF, OUTDIR = int(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]), sys.argv[5]
GAP = 5
from linkcfg import L, COVER, WORK, ON, EARLY   # the link's own shape (links/<LINK>/link.json)
DAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']
m = pulp.LpProblem('gen', pulp.LpMinimize)
# pulp 3 and pulp 4 (25 December 2026; tested on pulp 3.3.2 and 4.3.1). pulp 4 makes a variable through the problem, has no
# PULP_CBC_CMD, pulp.LpStatus or m.status, and brings CBC only when installed as `pip install "pulp[cbc]"`. Without CBC the same
# model goes to OR-Tools CP-SAT, which the other solvers here need anyway (on WORKERS processors, 4 unless set): a proved
# fewest is the same number from either.
OLD_PULP = hasattr(pulp, 'PULP_CBC_CMD')
def binary(name): return pulp.LpVariable(name, cat='Binary') if OLD_PULP else m.add_variable(name, cat='Binary')
def solve(limit):
    """Solve m within limit seconds; the status as pulp's word for it ('Optimal', 'Infeasible', ...)."""
    if OLD_PULP: m.solve(pulp.PULP_CBC_CMD(msg=0, timeLimit=limit)); return pulp.LpStatus[m.status]
    cbc = pulp.COIN_CMD(msg=0, timeLimit=limit)
    return m.solve(cbc if cbc.available() else pulp.CPSAT(msg=0, timeLimit=limit, threads=int(__import__('os').environ.get('WORKERS', 4)))).status_str
on = {(k, d): binary(f'on_{k}_{d}') for k in WORK for d in DAYS}
cell = lambda k, d: on[(k, d)] if k in WORK else 1
for d in DAYS: m += pulp.lpSum(on[(k, d)] for k in WORK) == ON[d]
for k in WORK: m += pulp.lpSum(on[(k, d)] for d in DAYS) >= 4; m += pulp.lpSum(on[(k, d)] for d in DAYS) <= 5
seq = [(k, d) for k in range(1, L + 1) for d in DAYS]; n = len(seq)
s = {i: binary(f's_{i}') for i in range(n) if seq[i][0] in WORK}
for i, v in s.items():
    k, d = seq[i]; p, q = seq[(i - 1) % n], seq[(i + 1) % n]
    m += v >= (1 - on[(k, d)]) + cell(*p) + cell(*q) - 2
for i in range(n):
    win = [seq[(i + j) % n] for j in range(RUN + 1)]
    if all(k in WORK for k, _ in win): m += pulp.lpSum(on[c] for c in win) <= RUN
for c in COVER:
    prev, nxt = (L if c == 1 else c - 1), (1 if c == L else c + 1)
    if prev in WORK: m += on[(prev, 'thu')] + on[(prev, 'fri')] + on[(prev, 'sat')] <= 2
    if nxt in WORK: m += on[(nxt, 'sun')] + on[(nxt, 'mon')] + on[(nxt, 'tue')] <= 2
w = {}
for k in range(1, L + 1):
    nk = k % L + 1
    if k in WORK and nk in WORK:
        w[k] = binary(f'w_{k}'); m += w[k] <= 1 - on[(k, 'sat')]; m += w[k] <= 1 - on[(nk, 'sun')]; m += w[k] >= 1 - on[(k, 'sat')] - on[(nk, 'sun')]
m += pulp.lpSum(w.values()) == 7
for k in range(1, L + 1): m += pulp.lpSum(w[j] for j in [(k + t - 1) % L + 1 for t in range(GAP)] if j in w) >= 1
f = {k: binary(f'f_{k}') for k in WORK}
y = {(k, d): binary(f'y_{k}_{d}') for k in WORK for d in DAYS}
for (k, d), v in y.items(): m += v <= on[(k, d)]; m += v <= f[k]; m += v >= on[(k, d)] + f[k] - 1
for d in DAYS: m += pulp.lpSum(y[(k, d)] for k in WORK) == EARLY[d]
zs = []
for k in WORK:
    nk = k % L + 1
    if nk in WORK:
        z = binary(f'z_{k}'); m += z >= f[k] - f[nk]; m += z >= f[nk] - f[k]
        m += on[(k, 'sat')] + on[(nk, 'sun')] <= 2 - z; zs.append(z)
for i, v in s.items():
    pk, pd = seq[(i - 1) % n]
    if pk in WORK and pd != 'sun': m += v + y[(pk, pd)] <= 1
m += pulp.lpSum(y[((L if c == 1 else c - 1), 'sat')] for c in COVER if (L if c == 1 else c - 1) in WORK) <= 2
m += pulp.lpSum(s.values()) <= SINGLES
FOUR = int(__import__('os').environ.get('FOUR', '0'))   # FOUR=14: four full weeks off (28 days from a Sunday) for at most 14 days' leave,
if FOUR:                                                   # somewhere in the wheel (the 14-day-leave search, 3 Oct 2026)
    b = {}
    for k in range(1, L + 1):
        wks = [(k + t - 1) % L + 1 for t in range(4)]
        c = pulp.lpSum((on[(j, d)] if j in WORK else 0) for j in wks for d in DAYS if d != 'sun') + 4 * sum(1 for j in wks if j in COVER)
        b[k] = binary(f'b_{k}'); m += c <= FOUR + 24 * (1 - b[k])
    m += pulp.lpSum(b.values()) >= 1
m += pulp.lpSum(s.values()) + 0.01 * pulp.lpSum(zs)   # the floor objective solves in minutes; minimising family changes alone timed out
wrote = 0
for t in range(1, COUNT + 1):
    t0 = __import__('time').time(); st = solve(1500); took = __import__('time').time() - t0
    st = st + ('' if took < 1495 else ' (the time limit was reached, so nothing is proven)')   # it said "a layout found", which CP-SAT's "Stopped" does not promise (25 December 2026)
    if st != 'Optimal': print(f'solution {t}: {st} — stopping'); break
    singles = sum(int(round(v.value())) for v in s.values())
    if singles > SINGLES: print(f'solution {t}: {singles} single rest days — stopping'); break
    O = {str(k): {d: int(round(on[(k, d)].value())) for d in DAYS} for k in WORK}
    F = {str(k): ('E' if round(f[k].value()) == 1 else 'L') for k in WORK}
    json.dump({'on': O, 'fam': F, 'm': {'source': 'floor-dump', 'run': RUN, 'singles': SINGLES, 'chg': int(round(pulp.value(m.objective)))}}, open(f'{OUTDIR}/skel-{t}.json', 'w'))
    print(f'solution {t}: family changes {int(round(pulp.value(m.objective)))} → skel-{t}.json', flush=True)
    wrote += 1
    ones = [v for v in on.values() if round(v.value()) == 1]; zeros = [v for v in on.values() if round(v.value()) == 0]
    m += pulp.lpSum(1 - v for v in ones) + pulp.lpSum(zeros) >= DIFF
if not wrote:   # 25 December 2026: a run that found nothing used to end as if it had, beside whatever an older run left in the folder
    old = __import__('os').path.exists(f'{OUTDIR}/skel-1.json')
    sys.exit(f'exact-skeletons: no layout found, so nothing was written' + (f'; {OUTDIR}/skel-1.json is an older file, left as it was' if old else ''))
print('DUMP-DONE')
