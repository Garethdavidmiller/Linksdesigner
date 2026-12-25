// THE JUDGE REFUSES EVERY KIND OF BROKEN ROTA, and passes every design the link ships. One break per rule, each made from
// the chosen design so nothing else about it is wrong. The first three are the ones the older tools passed (Dec 2026).
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { DAYS, runDesignChecks } from '../../engine/design.js';
import { judge, hardLimits, unreadable } from '../judge.mjs';
import { readRota } from '../rota.mjs';
import { shippedDesigns, tightestRest, today } from '../report-data.mjs';
import { daysAYear, monSatMinutes } from '../link.mjs';

const V6 = readRota('Balanced V6').patterns, clone = p => structuredClone(p);
const broken = p => hardLimits(p).filter(h => !h.ok).map(h => h.key);   // what judge() prints; the last test here reads the command itself
const missed = p => judge(p, 'test').december.filter(x => !x.ok).map(x => x.key), aims = p => judge(p, 'test').aims.filter(x => !x.ok).map(x => x.key);
const mins = c => { const [a, b] = c.split('-').map(t => +t.slice(0, 2) * 60 + +t.slice(3)); return (b - a + 1440) % 1440; };
const WEEK = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
/** Every cell of a day holding this duty, as [line, day]. */
const where = (p, duty, day) => Object.keys(p).flatMap(k => DAYS.filter(d => p[k][d] === duty && (!day || d === day)).map(d => [k, d]));

describe('a hard limit broken is a rota refused', () => {
  test('the chosen design breaks nothing, misses nothing', () => { assert.deepEqual([broken(V6), missed(V6), aims(V6)], [[], [], []]); });
  test('an hour short of the contract', () => { const p = clone(V6), [k, d] = where(p, '15:45-23:55', 'mon')[0]; p[k][d] = '15:45-22:55'; assert.deepEqual(broken(p), ['contract']); });
  test('an hour OVER the contract', () => { const p = clone(V6), [k, d] = where(p, '06:20-14:20', 'mon')[0]; p[k][d] = '06:20-15:20'; assert.ok(broken(p).includes('contract')); });
  test('a Sunday duty past the close', () => { const p = clone(V6), k = Object.keys(p).find(k => p[k].sun.endsWith('-23:25')); p[k].sun = p[k].sun.replace('23:25', '23:55'); assert.ok(broken(p).includes('hours')); });
  test('a duty past midnight, and one before the open', () => {
    for (const c of ['16:00-00:10', '06:00-14:00']) { const p = clone(V6); p['3'].tue = c; assert.ok(broken(p).includes('hours'), c); } });
  test('less than twelve hours between two shifts, inside a week', () => { const p = clone(V6); p['3'].tue = '15:45-23:55'; p['3'].wed = '06:20-14:20'; assert.ok(broken(p).includes('rest')); });
  // THE EDGES (25 Dec 2026). Until then each limit was broken here by hours, never by minutes: the judge could have allowed eleven
  // hours of rest, or a contract a quarter of an hour out, and every test passed (shown by changing each and running them).
  test('a minute short of the contract, and a minute over', () => {
    for (const to of ['06:20-14:19', '06:20-14:21']) { const p = clone(V6), [k, d] = where(p, '06:20-14:20', 'mon')[0]; p[k][d] = to; assert.deepEqual(broken(p), ['contract'], to); } });
  test('eleven and a half hours between two shifts is refused, and twelve exactly is allowed', () => {
    // two days with a rest day either side, so no other rest in the rota changes
    const k = Object.keys(V6).find(k => V6[k].mon === 'RD' && /^\d/.test(V6[k].tue) && /^\d/.test(V6[k].wed) && V6[k].thu === 'RD'); assert.ok(k, 'a line with Tuesday and Wednesday worked between two rest days');
    const p = clone(V6); p[k].tue = '14:00-22:30'; p[k].wed = '10:00-18:30'; assert.ok(broken(p).includes('rest')); assert.equal(hardLimits(p).find(h => h.key === 'rest').n, 690);
    p[k].wed = '10:30-19:00'; assert.ok(!broken(p).includes('rest'), 'twelve hours exactly'); assert.equal(hardLimits(p).find(h => h.key === 'rest').n, 720); });
  test('… from a Saturday into the next line’s Sunday, and from the last line into the first', () => {
    // the first line is a cover week, so the wheel is turned by one to put a working week at the end of it
    const p = clone(V6); p['3'].sat = '15:15-23:55'; p['4'].sun = '07:15-15:30'; assert.ok(broken(p).includes('rest'), 'Saturday into Sunday');
    const turned = Object.fromEntries(Object.keys(V6).map(k => [k, clone(V6)[String(+k % 26 + 1)]])); assert.deepEqual(broken(turned), [], 'the same rota, one line on');
    turned['26'] = { ...turned['25'], sat: '15:15-23:55' }; turned['1'] = { ...turned['1'], sun: '07:15-15:30' }; assert.ok(hardLimits(turned).find(h => h.key === 'rest').n < 720, 'line 26 into line 1'); });
  test('more than thirteen days in a row', () => { const p = clone(V6); for (const k of ['3', '4']) for (const d of DAYS) if (p[k][d] === 'RD') p[k][d] = '09:00-17:00'; assert.ok(broken(p).includes('run')); });
  test('… counting a cover week at its worst, with its Sunday worked', () => {
    // nine days straight into line 6, a cover week, is fourteen when its Sunday is worked and its four follow on
    const p = clone(V6); for (const d of DAYS) p['5'][d] = '09:00-17:00'; p['4'].fri = p['4'].sat = '09:00-17:00'; p['4'].thu = 'RD'; assert.equal(hardLimits(p).find(h => h.key === 'run').n, 14); });
  test('one duty too many for the days a year, the contract still exact', () => {
    const p = clone(V6), k = Object.keys(p).find(k => p[k].wed === 'RD' && p[k].mon !== 'SPARE'); let give = 480; p[k].wed = '09:00-17:00';
    for (const [l, d] of Object.keys(p).flatMap(l => WEEK.map(d => [l, d]))) { const c = p[l][d]; if (!give || l === k || !/^\d/.test(c) || c.endsWith('-23:55') || mins(c) < 450) continue;
      const e = +c.slice(6, 8) * 60 + +c.slice(9) - 15; p[l][d] = `${c.slice(0, 6)}${String(Math.floor(e / 60)).padStart(2, '0')}:${String(e % 60).padStart(2, '0')}`; give -= 15; }
    assert.equal(give, 0); assert.deepEqual(broken(p).filter(k => k !== 'rest'), ['days']); });
  test('a cover week too many', () => { const p = clone(V6); for (const d of DAYS) p['3'][d] = 'SPARE'; assert.ok(broken(p).includes('cover')); });
});

describe('a staffing rule missed is named', () => {
  const drop = (p, duty, day, to = 'RD') => { const [k, d] = where(p, duty, day)[0]; p[k][d] = to; return p; };
  const all = (p, day, test, to, end) => { for (const k of Object.keys(p)) if (test(p[k][day])) p[k][day] = end ? `${p[k][day].slice(0, 6)}${end}` : to; return p; };
  for (const [name, key, make] of [
    ['three at the open', 'open', p => all(p, 'mon', c => c.startsWith('06:20') && c !== '06:20-14:20', '07:00-15:00')],
    ['two at the close', 'close', p => drop(p, '15:45-23:55', 'tue')],
    ['too few at 22:00', 'at22', p => all(p, 'sun', c => c.endsWith('-22:30'), '13:30-21:30')],
    ['nine on a Sunday', 'sunday', p => all(p, 'sun', c => c.startsWith('09:00') || c.startsWith('08:00'), 'RD')],
    ['no ticket-office pair on a Wednesday', 'office', p => drop(p, '14:00-22:30', 'wed', '13:45-22:15')],
    ['a Sunday duty over nine hours', 'sunlen', p => { const k = Object.keys(p).find(k => /^07:15/.test(p[k].sun)); p[k].sun = '07:15-16:30'; return p; }],
    ['more shift times than today', 'times', p => { let i = 0; for (const k of Object.keys(p)) for (const d of WEEK) if (p[k][d] === '14:00-22:30' && i < 9) p[k][d] = `13:${String(10 + i++).padStart(2, '0')}-21:30`; return p; }],
    ['nobody but the office on the floor', 'floor', p => all(p, 'thu', c => c.startsWith('06:20') && c !== '06:20-14:20', '09:00-17:00')],
    ['a closer with nobody to take over from', 'handover', p => all(p, 'sun', c => /^07:15/.test(c), '07:15-15:15')],
    ['a Sunday duty under eight hours', 'sunlen', p => { const k = Object.keys(p).find(k => /^09:00/.test(p[k].sun)); p[k].sun = '09:00-16:30'; return p; }],
  ]) test(name, () => { const m = missed(make(clone(V6))); assert.ok(m.includes(key), `${key} should be missed; missed: ${m.join(', ') || 'nothing'}`); });
  test('a closer is handed over to for fifteen minutes: ten is not enough, on a weekday or a Sunday', () => {
    const floor = p => judge(p, 'test').december.find(x => x.key === 'handover').value.split(' · ')[0], cut = (p, day, end) => all(p, day, c => /^\d/.test(c) && !/-23:[25]5$/.test(c) && c.slice(6) > end, null, end);
    assert.equal(floor(clone(V6)), 'floor met');
    assert.equal(floor(cut(clone(V6), 'mon', '15:55')), 'floor not met', 'everybody else on a Monday gone ten minutes after the 15:45 closers come');
    assert.equal(floor(cut(clone(V6), 'mon', '16:00')), 'floor met', 'fifteen minutes');
    assert.equal(floor(all(clone(V6), 'sun', c => /^07:15/.test(c), '07:15-15:25')), 'floor not met', 'a Sunday’s openers gone ten minutes after the 15:15 closers come');
    assert.equal(floor(all(clone(V6), 'sun', c => /^07:15/.test(c), '07:15-15:30')), 'floor met'); });
  test('thirteen on a Saturday, uneven cover weeks and a 15:15 weekday closer are aims missed', () => {
    const a = clone(V6), k = Object.keys(a).find(k => /^11|^12/.test(a[k].sat)) ?? where(a, '15:15-23:55', 'sat')[0][0]; a[k].sat = 'RD'; assert.ok(aims(a).includes('saturday'));
    const b = clone(V6); [b['20'], b['21']] = [b['21'], b['20']]; assert.ok(aims(b).includes('cover'));
    const c = clone(V6), [l, d] = where(c, '15:45-23:55', 'mon')[0]; c[l][d] = '15:15-23:55'; assert.ok(aims(c).includes('closer')); });
});

describe('a file that is not a rota of this link is not judged', () => {
  for (const [name, make, says] of [
    ['a line missing', p => { delete p['26']; return p; }, /25 lines/], ['a line too many', p => { p['27'] = p['2']; return p; }, /27 lines/],
    ['a time that is not one', p => { p['3'].mon = '6:20-14:20'; return p; }, /line 3 Mon "6:20-14:20"/], ['25 o’clock', p => { p['3'].mon = '15:00-25:00'; return p; }, /25:00/],
    ['an empty cell', p => { delete p['3'].mon; return p; }, /nothing/], ['half a cover week', p => { p['1'].wed = 'RD'; return p; }, /spare on some/],
  ]) test(name, () => { const p = make(clone(V6)); assert.match(unreadable(p).join(' '), says); assert.equal(judge(p).readable, false); });
  test("today's twenty lines", () => assert.match(unreadable(today().patterns).join(' '), /20 lines; the link has 26/));
});

test('the count from the cells agrees with the engine on 400 scrambled rotas', () => {
  let seed = 11; const rnd = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >> 8) % n; };
  const pool = [...new Set(Object.values(V6).flatMap(r => Object.values(r)))].filter(c => c !== 'SPARE'); let runs = new Set();
  for (let i = 0; i < 400; i++) { const p = clone(V6); for (let j = 0; j < 1 + rnd(90); j++) { const k = String(1 + rnd(26)), d = DAYS[rnd(7)]; if (p[k].mon !== 'SPARE') p[k][d] = pool[rnd(pool.length)]; }
    for (let j = 0; j < 3; j++) { const a = 1 + rnd(26), b = 1 + rnd(26); [p[a], p[b]] = [p[b], p[a]]; }   // cover weeks too, side by side as well
    const h = Object.fromEntries(hardLimits(p).map(x => [x.key, x.n])); runs.add(h.run);
    assert.deepEqual([h.rest, h.contract, h.run, h.days.toFixed(6)], [tightestRest(p, 26).minutes, monSatMinutes(p), runDesignChecks(p, 26).longestStretch, daysAYear(p).toFixed(6)], `scramble ${i}`); }
  assert.ok(runs.size > 8, `the scrambles were all alike: ${[...runs]}`);
});

test('two cover weeks side by side are judged, not fallen over', () => { const p = clone(V6); [p['7'], p['11']] = [p['11'], p['7']]; const j = judge(p, 'side by side'); assert.ok(j.aims.some(x => x.key === 'cover' && !x.ok)); assert.match(j.fatigue.map(f => f.value).join(' '), /side by side/); });

test('every design the link ships can be run, and is read the same from its grid and its import file', () => {
  const ships = shippedDesigns(); assert.equal(ships.length, 18);
  for (const d of ships) { const j = judge(readRota(d.name).patterns, d.name); assert.ok(j.ok, d.name);
    assert.deepEqual(readRota(fileURLToPath(d.url).replace(/\.json$/, '-import.txt')).patterns, readRota(d.name).patterns, `${d.name}'s import file`); }
});

test('the command says so by its exit code: 0 runs, 1 cannot be run, 2 cannot be read', () => {
  const dir = mkdtempSync(`${tmpdir()}/judge-`), code = (...a) => { try { execFileSync('node', [fileURLToPath(new URL('../judge.mjs', import.meta.url)), ...a], { stdio: 'pipe' }); return 0; } catch (e) { return e.status; } };
  const short = clone(V6); short['3'].tue = '07:00-07:30'; writeFileSync(`${dir}/short.json`, JSON.stringify({ patterns: short })); const p = clone(V6); delete p['26']; writeFileSync(`${dir}/lines.json`, JSON.stringify(p));
  assert.deepEqual([code('Balanced V6'), code(`${dir}/short.json`), code(`${dir}/lines.json`), code('No Such Design'), code('Balanced V6', 'Level Crossing')], [0, 1, 2, 2, 0]);
});
test('two closing weeks in a row miss the design target, and the sheets never hear of it', async () => {
  const { flexibleRules, today, assess } = await import('../report-data.mjs'); const { readRota } = await import('../rota.mjs');
  const p = readRota('Short Run').patterns, j = judge(p, 'Short Run'), row = j.aims.find(x => x.key === 'closing');
  assert.deepEqual([row.ok, row.value, j.aims.length], [false, '3 in a row', 4]); assert.equal(judge(V6, 'V6').aims.find(x => x.key === 'closing').ok, true);
  const T = today(), A = { patterns: p, ...assess(p, 26) }, TA = { patterns: T.patterns, ...assess(T.patterns, T.lines) }; assert.equal(flexibleRules(A, TA).rows.length, 3); });
test('the costs the other figures hide: each counted, and each cover week on its own against every way of placing it', async () => {
  const { hiddenCosts } = await import('../judge.mjs'), { longestRunBetween48hBreaks, toSequence } = await import('../../engine/fatigue.js');
  const h = hiddenCosts(V6); assert.deepEqual([h.long, h.six, h.sundays, h.sundayOff, h.warn], [3, 3, 1, 2, 4]);
  const p = clone(readRota('Clockface').patterns); [p['2'], p['14']] = [p['14'], p['2']]; assert.notDeepEqual(hiddenCosts(p), hiddenCosts(readRota('Clockface').patterns));
  // brute force: four of Monday to Saturday, the Sunday worked or not, the other cover weeks at rest
  const covers = ['1', '6', '11', '16', '21'], ways = Array.from({ length: 64 }, (_, m) => [...Array(6)].map((_, i) => m >> i & 1)).filter(b => b.reduce((a, x) => a + x) === 4);
  const week = (b, s) => Object.fromEntries(DAYS.map((d, i) => [d, (i ? b[i - 1] : s) ? '09:00-17:00' : 'RD']));
  for (const q of [V6, p]) assert.deepEqual(hiddenCosts(q).alone, covers.map(k => Math.max(...ways.flatMap(b => [0, 1].map(s => longestRunBetween48hBreaks(toSequence(Object.fromEntries(Object.entries(q).map(([l, w]) => [l, l === k ? week(b, s) : covers.includes(l) ? week([], 0) : w])), 26))))))); });
