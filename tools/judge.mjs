// JUDGE A ROTA AGAINST EVERY RULE (Dec 2026). One rota: every rule, pass or fail, then what it is like to work.
// Two or more: side by side, for a choice.
//
//   npm run judge -- <rota>             a design's name ("Balanced V6"), a grid .json or an import .txt
//   npm run judge -- <rota> <rota> …    side by side; `today` is today's link
//   exit 0 every hard limit met · 1 a hard limit broken · 2 it cannot be read as a rota of this link
//
// WHY IT EXISTS. No tool did this. candidates.mjs says hard=0 of a rota with 6h 25m between two shifts and of one an hour
// short of its contract, because its hard limits are the days in a row and the days a year; and it passes all nine
// December rules on a Sunday duty that runs to 23:55, half an hour after the station shuts. check.mjs checks the tools.
//
// THE HARD LIMITS ARE COUNTED HERE FROM THE CELLS ALONE, with none of the engine's code, and then compared with the
// engine's own answers. A disagreement stops the run: one of the two is wrong and neither can be quoted.
import { DAYS, DAY_SHORT } from '../engine/design.js';
import { LINK_ID, SETTINGS, LINES, COVER_WEEKS, WORKING_LINES, CONTRACT_MINUTES, DAYS_CEILING, OPEN, CLOSE, coverSpread, monSatMinutes, daysAYear } from './link.mjs';
import { assess, today, sheetRules, flexibleRules, h55Worst } from './report-data.mjs';
import { readRota, fingerprint } from './rota.mjs';
import { leave, leaveRuns } from './leave.mjs';
import { longestRunBetween48hBreaks, toSequence } from '../engine/fatigue.js';
import { kindBlocks, blockText } from './blocks.mjs';
import { closingMeasures } from './closing.mjs';

const TIME = /^([01]\d|2[0-3]):([0-5]\d)-([01]\d|2[0-3]):([0-5]\d)$/, WEEK = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const cls = d => d === 'sun' ? 'sun' : d === 'sat' ? 'sat' : 'weekday', timed = c => TIME.test(c);
const span = c => { const [, a, b, x, y] = TIME.exec(c), s = +a * 60 + +b, e = +x * 60 + +y; return [s, e > s ? e : e + 1440]; };
export const hm = m => `${m < 0 ? '−' : ''}${Math.floor(Math.abs(m) / 60)}h ${String(Math.abs(m) % 60).padStart(2, '0')}m`;
const clock = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const at = x => `line ${x.k} ${DAY_SHORT[x.d]}`, list = (a, n = 4) => a.slice(0, n).join('; ') + (a.length > n ? `; and ${a.length - n} more` : '');

/** Why this cannot be read as a rota of the link, or []. Nothing below is worth asking until this is empty. */
export function unreadable(p) {
  const bad = [], keys = Object.keys(p), want = Array.from({ length: LINES }, (_, i) => String(i + 1));
  if (keys.length !== LINES) bad.push(`it has ${keys.length} lines; the link has ${LINES}`);
  const missing = want.filter(k => !p[k]); if (missing.length) bad.push(`no line ${missing.join(', ')}`);
  const extra = keys.filter(k => !want.includes(k)); if (extra.length) bad.push(`it has lines the link does not: ${extra.join(', ')}`);
  const cells = want.filter(k => p[k]).flatMap(k => DAYS.filter(d => !['RD', 'SPARE'].includes(p[k][d]) && !timed(p[k][d] ?? '')).map(d => `${at({ k, d })} "${p[k][d] ?? 'nothing'}"`));
  if (cells.length) bad.push(`cells that are neither a duty, RD nor SPARE: ${list(cells)}`);
  const part = want.filter(k => p[k] && DAYS.some(d => p[k][d] === 'SPARE') && !DAYS.every(d => p[k][d] === 'SPARE'));
  if (part.length) bad.push(`a cover week is spare all seven days; line ${part.join(', ')} is spare on some`);
  return bad;
}

/** Longest run of days worked, from the cells: a cover week's four duties placed as badly as they can be, its Sunday worked too. */
function worstRun(p) {
  const n = LINES * 7, cell = i => { const j = ((i % n) + n) % n; return p[Math.floor(j / 7) + 1][DAYS[j % 7]]; };
  // a run that reaches a cover week from the left can work its Sunday and four days on; one that leaves it, four days and no
  // more (Wednesday to Saturday); so walk every start, taking whichever placement carries that run furthest
  let best = 0;
  for (let i = 0; i < n; i++) {
    let run = 0, j = i;
    while (run < n) { const c = cell(j);
      if (c === 'RD') break;
      if (c !== 'SPARE') { run++; j++; continue; }
      const day = ((j % 7) + 7) % 7;
      if (run === 0 && j === i && day !== 3) break;           // starting inside a cover week: only its last four days join what follows
      if (day === 3 && run === 0) { run += 4; j += 4; continue; }
      if (day === 0) { run += 5; break; }                     // Sunday as overtime, then Monday to Thursday; Friday is then free
      break; }
    best = Math.max(best, run); }
  return best;
}

/** The hard limits, each `{ rule, ok, value, where }`. */
export function hardLimits(p) {
  const keys = Array.from({ length: LINES }, (_, i) => String(i + 1)), seq = keys.flatMap(k => DAYS.map(d => ({ k, d, c: p[k][d] }))), n = seq.length;
  const short = []; let least = null;
  seq.forEach((a, i) => { const b = seq[(i + 1) % n]; if (!timed(a.c) || !timed(b.c)) return;
    const rest = 1440 - span(a.c)[1] + span(b.c)[0], x = { rest, text: `${at(a)} ${a.c} into ${at(b)} ${b.c}: ${hm(rest)}` };
    if (!least || rest < least.rest) least = x; if (rest < SETTINGS.restMinutes) short.push(x); });
  const minutes = keys.reduce((s, k) => s + WEEK.reduce((t, d) => t + (timed(p[k][d]) ? span(p[k][d])[1] - span(p[k][d])[0] : 0), 0), 0);
  const cover = keys.filter(k => p[k].mon === 'SPARE'), duties = seq.filter(x => x.d !== 'sun' && timed(x.c)).length;
  const days = (duties + SETTINGS.coverWeekDuties * cover.length) / LINES * 365 / 7, run = worstRun(p);
  const shut = seq.filter(x => timed(x.c) && (span(x.c)[0] < OPEN[cls(x.d)] || span(x.c)[1] > CLOSE[cls(x.d)])).map(x => `${at(x)} ${x.c}`);
  const off = minutes - CONTRACT_MINUTES, hours = c => `${clock(OPEN[c])}–${clock(CLOSE[c])}`;
  return [
    { key: 'cover', rule: `${COVER_WEEKS} cover weeks and ${WORKING_LINES} working lines`, ok: cover.length === COVER_WEEKS, value: `${cover.length} and ${LINES - cover.length}` },
    { key: 'rest', rule: `At least ${SETTINGS.restMinutes / 60} hours between shifts`, ok: !short.length, value: least ? hm(least.rest) : 'no two shifts together', where: short.length ? list(short.map(x => x.text)) : least?.text, n: least?.rest },
    { key: 'contract', rule: `The contract exactly: ${SETTINGS.contractHours} hours a week on average, Monday to Saturday`, ok: off === 0, value: off ? `${Math.abs(off)} minutes ${off < 0 ? 'short' : 'over'} (${minutes.toLocaleString('en-GB')} of ${CONTRACT_MINUTES.toLocaleString('en-GB')})` : `${minutes.toLocaleString('en-GB')} minutes`, n: minutes },
    { key: 'run', rule: `No more than ${SETTINGS.mostDaysInARow} days worked in a row, at worst`, ok: run <= SETTINGS.mostDaysInARow, value: `${run} days`, n: run },
    { key: 'days', rule: `No more than ${DAYS_CEILING} contracted days a year`, ok: days <= DAYS_CEILING + 1e-9, value: days.toFixed(1), n: days },
    { key: 'hours', rule: `No duty outside opening hours (${hours('weekday')}, Sunday ${hours('sun')})`, ok: !shut.length, value: shut.length ? `${shut.length} outside` : 'none', where: shut.length ? list(shut) : undefined },
  ];
}

/** Everything the command prints, as data. Throws if the count from the cells and the engine disagree. */
export function judge(p, name = '') {
  const bad = unreadable(p); if (bad.length) return { name, readable: false, why: bad };
  const T0 = today(), TA = { patterns: T0.patterns, ...assess(T0.patterns, T0.lines) }, A = assess(p, LINES), P = { patterns: p, ...A };
  const hard = hardLimits(p), get = k => hard.find(h => h.key === k).n;
  for (const [what, mine, theirs] of [['tightest rest', get('rest') ?? null, A.rest?.minutes ?? null], ['contract minutes', get('contract'), monSatMinutes(p)],
    ['days in a row', get('run'), A.checks.longestStretch], ['days a year', get('days').toFixed(6), daysAYear(p).toFixed(6)]])
    if (mine !== theirs) throw new Error(`${name}: the ${what} counted here is ${mine} and the engine says ${theirs}. One is wrong; quote neither until it is settled`);
  const december = sheetRules(P, TA).rows, aims = [...flexibleRules(P, TA).rows, closingAim(p)];
  return { name, readable: true, fingerprint: fingerprint(p), hard, december, aims, likeToWork: scorecard(p, A, TA), fatigue: fatigueOf(p, A), ok: hard.every(h => h.ok) };
}
/** The design target of 8 Nov 2026 (RULES.md): no two closing weeks in a row. Kept here, not in flexibleRules, which the sheets read. */
const closingAim = p => { const n = closingMeasures(p).closeRun; return { key: 'closing', rule: 'No two closing weeks in a row', value: n > 1 ? `${n} in a row` : 'none', ok: n <= 1 }; };
/** The 55-hour week at its worst, or null where it cannot be worked out: h55Worst places each cover week on its own, so it
 *  stops at two side by side. */
const at55 = (p, L) => { try { return h55Worst(p, L); } catch (e) { if (/two cover weeks side by side/.test(e.message)) return null; throw e; } };
const fatigueOf = (p, A) => { const w = at55(p, LINES), fixed = new Set(A.fixed.fatigue.results.filter(r => r.status === 'present').map(r => r.title));
  const rows = A.fatigue.results.filter(r => r.status === 'present').map(r => ({ title: r.title, fixed: fixed.has(r.title), value: r.value }));
  if (!w) rows.push({ title: 'More than 55 hours in any seven days', fixed: true, value: 'cannot be worked out: two cover weeks are side by side' });
  if (w?.adds) rows.push({ title: 'More than 55 hours in any seven days', fixed: false, value: hm(w.hiMin) });
  return rows; };

/** WHAT THE REST-DAY FIGURES HIDE (22 Dec 2026). A trial rota was as good or better on every figure above this, and had quietly worked a
 *  Sunday after a cover week, made one cover week's worst case longer and given up another Sunday inside the best leave. One figure
 *  for the worst of five cover weeks cannot show a second getting worse. */
export function hiddenCosts(p) {
  const L = Object.keys(p).length, seq = Array.from({ length: L }, (_, i) => DAYS.map(d => p[i + 1][d])).flat(), n = seq.length, off = c => !timed(c) && c !== 'SPARE';
  let long = 0; for (let i = 0; i < n; i++) if (off(seq[i]) && !off(seq[(i + n - 1) % n])) { let r = 0; while (r < n && off(seq[(i + r) % n])) r++; if (r >= 3) long++; }
  const six = Object.values(p).filter(w => DAYS.filter(d => timed(w[d])).length >= 6).length, runs = leaveRuns(p), best = Math.max(...runs);
  const sundays = Math.min(...runs.flatMap((r, s) => r === best ? [Array.from({ length: r }, (_, j) => (s + j) % n).filter(i => i % 7 === 0 && timed(seq[i])).length] : []));
  const covers = Array.from({ length: L }, (_, i) => i + 1).filter(k => p[k].mon === 'SPARE'), rest = Object.fromEntries(DAYS.map(d => [d, 'RD']));
  // each cover week alone at its worst, the others taken as rest, so one week's figure cannot stand in for another's
  const alone = covers.map(k => longestRunBetween48hBreaks(toSequence(Object.fromEntries(Object.entries(p).map(([l, w]) => [l, covers.includes(+l) && +l !== k ? rest : w])), L)));
  return { long, six, sundays, covers: covers.length, sundayOff: covers.filter(k => off(p[k % L + 1].sun)).length, warn: alone.filter(x => x > 13).length, alone };
}
/** What a rota is like to work: the figures people ask about. Every one works for today's link too. */
export function scorecard(p, A, TA) {
  const L = Object.keys(p).length, off = c => !timed(c) && c !== 'SPARE', wk = [];
  for (let k = 1; k <= L; k++) if (off(p[k].sat) && off(p[k % L + 1].sun)) wk.push(k);
  const gap = wk.length ? Math.max(...wk.map((k, i) => i < wk.length - 1 ? wk[i + 1] - k : wk[0] + L - k)) : null;
  const work = Object.keys(p).filter(k => p[k].mon !== 'SPARE'), heavy = work.map(k => WEEK.reduce((s, d) => s + (timed(p[k][d]) ? span(p[k][d])[1] - span(p[k][d])[0] : 0), 0));
  const known = new Set(TA.tableRows.map(r => r.time)), mine = A.tableRows.filter(r => r.weekday > 0 || r.sat > 0), fam = mine.filter(r => known.has(r.time)).length;
  const lv = leave(p), cm = closingMeasures(p), w = at55(p, L), hid = hiddenCosts(p), present = A.fatigue.present + (w?.adds ? 1 : 0), round = v => +v.toFixed(1);
  return [
    ['Full weekends off', `${A.checks.weekendsOff} in ${L} weeks`], ['Longest wait between them', gap ? `${gap} weeks` : 'none off'],
    ['Longest run of days: fixed duties, and at worst', `${A.fixed.run}, ${A.checks.longestStretch}`],
    ['Single rest days', `${A.feel.isolatedRest}`], ['Breaks of three days or more', `${hid.long}`], ['Six-day weeks', `${hid.six}`],
    ['Cover weeks with the Sunday after them off', `${hid.sundayOff} of ${hid.covers}`],
    ['Cover weeks that can bring 14 shifts or more without two rest days together', `${hid.warn} of ${hid.covers}`], ['Shortest rest between shifts', hm(A.rest.minutes)],
    ['Fatigue warnings: fixed duties, and at worst', `${A.fixed.present}, ${present}`],
    ['Weeks mixing earlies and lates', `${A.feel.hybrid} of ${A.feel.workingLines}`], ['Weeks on one shift time', `${A.feel.oneTurn} of ${A.feel.workingLines}`],
    ['Longest block of earlies or lates, in weeks', blockText(kindBlocks(p))],
    ['Closing weeks in a row, at most', `${cm.closeRun}`], ['Closes in any 21 days, at most', `${cm.close21}`],
    ['Changes between earlies and lates a year, and those without two rest days', `${Math.round(cm.switches)}, ${Math.round(cm.swNoBreak)}`],
    ['Change of start time, week to week', hm(Math.round(A.adj.gentleMean))], ['Lightest and heaviest week, Mon–Sat', `${hm(Math.min(...heavy))}, ${hm(Math.max(...heavy))}`],
    ['Leave: best, average and worst stretch for 14 days', `${lv.best}, ${lv.avg}, ${lv.worst} days`], ['Leave: rostered Sundays given up in the best stretch, at least', `${hid.sundays}`], ['Leave: four full weeks off costs', `${lv.fourWeeks} days`],
    ['Shift times, and how many Mon–Sat are today’s', `${A.feel.distinctTimes}, ${fam} of ${mine.length}`],
    ['Fit to the trains: weekday, Saturday, Sunday (lower is closer)', `${round(A.office.wkFit)}, ${round(A.office.fits.sat)}, ${round(A.office.fits.sun)}`],
  ];
}

function print(r) {
  if (!r.readable) { console.log(`\n${r.name}: NOT A ROTA OF THIS LINK (${LINK_ID})`); for (const w of r.why) console.log(`  ✕ ${w}`); return; }
  const row = h => console.log(`  ${h.ok ? '✓' : '✕ BROKEN'} ${h.rule} — ${h.value}${h.where ? `\n      ${h.where}` : ''}`), rule = x => console.log(`  ${x.ok ? '✓' : '✕ NOT MET'} ${x.rule} — ${x.value}`);
  const broken = r.hard.filter(h => !h.ok).length, missed = r.december.filter(x => !x.ok).length, aims = r.aims.filter(x => !x.ok).length;
  console.log(`\n${r.name} · ${r.fingerprint} · ${SETTINGS.name}\n\nHard limits`); r.hard.forEach(row);
  console.log(`\nStaffing rules`); r.december.forEach(rule);
  console.log(`\nAims (used in designing, never printed on a proposal)`); r.aims.forEach(rule);
  console.log(`\nFatigue warnings (advice, never pass or fail)`);
  if (!r.fatigue.length) console.log('  none'); for (const f of r.fatigue) console.log(`  · ${f.title} — ${f.value}${f.fixed ? '' : ', only if a cover week falls badly'}`);
  console.log(`\nWhat it is like to work`); for (const [k, v] of r.likeToWork) console.log(`  ${k}: ${v}`);
  console.log(`\n${broken ? `CANNOT BE RUN: ${broken} hard limit${broken > 1 ? 's' : ''} broken` : 'CAN BE RUN: every hard limit met'}; ${missed ? `${missed} of ${r.december.length} staffing rules not met` : `all ${r.december.length} staffing rules met`}; ${aims ? `${aims} of ${r.aims.length} aims missed` : `all ${r.aims.length} aims met`}.`);
}

function sideBySide(rows) {
  const T0 = today(), TA = { patterns: T0.patterns, ...assess(T0.patterns, T0.lines) };
  const cols = rows.map(r => { if (r.today) return { name: r.name, broken: 'not held to it', dec: `${sheetRules({ patterns: r.patterns, ...TA }, TA, 'today').met}`, card: scorecard(r.patterns, assess(r.patterns, T0.lines), TA), ok: true };
    const j = judge(r.patterns, r.name); return j.readable ? { name: r.name, broken: j.hard.filter(h => !h.ok).map(h => h.key).join(', ') || 'none', dec: `${j.december.filter(x => x.ok).length}`, card: j.likeToWork, ok: j.ok } : { name: r.name, why: j.why }; });
  const good = cols.filter(c => c.card), table = [['', ...good.map(c => c.name)], ['Hard limits broken', ...good.map(c => c.broken)], ['Staffing rules met', ...good.map(c => c.dec)],
    ...(good[0]?.card ?? []).map(([k], i) => [k, ...good.map(c => c.card[i][1])])];
  const width = table[0].map((_, i) => Math.max(...table.map(r => r[i].length)));
  for (const r of table) console.log(r.map((c, i) => c.padEnd(width[i])).join('  ').trimEnd());
  for (const c of cols.filter(c => c.why)) print({ name: c.name, readable: false, why: c.why });
  return cols.some(c => c.why) ? 2 : cols.some(c => !c.ok) ? 1 : 0;
}

if (process.argv[1]?.endsWith('/judge.mjs')) {
  const args = process.argv.slice(2).filter(a => a !== '--json');
  if (!args.length) { console.error('usage: npm run judge -- <design name | grid.json | import.txt> …'); process.exit(2); }
  let rotas; try { rotas = args.map(readRota); } catch (e) { console.error(e.message); process.exit(2); }
  if (rotas.length > 1) process.exit(sideBySide(rotas));
  if (rotas[0].today) { console.error("today's link has its own length and is not held to these rules; compare a design with it: npm run judge -- today <design>"); process.exit(2); }
  const r = judge(rotas[0].patterns, rotas[0].name); if (process.argv.includes('--json')) console.log(JSON.stringify(r, null, 1)); else print(r);
  process.exit(!r.readable ? 2 : r.ok ? 0 : 1);
}
