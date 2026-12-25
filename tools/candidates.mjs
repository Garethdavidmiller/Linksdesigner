// 25 December 2026: a rota that cannot be measured (two cover weeks side by side, for one) is left out and named, with the
// reason, and the others are still printed; one such rota used to stop the whole list. The run then ends with exit 1.
// The sheet's own figures for each candidate rota. node candidates.mjs <rota.json>...   (rotas of the link's length only; sorted hard limits, fatigue, weekends, single rest days, one-turn weeks)
import { readRota } from './rota.mjs';

const M = await import('./report-data.mjs'); const { LINES, daysAYear } = await import('./link.mjs');
const T0 = M.today(), TA = { patterns: T0.patterns, ...M.assess(T0.patterns, T0.lines) }; const todays = new Set(TA.tableRows.map(r => r.time));
// the longest wait between two full weekends, in weeks (plain.mjs's measure, as the sheet prints it)
const gapOf = p => { const off = s => !/^\d/.test(s) && s !== 'SPARE', at = [];
  for (let k = 1; k <= LINES; k++) if (off(p[String(k)].sat) && off(p[String(k % LINES + 1)].sun)) at.push(k);
  return at.length ? Math.max(...at.map((k, i) => i < at.length - 1 ? at[i + 1] - k : at[0] + LINES - k)) : null; };
const rows = [], left = [];
for (const f of process.argv.slice(2)) { const p = readRota(f).patterns; if (Object.keys(p).length !== LINES) continue;
  try {
  const A = M.assess(p, LINES); const P = { patterns: p, ...A }; const R = M.sheetRules(P, TA), F = M.flexibleRules(P, TA);
  const w = M.h55Worst(p, LINES);
  rows.push({ f: f.split('/').pop().replace('.json',''), rules: `${R.met}/${R.of}`, flex: `${F.met}/${F.of}`, fat: A.fixed.present, fatW: A.fatigue.present + (w?.adds ? 1 : 0),
    run: A.fixed.run, runW: A.checks.longestStretch, wkends: A.checks.weekendsOff, gap: gapOf(p), rest: A.rest?.minutes, one: A.feel.oneTurn, iso: A.feel.isolatedRest,
    fit: [A.office.wkFit, A.office.fits.sat, A.office.fits.sun].map(x => +x.toFixed(1)).join('·'), times: A.feel.distinctTimes, newT: A.tableRows.filter(r => !todays.has(r.time)).length,
    days: +daysAYear(p).toFixed(1), hard: A.hard.breaches ?? 0 });
  } catch (e) { left.push([f, e.message]); } }
rows.sort((a, b) => a.hard - b.hard || a.fat - b.fat || a.fatW - b.fatW || b.wkends - a.wkends || a.iso - b.iso || b.one - a.one);
for (const r of rows) console.log(Object.entries(r).map(([k, v]) => `${k}=${v}`).join(' '));
for (const [f, why] of left) console.error(`candidates: left out ${f}, which could not be measured: ${why}`);
if (left.length) process.exitCode = 1;
