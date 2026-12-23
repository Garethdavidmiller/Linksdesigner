// The comparison and "What it means" pages (npm run compare, npm run means), as data and as HTML. Printing is checked by hand: look at the page.
import { test } from 'node:test'; import assert from 'node:assert/strict'; import { writeFileSync, mkdtempSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
import { MEASURES, comparison, groups, page, column, against, best, alone, noOvertime, swapPounds } from '../../links/cea-26/sheets/side-by-side.mjs';
import { personal } from '../../links/cea-26/sheets/plain.mjs'; import { shippedDesigns } from '../report-data.mjs'; import { readRota } from '../rota.mjs';
const NAMES = shippedDesigns().map(d => d.name), COL = Object.fromEntries(NAMES.map(n => [n, column(n)])), T = COL['Balanced V6'].facts.T, D = n => COL[n].facts.D, THREE = ['Balanced V6', 'Level Crossing', 'Middle Ground'], show = (k, n) => MEASURES[k].show(n ? D(n) : T, T);

test('every figure is the one on the sheets printed in November, which other code made', () => {
  // typed from links-26-shortlist-at-a-glance.pdf and links-26-what-it-means.pdf: today, Balanced V6, Level Crossing, Middle Ground
  const OLD = { weekends: ['10', '12', '14', '14'], sundaysLost: ['2', '1', '2', '2'], long: ['13', '6', '2', '4'], single: ['10', '22', '10', '12'], one: ['18', '14', '36', '36'], step: ['4h 00m', '4h 08m', '1h 34m', '1h 42m'], block: ['2, up to 3', '3, up to 5', '5, up to 7', '5, up to 7'], fresh: ['none', '8', '6', '6'], open: ['62', '50', '58', '48'], early14: ['26', '20', '20', '12'], over830: ['31', '8', '6', 'none'], closerSat: null,
    runWorst: ['9', '10', '6', '7'], warnWorst: ['5', '4', 'none', '1'], seven: ['60h 45m', '58h 35m', '50h 30m', '57h 00m'], fits: ['52 · 66 · 70', '40 · 17 · 29', '31 · 18 · 29', '33 · 10 · 29'], payShare: ['—', '£200 less', '£200 less', '£350 less'], payNone: ['—', '£140 more', '£130 more', '£90 more'],
    earlies: ['88', '84', '84', '84'], lates: ['88', '94', '94', '94'], avgEarly: ['7h 59m', '8h 06m', '8h 07m', '8h 09m'], avgLate: ['8h 29m', '8h 24m', '8h 23m', '8h 21m'], long830: ['none', '2', 'none', 'none'], swap: ['+32 min', '+17 min', '+16 min', '+12 min'], swapAdds: ['34h 40m', '23h 20m', '21h 40m', '13h 00m'], swapPay: ['£930', '£630', '£580', '£350'], sundays: ['21', '20', '20', '20'], sunHours: ['177', '167', '167', '164'], satHours: ['213', '238', '237', '231'],
    leaveFour: ['14 days', '14 days', '14 days', '14 days'], leaveRange: ['30 · 19', '30 · 19', '30 · 19', '30 · 20'], daysRun: ['7, up to 9', '5, up to 10', '5, up to 6', '5, up to 7'], rest: ['12h 30m', '14h 20m', '14h 20m', '14h 35m'], warns: ['4, up to 5', 'none, up to 4', 'none', 'none, up to 1'], met: ['4 of 9', '9 of 9', '9 of 9', '9 of 9'] };
  for (const [k, want] of Object.entries(OLD)) if (want) assert.deepEqual([undefined, ...THREE].map(n => show(k, n)), want, k); });

test('a swap counts every early that finishes before 14:00, not only the 13:35s and 13:45s the November sheet looked for', () => {
  const more = NAMES.filter(n => D(n).swapEarly.toFixed(6) !== personal(D(n).patterns).you.swapShortYear.toFixed(6)); assert.deepEqual(more, ['Clean Slate']);   // its one Saturday early that finishes before 14:00 at another time
  const odd = Object.values(D('Clean Slate').patterns).flatMap(w => Object.values(w)).filter(s => /^0/.test(s) && s.slice(6) < '14:00' && !['13:35', '13:45'].includes(s.slice(6))); assert.equal(odd.length, 1);
  assert.equal(swapPounds(D('Short Run')), 0); });

test('marks are against today; within 5% earns none; a taste earns none; parts must agree', () => {
  const v6 = D('Balanced V6'), m = MEASURES; assert.equal(against(m.weekends, T, v6, T), 'better'); assert.equal(against(m.single, T, v6, T), 'worse'); assert.equal(against(m.step, T, v6, T), '', '4h 08m against 4h 00m'); assert.equal(against(m.open, T, v6, T), ''); assert.equal(against(m.daysRun, T, v6, T), '', '5 against 7, but 10 against 9'); assert.equal(against(m.payShare, T, v6, T), 'worse'); });

test('bold is for the best, ties and all, and only where one is beaten; alone means against every one', () => {
  const all = THREE.map(D), names = l => l.map(d => THREE[all.indexOf(d)]);
  assert.deepEqual(names(best(MEASURES.weekends, all, T)), ['Level Crossing', 'Middle Ground']); assert.deepEqual(names(best(MEASURES.saturdays, all, T)), []); assert.deepEqual(names(best(MEASURES.rest, all, T)), [], '14h 20m and 14h 35m are about the same'); assert.deepEqual(names(best(MEASURES.payShare, all, T)), [], 'pay is never ranked');
  assert.ok(alone(MEASURES.long, all[0], all, T, 'better')); assert.ok(!alone(MEASURES.weekends, all[1], all, T, 'better'), 'a tie is not alone');
  const c = comparison(T, all); assert.ok(c.cards[0].trail.includes('single rest days') && c.cards[1].lead.includes('single rest days')); assert.ok(!c.cards.some(k => [...k.lead, ...k.trail].includes(undefined))); });

test('every figure is on the page once: where they differ, or where they are the same', () => {
  for (const set of [THREE, ['Balanced V8', 'Balanced V10'], ['Closing Time', 'Home Grown', 'Long Break', 'Balanced V6']]) { const c = comparison(T, set.map(D)), keys = [...c.differ.flatMap(g => g.rows.map(r => r.k)), ...c.shared.map(r => r.k)]; assert.equal(new Set(keys).size, keys.length); assert.equal(keys.length, 34, set.join());
    for (const g of c.differ) for (const r of g.rows) assert.ok(new Set(r.cells.map(x => x.text)).size > 1, r.label); } });

test('what it means says nothing of a design that is not so, for any one, two or three of them', () => {
  const sets = [...NAMES.map(n => [n]), ...NAMES.flatMap((a, i) => NAMES.slice(i + 1).map(b => [a, b])), THREE, ['Short Run', 'Balanced V10', 'Home Grown']];
  for (const s of sets) { const d = s.map(D), g = groups(T, d, s), at = i => g[i].gist, id = s.join(' and ');
    assert.equal(/No two closing weeks/.test(at(1)), d.every(x => x.closeRun <= 1), id); assert.equal(/every closing shift/.test(at(1)), d.every(x => Math.max(...x.closerMins.wk) < 520 && Math.max(...x.closerMins.sat) < 550 && Math.max(...x.closerMins.sun) < 535), id);
    assert.equal(/the same leave as today/.test(at(5)), d.every(x => x.leave.fourWeeks === 14), id); assert.equal(/as far as today/.test(at(5)), d.every(x => x.leave.best === 30), id); assert.match(at(3), /^About £\d+(?: to £\d+)? a year less/); assert.match(at(4), /^About £\d+(?: to £\d+)? a year more/);
    assert.equal(/ten days in a row/.test(at(6)), s.includes('Balanced V6'), id); for (const x of g) assert.doesNotMatch(x.gist, /undefined|null|NaN|  | \.|,\s*\./, id); if (s.length === 1) assert.doesNotMatch(g.map(x => x.gist).join(' '), /on both|on each/, id); } });

test('the pages: A to Z, no recommendation, nothing about how a link is chosen, and drafts say so', () => {
  for (const kind of ['compare', 'means']) { const h = page(kind, ['Middle Ground', 'Balanced V10', 'Balanced V6'].map(column)), t = h.slice(h.indexOf('<body>')).replace(/<[^>]+>/g, ' ').replace(/\u00a0/g, ' '); assert.ok(t.indexOf('Balanced V6') < t.indexOf('Balanced V10') && t.indexOf('Balanced V10') < t.indexOf('Middle Ground')); assert.doesNotMatch(t, /recommend|\bvote|\bleague|\bscore|!/i); assert.match(h, /satin\.css/); assert.doesNotMatch(h, /shared\.css/); }
  const p = structuredClone(readRota('Clockface').patterns); [p['2'], p['14']] = [p['14'], p['2']]; const f = join(mkdtempSync(join(tmpdir(), 'sbs-')), 'r.json'); writeFileSync(f, JSON.stringify({ patterns: p }));
  const h = page('compare', [column('Clockface'), column(`Two weeks swapped=${f}`)]); assert.match(h, /not for colleagues/); assert.doesNotMatch(h, /Sara Silva/); assert.throws(() => column(f), /working name/);
  // A changed rota under a kept design's name, or two under one, and nobody can tell which column is which (23 Dec 2026).
  assert.throws(() => column(`balanced v6=${f}`), /is a kept design, and this is not its rota/); assert.throws(() => page('compare', [column('Clockface'), { ...column('Balanced V6'), name: 'Clockface' }]), /same name/);
  assert.throws(() => page('compare', [column('Clockface')]), /two designs or more/); assert.throws(() => page('compare', [column('Clockface'), column('Clockface')]), /same rota/); assert.throws(() => page('means', NAMES.slice(0, 5).map(column)), /four designs at most/); });
