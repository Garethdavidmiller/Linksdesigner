// EVERY FIGURE A PRESENTATION CAN QUOTE (22 Dec 2026), for one rota beside today's link. deck.mjs writes the slides from these and
// from nothing else. Each comes from the function the sheets or the judge use, so a slide and a sheet cannot give two answers.
import { DAYS } from '../../../engine/design.js';
import { scoreOrder } from '../../../engine/adjacency.js';
import { judge, hiddenCosts, hm } from '../../../tools/judge.mjs';
import { assess, today, sheetRules, h55Worst, endMinutes, startMinutes, fitCmp } from '../../../tools/report-data.mjs';
import { leave } from '../../../tools/leave.mjs';
import { kindBlocks } from '../../../tools/blocks.mjs';
import { closingMeasures } from '../../../tools/closing.mjs';
import { readFileSync } from 'node:fs';
import { personal, weekendGap } from './plain.mjs';

const TIMED = /^\d\d:\d\d-\d\d:\d\d$/, CLS = [['wk', DAYS.filter(d => d !== 'sat' && d !== 'sun')], ['sat', ['sat']], ['sun', ['sun']]];
const len = s => (endMinutes(s) - startMinutes(s) + 1440) % 1440, uniq = a => [...new Set(a)].sort();
/** "15:45-23:55" → "15:45–23:55", never broken at the dash. */
export const dash = s => s.replace('-', '\u2060–\u2060');
export const PAY = JSON.parse(readFileSync(new URL('../today.json', import.meta.url), 'utf8')).pay;

/** One rota's figures as numbers. `T` is today's, or nothing for today itself. */
export function factsOf(p, T) {
  const L = Object.keys(p).length, A = assess(p, L), P = personal(p), lv = leave(p), b = kindBlocks(p), h = hiddenCosts(p), cm = closingMeasures(p), year = n => n * 52 / L;
  const S = sheetRules({ patterns: p, ...A }, T ? T.assessed : { patterns: p, ...A }, T ? 'plan' : 'today'), w = (() => { try { return h55Worst(p, L); } catch (e) { if (/two cover weeks side by side/.test(e.message)) return null; throw e; } })();
  const cells = Object.values(p).flatMap(r => DAYS.filter(d => TIMED.test(r[d])).map(d => ({ d, s: r[d], len: len(r[d]), end: endMinutes(r[d]) + (endMinutes(r[d]) < startMinutes(r[d]) ? 1440 : 0), start: startMinutes(r[d]) })));
  // a swap is with that day's longest late: what each early that finishes before 14:00 would gain, over a year
  const lateBy = Object.fromEntries(DAYS.map(d => [d, Math.max(0, ...cells.filter(c => c.d === d && c.start >= 660).map(c => c.len))])), swapEarly = year(cells.filter(c => c.d !== 'sun' && c.start < 660 && c.end < 840).reduce((n, c) => n + Math.max(0, lateBy[c.d] - c.len), 0));
  const week = Object.values(p).filter(r => r.mon !== 'SPARE').map(r => DAYS.reduce((n, d) => n + (d !== 'sun' && TIMED.test(r[d]) ? len(r[d]) : 0), 0));
  const known = T ? new Set(T.times) : null, times = uniq(cells.map(c => c.s)), CLOSE = { wk: 1435, sat: 1435, sun: 1405 };
  const by = Object.fromEntries(CLS.map(([k, ds]) => [k, uniq(cells.filter(c => ds.includes(c.d)).map(c => c.s))]));
  const closers = Object.fromEntries(CLS.map(([k, ds]) => [k, uniq(cells.filter(c => ds.includes(c.d) && c.end === CLOSE[k]).map(c => c.s))]));
  const fl = /fewest (\d+) · (\d+) · (\d+)/.exec(S.rows.find(r => r.key === 'floor').value).slice(1).map(Number), mins = (ds) => cells.filter(c => ds.includes(c.d)).reduce((n, c) => n + c.len, 0);
  return { L, cover: P.cover, working: L - P.cover, assessed: { patterns: p, ...A }, patterns: p, met: S.met, of: S.of, daysWeek: P.daysWeek, daysYear: P.daysYear, light: Math.min(...week), heavy: Math.max(...week),
    sat: P.sat, sun: P.sun, satMins: year(mins(['sat'])), sunMins: year(mins(['sun'])), sunWeek: mins(['sun']), late23: P.late23, late22: year(cells.filter(c => c.end >= 1320).length), open0620: P.open0620, early14: year(cells.filter(c => c.end < 840).length),
    late23Week: cells.filter(c => c.end >= 1380).length, rest: A.rest.minutes, longest: P.longest, avg: P.avgShift, avgEarly: P.you.avgEarly, avgLate: P.you.avgLate, swap: P.you.swapMean, short: P.you.shortYear, swapEarly, over830: year(cells.filter(c => c.d !== 'sun' && c.len > 510).length), over830early: year(cells.filter(c => c.d !== 'sun' && c.start < 660 && c.len > 510).length), seven: w?.hiMin ?? null, earlyYear: P.you.earlyYear, lateYear: P.you.lateYear,
    closers, closerMins: Object.fromEntries(Object.entries(closers).map(([k, v]) => [k, v.map(len)])), closerFirst: Object.fromEntries(Object.entries(closers).map(([k, v]) => [k, v.map(s => s.slice(0, 5))])),
    weekends: A.checks.weekendsOff, weekendsYear: year(A.checks.weekendsOff), gap: weekendGap(p), run: A.fixed.run, runWorst: A.checks.longestStretch, breaks: A.feel.restIslands, paired: A.feel.pairedRest, single: A.feel.isolatedRest, singleYear: year(A.feel.isolatedRest),
    long: h.long, longYear: year(h.long), six: h.six, sixYear: year(h.six), warnCovers: h.warn, sundaysInLeave: h.sundays, one: A.feel.oneTurn, mixed: A.feel.hybrid, block: b.fixed, blockWorst: b.worst, closeRun: cm.closeRun, step: scoreOrder(p, Object.keys(p), { maxRunTarget: 6 }).gentleMean,
    leave: lv, warnings: A.fixed.present, warningsWorst: A.fatigue.present + (w?.adds ? 1 : 0), times, by, known: known ? times.filter(t => known.has(t)) : times, fresh: known ? times.filter(t => !known.has(t)) : [],
    daily: A.daily, heads: A.heads, floor: fl, fits: { wk: A.office.wkFit, sat: A.office.fits.sat, sun: A.office.fits.sun }, count: s => cells.filter(c => c.s === s).length };
}
/** Today's link, the design, and what the judge says of it. A rota that breaks a hard limit has nothing to present. */
export function deckFacts(p, name) {
  const J = judge(p, name); if (!J.readable) throw new Error(`${name} is not a rota of this link: ${J.why.join('; ')}`);
  if (!J.ok) throw new Error(`${name} breaks a hard limit (${J.hard.filter(h => !h.ok).map(h => h.rule).join('; ')}), so there is nothing to present. npm run judge says where`);
  const T = factsOf(today().patterns), D = factsOf(p, T), met = J.december.filter(x => x.ok).length;
  if (met !== D.met) throw new Error(`the judge counts ${met} staffing rules met and the sheet's rules ${D.met}. One is wrong; quote neither until it is settled`);
  return { T, D, J };
}
export { hm, fitCmp };
