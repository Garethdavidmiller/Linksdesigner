// THE SEARCH SCRIPTS' OWN FAULTS, each held by a test (25 December 2026): the random numbers that fell into a short loop,
// and table-of.mjs writing over a rota when its two arguments were the wrong way round. Everything here runs on
// temporary copies; no kept grid is written to.
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { seeded } from '../random.mjs';
const DIRS = [], tmp = () => { const d = mkdtempSync(`${tmpdir()}/search-`); DIRS.push(d); return d; }; after(() => { for (const d of DIRS) rmSync(d, { recursive: true, force: true }); });   // nothing left behind

const TOOLS = fileURLToPath(new URL('..', import.meta.url)), GRID = fileURLToPath(new URL('../../links/cea-26/grids/crossover.json', import.meta.url));
const run = (script, args, { env = {}, cwd } = {}) => { const e = { ...process.env, ...env }; for (const k of Object.keys(env)) if (env[k] === undefined) delete e[k];
  try { return { code: 0, out: execFileSync('node', [`${TOOLS}${script}`, ...args], { env: e, cwd, encoding: 'utf8', stdio: 'pipe' }) }; } catch (x) { return { code: x.status, out: `${x.stdout}${x.stderr}` }; } };

// The line the seven scripts each carried until 25 December 2026, written out again so the test does not lean on random.mjs.
const oldLine = start => { let seed = start; return () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }; };
const draws = (rnd, n) => Array.from({ length: n }, () => rnd());

test('random numbers, switch off: the first 20,000 for seeds 1, 7 and 12345 are the old line\'s, number for number', () => {
  for (const s of [1, 7, 12345]) assert.deepEqual(draws(seeded(s, { fullCycle: false }), 20000), draws(oldLine(s), 20000), `seed ${s}`);
  const was = process.env.FULL_CYCLE; delete process.env.FULL_CYCLE;
  try { assert.deepEqual(draws(seeded(7), 20000), draws(oldLine(7), 20000), 'unset, the switch is off');
    process.env.FULL_CYCLE = '0'; assert.deepEqual(draws(seeded(7), 2000), draws(oldLine(7), 2000), 'FULL_CYCLE=0 is off as well');
    process.env.FULL_CYCLE = '1'; assert.notDeepEqual(draws(seeded(7), 2000), draws(oldLine(7), 2000), 'FULL_CYCLE=1 turns it on'); }
  finally { if (was === undefined) delete process.env.FULL_CYCLE; else process.env.FULL_CYCLE = was; }
});
test('random numbers: a restart from another seed (anneal.mjs) gives that seed\'s numbers', () => {
  for (const fullCycle of [false, true]) { const r = seeded(7, { fullCycle }); draws(r, 500); r.reseed(1007); assert.deepEqual(draws(r, 5000), draws(seeded(1007, { fullCycle }), 5000)); }
  const r = seeded(7, { fullCycle: false }); draws(r, 500); r.reseed(1007); assert.deepEqual(draws(r, 5000), draws(oldLine(1007), 5000));
});
test('the fault, on record: the old line repeats itself within 20,000 draws, and seeds 1, 7 and 12345 end in one loop', () => {
  // every one of the three is inside the loop well before draw 9,000, so its last 11,000 draws go right round it
  const loops = [1, 7, 12345].map(s => { const d = draws(oldLine(s), 20000); assert.ok(new Set(d).size < d.length, `seed ${s} gave no value twice`); return new Set(d.slice(-11000)); });
  assert.equal(loops[0].size, 10466, 'the loop is not 10,466 numbers long');
  for (const l of loops.slice(1)) assert.deepEqual([...l].sort(), [...loops[0]].sort(), 'two seeds did not end in the same loop');
});
test('random numbers, FULL_CYCLE on: nothing repeats in 200,000 draws, and seeds 1 and 2 do not meet', () => {
  const one = draws(seeded(1, { fullCycle: true }), 200000), two = draws(seeded(2, { fullCycle: true }), 200000), seen = new Set(one);
  assert.equal(seen.size, one.length, 'seed 1 gave a value twice'); assert.equal(new Set(two).size, two.length, 'seed 2 gave a value twice');
  assert.ok(!two.some(v => seen.has(v)), 'seeds 1 and 2 gave the same value');
  assert.ok(one.every(v => v >= 0 && v < 1), 'a number outside 0 to 1');
  // never exactly 1, which would pick one past the end of a list: this seed's first draw was, when the division was by 2^31 - 1
  assert.ok(seeded(230538014, { fullCycle: true })() < 1, 'a draw of exactly 1');
});
test('the switch reaches a search: skeleton.mjs is the same run twice when unset, and another run with FULL_CYCLE=1', () => {
  const cwd = tmp(), go = FULL_CYCLE => run('skeleton.mjs', ['3', '3000'], { env: { FULL_CYCLE }, cwd });
  const a = go(undefined), b = go(undefined), c = go('1');
  assert.equal(a.code, 0, a.out); assert.equal(c.code, 0, c.out); assert.equal(a.out, b.out); assert.notEqual(a.out, c.out);
});

test('table-of.mjs: with its arguments the wrong way round it refuses, and the rota is left as it was', () => {
  const dir = tmp(), rota = `${dir}/rota.json`, table = `${dir}/table.json`; copyFileSync(GRID, rota);
  const before = readFileSync(rota, 'utf8');
  const good = run('table-of.mjs', [rota, table]); assert.equal(good.code, 0, good.out); assert.ok(JSON.parse(readFileSync(table, 'utf8')).slots.length > 0);
  const swapped = run('table-of.mjs', [table, rota]); assert.equal(swapped.code, 2, swapped.out); assert.match(swapped.out, /not a rota with any duty in it/);
  assert.equal(readFileSync(rota, 'utf8'), before, 'the rota was written over');
});
test('table-of.mjs: never writes over a file that is itself a rota, and still writes over an old table', () => {
  const dir = tmp(), rota = `${dir}/rota.json`, other = `${dir}/other.json`, table = `${dir}/table.json`; copyFileSync(GRID, rota); copyFileSync(GRID, other);
  const before = readFileSync(other, 'utf8');
  const over = run('table-of.mjs', [rota, other]); assert.equal(over.code, 2, over.out); assert.match(over.out, /is itself a rota/); assert.equal(readFileSync(other, 'utf8'), before);
  const first = run('table-of.mjs', [rota, table]), again = run('table-of.mjs', [rota, table]); assert.equal(first.code, 0, first.out); assert.equal(again.code, 0, again.out);
});

test('order-polish.mjs: the result names the mode its cost was scored in', () => {
  const dir = tmp(), go = MODE => { const out = `${dir}/o-${MODE ?? 'unset'}.json`, r = run('order-polish.mjs', [GRID, out, '2', '40', 't'], { env: { MODE } }); assert.equal(r.code, 0, r.out); return JSON.parse(readFileSync(out, 'utf8')); };
  const unset = go(undefined), rules = go('rules');
  assert.equal(rules.mode, 'rules'); assert.equal(unset.mode, 'feel'); assert.deepEqual(unset.patterns, rules.patterns); assert.notEqual(unset.cost, rules.cost, 'the two modes score on different scales');
});
test('space-polish.mjs: a rota that misses its floors is never written to OUT, and a run that accepts no move still reports', () => {
  const dir = tmp(), env = { WKENDS_MIN: '20' };   // a floor no rota here can meet
  const a = run('space-polish.mjs', [GRID, `${dir}/kept.out`, '9', '150'], { env }); assert.equal(a.code, 1, a.out); assert.match(a.out, /NONE kept — closest missed weekends/);
  assert.ok(!existsSync(`${dir}/kept.out`), 'the closest rota was written to OUT itself'); assert.deepEqual(JSON.parse(readFileSync(`${dir}/kept.out.closest.json`, 'utf8')).misses, ['weekends']);
  const b = run('space-polish.mjs', [GRID, `${dir}/none.json`, '9', '0'], { env }); assert.equal(b.code, 1, b.out); assert.doesNotMatch(b.out, /TypeError/); assert.match(b.out, /NONE kept — closest missed weekends/);
  assert.ok(!existsSync(`${dir}/none.json`)); assert.deepEqual(JSON.parse(readFileSync(`${dir}/none.closest.json`, 'utf8')).patterns, JSON.parse(readFileSync(GRID, 'utf8')).patterns);
});
test('candidates.mjs: a rota with two cover weeks side by side is left out and named, and the others are printed', () => {
  const dir = tmp(), p = JSON.parse(readFileSync(GRID, 'utf8')).patterns, cover = Object.keys(p).filter(k => p[k].mon === 'SPARE');
  const beside = String(+cover[0] % Object.keys(p).length + 1); [p[cover[1]], p[beside]] = [p[beside], p[cover[1]]];   // the second cover week moves next to the first
  writeFileSync(`${dir}/side-by-side.json`, JSON.stringify({ patterns: p }));
  const r = run('candidates.mjs', [GRID, `${dir}/side-by-side.json`]); assert.equal(r.code, 1, r.out);
  assert.match(r.out, /^f=crossover /m); assert.match(r.out, /left out .*side-by-side\.json.*two cover weeks side by side/);
  const alone = run('candidates.mjs', [GRID]); assert.equal(alone.code, 0, alone.out); assert.match(alone.out, /^f=crossover /m);
});
test('rota-polish.mjs: early starts (FF2) are a standing factor and cost nothing, as its own list says', () => {
  // Crossover has more 05:00-07:00 starts than Balanced V10, and no move changes that: it used to cost 20,000 a start
  const dir = tmp(), REF = fileURLToPath(new URL('../../links/cea-26/results/balanced-v10.json', import.meta.url));
  const r = run('rota-polish.mjs', [GRID, `${dir}/out.json`, '5', '60', REF]); assert.equal(r.code, 0, r.out);
  const pen = Number(/ pen (\d+) /.exec(r.out)?.[1]); assert.ok(pen < 20000, `the penalty still carries the early starts: ${r.out}`);
});
