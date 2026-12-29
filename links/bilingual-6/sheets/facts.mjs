// EVERY FIGURE THE BILINGUAL SHEETS PRINT, worked out from the rotas and nothing else (25 Dec 2026). One person over a year.
// The arithmetic is the repository's own: the bilingual link's rules.mjs, and the functions the CEA sheets use.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const ROOT = new URL('../../../', import.meta.url), use = p => import(new URL(p, ROOT));
const { DAYS, TODAY, TODAY_TIMES, isDuty, isCover, startOf, endOf, measure, breaches, wildcardOf } = await use('links/bilingual-6/tooling/rules.mjs');
const { feel } = await use('tools/report-data.mjs'), { leaveFor } = await use('tools/leave.mjs'), { kindBlocks } = await use('tools/blocks.mjs');
const { hiddenCosts } = await use('tools/judge.mjs'), { personal, weekendGap } = await use('links/cea-26/sheets/plain.mjs'), { fingerprint } = await use('tools/rota.mjs'), { scoreOrder } = await use('engine/adjacency.js');
const { assessFatigue, toSequence, longestWorkedRun, worstHoursInAny7Days } = await use('engine/fatigue.js');
export { DAYS, TODAY, TODAY_TIMES, isDuty, isCover, startOf, endOf };
/** The designs to print: designs.json, or the file named on the command line. A kept option's rota is in options.json, under its key; a new design carries its own `rota` here until it is kept. */
const KEPT = JSON.parse(readFileSync(new URL('links/bilingual-6/tooling/options.json', ROOT), 'utf8'));
const ALL = JSON.parse(readFileSync(new URL('./designs.json', import.meta.url), 'utf8')), named = Object.fromEntries(ALL.map(d => [d.key, d]));
export const DESIGNS = (process.argv[2]?.endsWith('.json') ? JSON.parse(readFileSync(process.argv[2], 'utf8')) : ALL).map(d => d.rota ? d : { ...named[d.key], ...d, rota: KEPT[d.key] });   // a list may give a kept design's key alone: shortlist.json does
if (new Set(DESIGNS.map(d => d.key)).size !== DESIGNS.length) throw new Error('two designs share a key: both would print the last one');
export const OPTIONS = Object.fromEntries(DESIGNS.map(d => [d.key, d.rota]));
export const hm = m => `${Math.floor(Math.round(m) / 60)}h ${String(Math.round(m) % 60).padStart(2, '0')}m`;
const asRota = l => Object.fromEntries(l.map((w, i) => [String(i + 1), Object.fromEntries(DAYS.map(d => [d, w[d] === 'OFF' ? 'RD' : w[d]]))]));
const fixedOnly = p => Object.fromEntries(Object.entries(p).map(([k, w]) => [k, isCover(w) ? Object.fromEntries(DAYS.map(d => [d, 'RD'])) : w]));
const len = v => endOf(v) - startOf(v), kind = v => startOf(v) < 660 ? 'E' : 'L';
/** Most hours in any seven days, in minutes: the fixed duties, then with each cover week's four duties (8h 45m each) and its Sunday placed as badly as they can be. */
function seven(l) {
  const L = l.length, covers = l.map((w, i) => isCover(w) ? i : -1).filter(i => i >= 0), sets = []; for (let m = 0; m < 64; m++) { const s = [1, 2, 3, 4, 5, 6].filter((_, b) => m >> b & 1); if (s.length === 4) sets.push(s); }
  const top = seq => { let b = 0; for (let i = 0; i < seq.length; i++) { let m = 0; for (let k = 0; k < 7; k++) m += seq[(i + k) % seq.length]; b = Math.max(b, m); } return b; };
  const seqOf = pick => l.flatMap((w, i) => DAYS.map((d, j) => isCover(w) ? (pick && (j === 0 || pick[covers.indexOf(i)].includes(j)) ? 525 : 0) : isDuty(w[d]) ? len(w[d]) : 0));
  let worst = 0; const go = (k, pick) => { if (k === covers.length) { worst = Math.max(worst, top(seqOf(pick))); return; } for (const s of sets) go(k + 1, [...pick, s]); }; go(0, []);
  return { fixed: top(seqOf(null)), worst };
}
/* Breaks of three days or more are the CEA sheets' own count (hiddenCosts): a cover week's Sunday is not off. */
/** The longest wait, in weeks, from one full weekend off to the next. */
function wait(each) { if (!each.includes('off')) return null; const at = each.map((k, i) => k === 'off' ? i : -1).filter(i => i >= 0), L = each.length; return Math.max(...at.map((k, i) => i < at.length - 1 ? at[i + 1] - k : at[0] + L - k)); }

export function facts(l) {
  const L = l.length, y = 52 / L, p = asRota(l), q = fixedOnly(p), m = measure(l), P = personal(p), f = feel(p, L), lv = leaveFor(p, 28), b = kindBlocks(p), s7 = seven(l), cells = l.flatMap((w, i) => DAYS.filter(d => isDuty(w[d])).map(d => ({ line: i + 1, d, v: w[d] })));
  const W = assessFatigue(p, L), F = assessFatigue(q, L), says = worstHoursInAny7Days(toSequence(p, L)); if (Math.abs(s7.worst / 60 - says) > .051) throw new Error(`the seven-day worst case: ${s7.worst} minutes here, ${says} hours by the engine`);
  const times = [...new Set(cells.map(c => c.v))].sort(), h = hiddenCosts(p), sum = d => cells.filter(c => c.d === d).reduce((n, c) => n + len(c.v), 0) * y, span = k => { const a = cells.filter(c => kind(c.v) === k).map(c => len(c.v)); return a.length ? [Math.min(...a), Math.max(...a)] : null; };
  if (wait(m.weekends.each) !== weekendGap(p)) throw new Error('full weekends off are counted differently here and on the CEA sheets');
  if (h.six * y !== l.filter(w => DAYS.filter(d => isDuty(w[d])).length >= 6).length * y) throw new Error('six-day weeks are counted differently here and on the CEA sheets');
  return { p, h, satMins: sum('sat'), sunMins: sum('sun'), over830: cells.filter(c => c.d !== 'sun' && len(c.v) > 510).length * y, sundaysLost: h.sundays, warnCovers: h.warn, avg: P.avgShift, earlySpan: span('E'), lateSpan: span('L'), feel: f,
    maybe: l.filter((w, i) => !isCover(w) && !isDuty(w.sat) && isCover(l[(i + 1) % L])).length, l, L, y, m, fingerprint: fingerprint(p), cover: l.filter(isCover).length, coverYear: l.filter(isCover).length * y, off: m.weekends.off * y, one: m.weekends.one * y, both: m.weekends.both * y, depends: m.weekends.depends * y, each: m.weekends.each, wait: wait(m.weekends.each),
    long: h.long * y, friSun: m.longBreaks * y, single: f.isolatedRest * y, leave: lv, days: m.days, hours: m.hours, run: longestWorkedRun(toSequence(q, L)), runWorst: m.worstRun, rest: m.shortestRest, six: l.filter(w => DAYS.filter(d => isDuty(w[d])).length >= 6).length * y,
    oneTime: f.oneTurn * y, mixed: f.hybrid * y, block: b.fixed, blockWorst: b.worst, step: scoreOrder(p, Object.keys(p), { maxRunTarget: 6 }).gentleMean, sat: m.saturdays * y, sun: m.sundays * y, sunLen: m.sundayHours[0] * 60, extra: m.extraPay * y,
    first: m.earliest, seven: cells.filter(c => c.d !== 'sun' && startOf(c.v) <= 420).length * y, open: cells.filter(c => c.d !== 'sun' && startOf(c.v) === 380).length * y, late: P.late23, earlyYear: P.you.earlyYear, lateYear: P.you.lateYear, longest: P.longest, daysYear: P.daysYear,
    times, fresh: times.filter(t => !TODAY_TIMES.has(t)), cells, warn: F.present, warnWorst: Math.max(W.present, F.present), F, W, s7, ff11: F.results.find(r => r.code === 'FF11').value, ff11Worst: W.results.find(r => r.code === 'FF11').value };
}
export const T = facts(TODAY), D = Object.fromEntries(Object.entries(OPTIONS).map(([k, l]) => [k, facts(l)]));
for (const [k, l] of Object.entries(OPTIONS)) { const b = breaches(l, k); if (b.length) throw new Error(`Option ${k} breaks a rule: ${b.join('; ')}`); }
if (OPTIONS.W === KEPT.W && OPTIONS.B === KEPT.B && JSON.stringify(wildcardOf(KEPT.B)) !== JSON.stringify(KEPT.W)) throw new Error('the wildcard is no longer Option B made into a wildcard');
if (process.argv[1] === fileURLToPath(import.meta.url)) for (const [k, x] of Object.entries({ T, ...D })) { const { l, m, F, W, cells, each, ...r } = x; console.log(k, JSON.stringify(r)); }
