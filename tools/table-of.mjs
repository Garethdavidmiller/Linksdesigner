// THE DUTY TABLE OF A FINISHED ROTA, counted from its cells: what exact-rota.py lays again. Use it instead of a saved table
// in results/: some of those are older than the change of 6 Nov 2026 and still close the Saturday office at 22:00.
//   node tools/table-of.mjs <rota> <table.json>
// A rota laid from it has the same duties every day, so its staffing, fit to the trains, contract and days a year are the
// parent's by construction; only the weeks need judging. Refuses a rota whose weekdays differ, unless each may have its own column.
// 25 December 2026: with the two the wrong way round it used to read the table as a rota with no duties and write an empty
// table over the rota. It now refuses (exit 2) a first argument that is not a rota with a duty in it, and never writes
// over a file that is itself a rota. Writing over an old table is still allowed.
import { existsSync, writeFileSync } from 'node:fs';
import { DAYS } from '../engine/design.js';
import { readRota } from './rota.mjs';
const [what, out] = process.argv.slice(2); if (!out) { console.error('usage: node tools/table-of.mjs <rota> <table.json>'); process.exit(2); }
const USAGE = 'usage: node tools/table-of.mjs <rota> <table.json>   (the rota first, then the table to write)';
const cells = q => Object.values(q ?? {}).filter(r => r && typeof r === 'object' && !Array.isArray(r) && DAYS.every(d => typeof r[d] === 'string'));   // the lines of a rota: seven days each
const p = readRota(what).patterns;
if (!cells(p).some(r => DAYS.some(d => /^\d/.test(r[d])))) { console.error(`table-of: ${what} is not a rota with any duty in it, so there is no table to count. Nothing written.\n${USAGE}`); process.exit(2); }
if (existsSync(out)) { let theirs = null; try { theirs = readRota(out).patterns; } catch { /* not a rota: it may be written over */ }
  if (cells(theirs).length) { console.error(`table-of: ${out} is itself a rota, and this would write a table over it. Nothing written.\n${USAGE}`); process.exit(2); } }
const count = d => { const c = {}; for (const r of Object.values(p)) if (/^\d/.test(r[d])) c[r[d]] = (c[r[d]] ?? 0) + 1; return c; };
const by = Object.fromEntries(DAYS.map(d => [d, count(d)])), same = ['tue', 'wed', 'thu', 'fri'].every(d => JSON.stringify(Object.entries(by[d]).sort()) === JSON.stringify(Object.entries(by.mon).sort()));
if (!same) { console.error('table-of: its weekdays do not all work the same duties, and one table has one weekday column'); process.exit(1); }
const slots = [...new Set(DAYS.flatMap(d => Object.keys(by[d])))].sort().map(time => ({ time, weekday: by.mon[time] ?? 0, sat: by.sat[time] ?? 0, sun: by.sun[time] ?? 0 }));
writeFileSync(out, JSON.stringify({ from: what, slots, spareLines: Object.values(p).filter(r => r.mon === 'SPARE').length }, null, 1)); console.log(`${out}: ${slots.length} shift times`);
