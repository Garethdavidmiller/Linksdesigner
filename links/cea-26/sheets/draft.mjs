// A DRAFT SHEET FOR A WHAT-IF (22 Dec 2026): the usual sheet, with a front page that sets the rota beside the design it changes.
//
//   npm run draft -- <rota> --beside "Clockface" --title "Clockface with two weeks swapped" --line "One sentence under the title"
//       [--notes notes.json] [--out file.pdf]        prints to sheets/out/ unless told otherwise
//
// The usual sheet compares with today's link alone, and calls its rota a proposal with a name, a code and a pack. A what-if has none
// of those. DRAFT= turns this edition on in supplied.mjs, render.mjs and fresh.mjs; without it they print what they always have.
//
// NO FIGURE HERE IS TYPED. Every one is judge.mjs's: its scorecard, and each cover week alone (hiddenCosts). What a draft gives and
// costs is the list of figures that differ, better or worse, so nobody has to remember to look. Notes are for what no figure says:
//   { "moves": "…", "gives": ["…"], "costs": ["…"] }    and one holding a figure, other than a line number or a clock time, is refused.
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';
import { resolve, relative, basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DAYS, DAY_SHORT, classifyShift } from '../../../engine/design.js';
import { judge, scorecard, hiddenCosts } from '../../../tools/judge.mjs';
import { readRota, fingerprint } from '../../../tools/rota.mjs';
import { assess, today, sheetRules } from '../../../tools/report-data.mjs';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// Which way is better, part by part: 1 more, -1 less, 0 for the reader to weigh. A figure judge adds and this list lacks stops the
// sheet, so a new cost cannot be left off it in silence
const WAY = {
  'Full weekends off': [['Full weekends off', 1]], 'Longest wait between them': [['Longest wait between full weekends', -1]],
  'Longest run of days: fixed duties, and at worst': [['Days in a row, fixed duties', -1], ['Days in a row, at worst', -1]],
  'Single rest days': [['Single rest days', -1]], 'Breaks of three days or more': [['Breaks of three days or more', 1]], 'Six-day weeks': [['Six-day weeks', -1]],
  'Cover weeks with the Sunday after them off': [['Cover weeks with the Sunday after them off', 1]],
  'Cover weeks that can bring 14 shifts or more without two rest days together': [['Cover weeks that can bring 14 shifts or more without two rest days together', -1]],
  'Shortest rest between shifts': [['Shortest rest between shifts', 1]],
  'Fatigue warnings: fixed duties, and at worst': [['Fatigue warnings, fixed duties', -1], ['Fatigue warnings, at worst', -1]],
  'Weeks mixing earlies and lates': [['Weeks mixing earlies and lates', -1]], 'Weeks on one shift time': [['Weeks on one shift time', 1]],
  'Longest block of earlies or lates, in weeks': [['Longest block of earlies or lates, in weeks', -1], ['Longest block of earlies or lates with cover weeks, in weeks', -1]],
  'Closing weeks in a row, at most': [['Closing weeks in a row', -1]], 'Closes in any 21 days, at most': [['Closes in some 21 days', -1]],
  'Changes between earlies and lates a year, and those without two rest days': [['Changes between earlies and lates a year', 0], ['Changes between earlies and lates without two rest days', -1]],
  'Change of start time, week to week': [['Change of start time, week to week', -1]],
  'Lightest and heaviest week, Mon–Sat': [['Lightest week, Mon–Sat', 0], ['Heaviest week, Mon–Sat', -1]],
  'Leave: best, average and worst stretch for 14 days': [['Days off for 14 days’ leave, at best', 1], ['Days off for 14 days’ leave, on average', 1], ['Days off for 14 days’ leave, at worst', 1]],
  'Leave: rostered Sundays given up in the best stretch, at least': [['Rostered Sundays given up in the best stretch of leave', -1]],
  'Leave: four full weeks off costs': [['Leave that four full weeks off cost', -1]],
  'Shift times, and how many Mon–Sat are today’s': [['Shift times', -1], ['Shift times Mon–Sat that are today’s', 1]],
  'Fit to the trains: weekday, Saturday, Sunday (lower is closer)': [['Fit to the trains, weekday (lower is closer)', -1], ['Fit to the trains, Saturday (lower is closer)', -1], ['Fit to the trains, Sunday (lower is closer)', -1]],
};
const parts = v => { const m = /^(\S+) \(up to (\S+)\)$/.exec(v); return m ? [m[1], m[2]] : v.split(', '); };
const num = s => { const t = /^(\d+)h (\d+)m/.exec(s); return t ? +t[1] * 60 + +t[2] : parseFloat(s); };
// within 5% is "about the same" (knowledge/MEASURES.md) for times and fits; a count that differs always differs
const near = (a, b) => (/h \d+m|\./.test(a) || /h \d+m|\./.test(b)) && Math.abs(num(a) - num(b)) <= 0.05 * Math.max(num(a), num(b));
const kept = l => Object.fromEntries(l);

/** Every figure that differs between two scorecards: { better, worse, weigh }, each { what, was, now }. */
export function differences(was, now) {
  const out = { better: [], worse: [], weigh: [] }, W = kept(was);
  for (const [k, v] of now) {
    if (!WAY[k]) throw new Error(`draft: judge has a figure this sheet does not know, "${k}". Say which way is better in draft.mjs's WAY`);
    const a = parts(W[k]), b = parts(v); if (a.length === 1 && WAY[k].length === 2) a.push(a[0]); if (b.length === 1 && WAY[k].length === 2) b.push(b[0]);
    WAY[k].forEach(([what, way], i) => { if (num(a[i]) === num(b[i]) || Number.isNaN(num(a[i]) - num(b[i])) && a[i] === b[i] || near(a[i], b[i])) return;
      const d = Math.sign(num(b[i]) - num(a[i])) * way; out[Number.isNaN(d) || !d ? 'weigh' : d > 0 ? 'better' : 'worse'].push({ what, was: a[i], now: b[i] }); });
  }
  return out;
}

const FIGURE = /\d/, plain = s => String(s).replace(/\b\d\d:\d\d(?:–\d\d:\d\d)?/g, '').replace(/\b(?:lines?|weeks?) \d+(?:(?:, | and | to )\d+)*/gi, '');
/** Hand-written notes, checked: words only, since every figure is judge's. */
export function notesOf(n = {}) {
  for (const s of [n.moves ?? '', ...(n.gives ?? []), ...(n.costs ?? [])]) if (FIGURE.test(plain(s))) throw new Error(`draft: a note may not hold a figure ("${s}"). judge counts them; a note says what they cannot`);
  return n;
}

/** The front page and what the rest of the sheet needs to know, for `p` beside `q`. */
export function draftOf(p, q, { title, beside, notes, source = '' }) {
  const L = Object.keys(p).length, J = judge(p, 'this draft'), K = judge(q, beside); notes = notesOf(notes);
  for (const [j, n] of [[J, 'This draft'], [K, beside]]) if (!j.readable) throw new Error(`${n} is not a rota of this link: ${j.why.join('; ')}`);
  if (!J.ok) throw new Error(`this rota breaks a hard limit (${J.hard.filter(h => !h.ok).map(h => h.rule).join('; ')}), so there is nothing to show. npm run judge says where`);
  const cells = Object.keys(p).flatMap(k => DAYS.filter(d => p[k][d] !== q[k][d]).map(d => `${k}|${d}`)), lines = [...new Set(cells.map(c => +c.split('|')[0]))].sort((a, b) => a - b);
  if (!cells.length) throw new Error(`this rota is ${beside}, cell for cell`);
  const T0 = today(), TA = { patterns: T0.patterns, ...assess(T0.patterns, T0.lines) }, cT = scorecard(T0.patterns, assess(T0.patterns, T0.lines), TA), cQ = K.likeToWork, cP = J.likeToWork;
  const diff = differences(cQ, cP), hp = hiddenCosts(p), hq = hiddenCosts(q), covers = x => Object.keys(x).filter(k => x[k].mon === 'SPARE').join();
  if (covers(p) === covers(q)) covers(p).split(',').forEach((k, i) => { if (hp.alone[i] !== hq.alone[i])
    diff[hp.alone[i] < hq.alone[i] ? 'better' : 'worse'].push({ what: `Shifts without two rest days together if cover week ${k} falls badly`, was: `up to ${hq.alone[i]}`, now: `up to ${hp.alone[i]}` }); });
  const met = (j, k) => `${j[k].filter(x => x.ok).length} of ${j[k].length}`, missed = [...J.december, ...J.aims].filter(x => !x.ok);
  const rT = sheetRules({ ...TA }, TA, 'today'), rows = [['Staffing rules met', `${rT.met} of ${rT.of}`, met(K, 'december'), met(J, 'december')], ['Aims met', 'not held to them', met(K, 'aims'), met(J, 'aims')],
    ...cP.map(([k, v]) => [k, kept(cT)[k], kept(cQ)[k], v]), ['Shifts without two rest days together, at most, each cover week alone', hiddenCosts(T0.patterns).alone.join(', '), hq.alone.join(', '), hp.alone.join(', ')]];
  // the weeks to draw: each changed line, with the one a weekend shares with it. Past eight lines the grid on page 3 shows it better
  const show = [...new Set(cells.flatMap(c => { const [k, d] = c.split('|'); return d === 'sun' ? [(+k + L - 2) % L + 1, +k] : d === 'sat' ? [+k, +k % L + 1] : [+k]; }))].sort((a, b) => a - b), few = show.length <= 8;
  const cell = (x, moved) => `<td class="shift-cell${moved ? ' cell-changed' : ''}"><span class="shift-cell-btn type-${classifyShift(x)}">${x === 'SPARE' ? 'SP' : x === 'RD' ? 'RD' : x.replace('-', '<br>')}</span></td>`;
  const strip = (g, head) => `<div><h3>${esc(head)}</h3><table class="link-designer-grid print-grid"><thead><tr><th class="col-pos">Line</th>${DAYS.map(d => `<th>${DAY_SHORT[d]}</th>`).join('')}</tr></thead><tbody>${show.map(k =>
    `<tr><td class="pos-num">${k}</td>${DAYS.map(d => cell(g[k][d], p[k][d] !== q[k][d])).join('')}</tr>`).join('')}</tbody></table></div>`;
  const items = (list, more) => [...list.map(x => `<li>${esc(x.what)}: <b>${esc(x.now)}</b>, not ${esc(x.was)}</li>`), ...(more ?? []).map(s => `<li class="dnote">${esc(s)}</li>`)], g = items(diff.better, notes.gives), c = items(diff.worse, notes.costs);
  const list = l => l.length ? `<ul>${l.join('')}</ul>` : '<p>Nothing these figures show.</p>', word = (n, s) => `${n} ${s}${n === 1 ? '' : 's'}`;
  const moved = `<h2>What moves</h2><p>${notes.moves ? `${esc(notes.moves)} ` : ''}${word(cells.length, 'day')} of ${L * 7} ${cells.length === 1 ? 'is' : 'are'} different, on ${word(lines.length, 'line')}. ${few ? 'They are outlined here and on page 3.' : 'They are outlined on page 3.'}</p>${few ? `<div class="dtwo">${strip(q, beside)}${strip(p, 'This draft')}</div>` : ''}`;
  const lists = `<div class="dtwo dlists"><div><h2>Better than ${esc(beside)}</h2>${list(g)}</div><div><h2>Worse than ${esc(beside)}</h2>${list(c)}</div></div>${diff.weigh.length ? `<h2>Different, to weigh</h2><ul>${items(diff.weigh).join('')}</ul>` : ''}`;
  const about = `<p class="muted">Every hard limit is met.${missed.length ? ` <b>Not met: ${esc(missed.map(x => x.rule).join('; '))}.</b>` : ''} Better and worse list every figure that differs; times and fits within 5% are about the same, so left out. “At worst” is a cover week’s four duties placed as badly as they can fall, its Sunday worked.</p>`;
  const table = `<h2>Side by side</h2><table class="t dtable"><thead><tr><th></th><th class="num">Today</th><th class="num">${esc(beside)}</th><th class="num">This draft</th></tr></thead><tbody>${rows.map(r =>
    `<tr><td>${esc(r[0])}</td>${r.slice(1).map((v, i) => `<td class="num${i === 2 && v !== r[2] ? ' dmv' : ''}">${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table><p class="muted">Shaded: not the same as ${esc(beside)}. Today’s link is a shorter rotation, so its counts are not like for like.</p>`;
  const mast = (h, s) => `<div class="mast"><div><div class="eyebrow">Draft for the owner · not for colleagues</div><h1>${esc(h)}</h1><div class="sub">${s}</div></div></div>`;
  const foot = s => `<div class="foot"><span>${s}</span><span class="foot-id"><b>This draft</b> · what-if · ${J.fingerprint} · beside ${esc(beside)} · ${K.fingerprint}</span></div>`;
  return { title, beside, source, changed: { cells, lines: lines.length, parent: { name: beside, code: K.fingerprint } }, differences: diff,
    front: `<section class="page draft dtight">${mast(title, `This page sets the draft beside ${esc(beside)}. The usual sheet follows, which compares it with today’s link.`)}${moved}${lists}${about}${table}${foot(`Front page — beside ${esc(beside)}`)}</section>\n`,
    // the same on two pages, for a draft with more to list than one page holds
    fronts: `<section class="page draft">${mast(title, `Two front pages set this draft beside ${esc(beside)}. The usual sheet follows, which compares it with today’s link.`)}${moved}${lists}${about}${foot('Front page 1 of 2 — What it gives and costs')}</section>
<section class="page draft">${mast('Every figure, side by side', `Today’s link, ${esc(beside)} and this draft, as the judge counts them.`)}${table}${foot('Front page 2 of 2 — Side by side')}</section>\n` };
}

const CSS = `<style>
.draft h2 { margin: 13px 0 4px; } .draft h3 { font-size: 10.5px; margin: 4px 0 3px; } .draft p, .draft li { font-size: 10.5px; line-height: 1.45; } .draft ul { margin: 2px 0; padding-left: 16px; } .draft li.dnote { font-style: italic; }
.dtwo { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 16px; margin-top: 4px; } .dtwo > div { min-width: 0; } .dtable td, .dtable th { font-size: 10px; padding: 4px 6px; } .dtable td.num { white-space: nowrap; } .dtable td.dmv { background: #fff6cf; font-weight: 700; }
.draft .print-grid { table-layout: fixed; width: 100%; min-width: 0; } .draft .print-grid th, .draft .print-grid td { min-width: 0 !important; width: auto !important; } .draft .print-grid .shift-cell-btn { min-width: 0; padding-left: 0; padding-right: 0; }
.draft .print-grid td.shift-cell, .draft .print-grid .shift-cell-btn { height: 23px; } .dtight .dtable td, .dtight .dtable th { padding: 1.5px 6px; font-size: 9.6px; line-height: 1.3; } .dtight h2 { margin-top: 9px; } .dtight p.muted { font-size: 9.6px; margin: 4px 0 0; }
.print-grid td.cell-changed { outline: 2px solid var(--primary-blue); outline-offset: -1px; } .print-grid td.cell-changed .shift-cell-btn { box-shadow: none; }
</style>`;
/** The finished sheet as a draft: the front pages first, and every sentence that is true only of a proposal changed or gone. */
export function draftEdition(html, d) {
  let s = html; const must = (re, to, what) => { if (!re.test(s)) throw new Error(`draftEdition: ${what} not found; the sheet's words have changed`); re.lastIndex = 0; s = s.replace(re, () => to); };
  must(/<title>[^<]*<\/title>/, `<title>${esc(d.title)} — a draft</title>`, 'the title');
  must(/<h1>Proposed new CEA link<\/h1>/, '<h1>Against the link worked today</h1>', 'the masthead');
  must(/<div class="sub">How this rota would work[^<]*<\/div>/, `<div class="sub">The front of this sheet sets the draft beside ${esc(d.beside)}</div>`, 'the line under the masthead');
  must(/<div class="ident-eyebrow">Proposal<\/div>/, '<div class="ident-eyebrow">What-if · for the owner, not for colleagues</div>', 'the word Proposal');
  must(/<div class="ident-row"><span class="ident-k">Code<\/span><span class="ident-v tt">[^<]*<\/span><\/div>/, '', 'the code');
  must(/<p class="pcaveat">[\s\S]*?<\/p>/, '<p class="pcaveat"><b>A what-if, not a proposal.</b> It has no name or code. Colleagues and the roster office have not seen it.</p>', 'the caveat');
  must(/The rota is supplied with this PDF[\s\S]*?which are this sheet’s\. /, `${d.source ? `The rota is <span class="tt">${esc(d.source)}</span>. ` : ''}`, 'the import note');
  const at = s.indexOf('<body>'), head = s.slice(0, at); let body = s.slice(at);
  body = body.replace(/The proposal\b/g, 'This draft').replace(/\bthe proposal\b/g, 'this draft').replace(/\bProposed\b/g, 'This draft').replace(/\btoday and proposed\b/g, 'today and in this draft');
  const left = body.replace(/<style>[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, '').match(/.{0,40}\bpropos.{0,30}/i);
  if (left && !/not a proposal/.test(left[0])) throw new Error(`draftEdition: this still calls it a proposal: "${left[0]}"`);
  return head.replace('</head>', `${CSS}</head>`) + body.replace(/<section class="page/, m => d.front + m);
}

if (process.argv[1]?.endsWith('/draft.mjs')) {
  const a = process.argv.slice(2), opt = k => { const i = a.indexOf(`--${k}`); if (i < 0) return undefined; const [, v] = a.splice(i, 2); return v; };
  const beside = opt('beside'), title = opt('title'), line = opt('line'), notes = opt('notes'), to = opt('out');
  if (a.length !== 1 || !beside || !title || !line) { console.error('npm run draft -- <rota> --beside "<design>" --title "…" --line "…" [--notes notes.json] [--out file.pdf]'); process.exit(2); }
  const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = resolve(HERE, '../../..'), p = readRota(a[0]), q = readRota(beside);
  try {
    const src = relative(ROOT, resolve(a[0])), d = draftOf(p.patterns, q.patterns, { title, beside: q.name, notes: notes ? JSON.parse(readFileSync(notes, 'utf8')) : {}, source: src.startsWith('..') || !/\.(json|txt)$/.test(src) ? '' : src });
    const base = `draft-${basename(a[0]).replace(/\.\w+$/, '').replace(/ /g, '-')}-${fingerprint(p.patterns)}`, tmp = mkdtempSync(join(tmpdir(), 'draft-')), file = join(tmp, 'draft.json'), out = to ? resolve(to) : `${HERE}/out/${base}.pdf`; mkdirSync(dirname(out), { recursive: true });
    // one front page, or two where render.mjs finds that one runs over
    const print = front => { writeFileSync(file, JSON.stringify({ patterns: p.patterns, ...d, front, fronts: undefined }));
      execFileSync('node', [`${HERE}/supplied.mjs`, file, 'This draft', line, 'WHAT-IF'], { encoding: 'utf8', stdio: 'pipe', env: { ...process.env, DRAFT: file, OUT: out } }); };
    try { try { print(d.front); } catch (e) { if (!/runs onto another sheet|runs into the page's footer/.test(e.stderr)) throw new Error(e.stderr || e.message); print(d.fronts); } } finally { rmSync(tmp, { recursive: true, force: true }); }
    console.log(`draft: ${out}${process.env.HTML_ONLY ? ' (the .html only)' : ''}`);
  } catch (e) { console.error(`draft: ${e.message}`); process.exit(1); }
}
