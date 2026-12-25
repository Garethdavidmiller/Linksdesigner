// THE ONE-PAGE SUMMARY (owner, 29 Sep 2026: a plain summary of every proposal, packed with the sheets).
// Every proposal in this folder on one A4 page against today's link. Nothing is typed: the rules, fatigue,
// run, weekend and rest columns are `folderStats` — the figures the sheets themselves print — and the rest
// are counted here from the same JSON rotations:
//   days a week    Monday to Saturday duties + 4 per cover week, over the lines (Sundays are overtime);
//                  the figure the colleague presentation quotes (today 4.20, Familiar Nine 4.17)
//   days a year    days a week × 365/7
//   average shift  Monday to Saturday timed duties (today 8h14, Familiar Nine 8h20)
//   finishes 23:00+ and Saturdays a year — per person, averaged over the whole link; cover weeks add none
//
//   node links/cea-26/sheets/summary-sheet.mjs   → sheets/out/links-26-summary.pdf (the one people have is kept: print.mjs keepSent)
import { fileURLToPath } from 'node:url';
import { LINES, COVER_WEEKS, DAYS_CEILING, CONTRACT_MINUTES, daysAYear, monSatMinutes, longDates } from '../../../tools/link.mjs';
import { kindBlocks, blockText } from '../../../tools/blocks.mjs';
import { folderStats, today, assess, sheetRules as currentRules, dutyMinutes, startMinutes, endMinutes } from '../../../tools/report-data.mjs';
import { browser, fitPages, styleLinks, keepSent } from '../../../tools/print.mjs';
import fs from 'node:fs';
import { waivedRows, WAIVERS, waiveShort, SHORTLIST } from './fresh.mjs';
import { WORDS } from './plain.mjs';
import { scoreOrder } from '../../../engine/adjacency.js';
const DAYS=['sun','mon','tue','wed','thu','fri','sat'];
const timed = s => /^\d\d:\d\d-\d\d:\d\d$/.test(s);
function extra(p){ const L=Object.keys(p).length; let cover=0,dx=0,mins=0,minsAll=0,nAll=0,late=0,sat=0;
  for (const r of Object.values(p)){ if (DAYS.every(d=>r[d]==='SPARE')){cover++;continue;}
    for (const d of DAYS){ const s=r[d]; if(!timed(s)) continue; const m=dutyMinutes(s); minsAll+=m;nAll++;
      if(d!=='sun'){dx++;mins+=m;} if(endMinutes(s)>=1380||endMinutes(s)<startMinutes(s)) late++; if(d==='sat') sat++; } }
  const dpw=(dx+4*cover)/L;
  // the columns that separate the proposals (3 Oct 2026, reader's critique: four columns were identical on every row)
  const A = assess(p, L), wk = Object.values(p).filter(r => r.mon !== 'SPARE').map(r => ['mon','tue','wed','thu','fri','sat'].reduce((s, d) => s + (timed(r[d]) ? dutyMinutes(r[d]) : 0), 0));
  const step = scoreOrder(p, Object.keys(p), { maxRunTarget: 6 }).gentleMean;
  return { L, cover, dpw, dpy: dpw*365/7, avg: mins/dx, avgAll: minsAll/nAll, late: late*52/L, sat: sat*52/L, heavy: Math.max(...wk), oneTurn: A.feel.oneTurn, working: A.feel.workingLines, mixed: A.feel.hybrid, step, block: kindBlocks(p) }; }
const T=today();
// the longest wait between two full weekends, in weeks (plain.mjs's measure): the one thing that told Second Nature and
// Second Wind apart, and a seven-in-26 that can be ten weeks apart is not the same offer as one never five apart
const gapOf = p => { const L=Object.keys(p).length, off = s => !timed(s) && s !== 'SPARE', at = [];
  for (let k = 1; k <= L; k++) if (off(p[String(k)].sat) && off(p[String(k % L + 1)].sun)) at.push(k);
  return at.length ? Math.max(...at.map((k, i) => i < at.length - 1 ? at[i + 1] - k : at[0] + L - k)) : null; };

const hm = m => `${Math.floor(m/60)}h ${String(Math.round(m%60)).padStart(2,'0')}m`;  // the sheets' own format, "13h 35m"
const TA = assess(T.patterns, T.lines);
const rows = folderStats().map(f => { const j=JSON.parse(fs.readFileSync(f.url,'utf8')); const p=j.patterns??j; const x=extra(p);
  return { name:f.name, code:f.code, met:f.rules.met, of:f.rules.of, waived:waivedRows(f.code, f.rules.rows).length, present:f.fixedPresent, presentW:f.worstPresent, hard:f.turnarounds>0 || f.run>13 || monSatMinutes(p)!==CONTRACT_MINUTES || daysAYear(p)>DAYS_CEILING+1e-9,   // every hard limit, the contract and the days ceiling (RULES.md) included
    thirty:String(f.url).includes('/30-days-off/'), turns:f.turnarounds, run:f.fixedRun, runW:f.run, wkd:`${f.weekends} in ${x.L}`, gap:gapOf(p), wkYear:f.weekends*52/x.L, rest:f.rest, times:`${f.distinct} (${f.newTimes} new)`, ...x }; });
// a proposal that breaks a HARD limit cannot be run as it stands, so it sorts last whatever it scores (accuracy audit,
// 1 Oct 2026 — it sat mid-table on its rules count)
rows.sort((a,b)=> a.hard-b.hard || b.met-a.met || a.present-b.present || a.name.localeCompare(b.name, 'en-GB', { numeric: true }));
const todayRow = { name:'Today’s link', code:'20 weeks', met:null, of:null, present:TA.fixed.present, presentW:TA.fatigue.present, run:TA.fixed.run, runW:TA.checks.longestStretch, wkd:`${TA.checks.weekendsOff} in 20`, gap:gapOf(T.patterns), wkYear:TA.checks.weekendsOff*52/20, rest:TA.rest?.minutes, times:`${TA.feel.distinctTimes}`, ...extra(T.patterns) };
// today's rules met, the rules sheet's own figure
{ const R0 = currentRules({ patterns:T.patterns, ...TA }, TA, 'today'); todayRow.met = R0.met; todayRow.of = R0.of; }
// THE STAR BESIDE THE NAME SINCE 8 NOV 2026: the three shortlisted that day all carry the 30-day line too, and a third line in three
// name cells ran the page past its 80% floor, so the star sits after the name, where the band's "marked ★" already explains it
const tr = (r, cls='') => `<tr class="${cls}"><td class="n"><b>${r.name}</b>${SHORTLIST.includes(r.name) ? '<em class="sl" aria-label="shortlisted">★</em>' : ''}<span>${r.code}</span>${r.thirty ? '<em class="tl">30 days off for 14 days’ leave</em>' : ''}${r.hard ? '<em class="hl">✕ cannot be run as it stands</em>' : ''}</td><td class="${r.met===r.of?'good':''}">${r.met} of ${r.of}${r.waived ? `<span class="wv">${r.waived} waived‡</span>` : ''}</td><td class="${r.present===0?'good':''}">${r.present}<span class="wv">up to ${r.presentW}<sup class="fn">§</sup></span></td><td>${r.run}<span class="wv">up to ${r.runW}<sup class="fn">§</sup></span></td><td>${r.wkd}<span class="wv">about ${Math.round(r.wkYear)} a year${r.gap ? ` · ${r.gap} weeks apart at most` : ''}</span></td><td class="${r.turns ? 'bad' : ''}">${r.rest==null?'—':`${r.turns ? '✕ ' : ''}${hm(r.rest)}`}${r.turns ? '<span class="wv">under the 12-hour limit</span>' : ''}</td><td>${r.times}</td><td${r.L === LINES && r.dpy > DAYS_CEILING + 1e-9 ? ' class="bad"' : ''}>${r.dpy.toFixed(1)}</td><td>${hm(r.heavy)}</td><td>${r.oneTurn} of ${r.working}<span class="wv">blocks ${blockText(r.block)}</span></td><td>${r.mixed}</td><td>${hm(r.step)}</td><td>${Math.round(r.late)}</td></tr>`;
// THE FAMILY'S LOOK (pack polish, 1 Nov 2026, from screenshots of the whole pack). This page was the one document without
// the navy band, with a navy table header in white sentence case where every other table in the pack is light grey in small
// capitals, and in the decks' blue-greys rather than the documents' greys and green. It now loads the app's stylesheet for the
// same colours, carries the band (eyebrow, title, the line that was its lead, a Prepared line), stripes its rows, sets every
// cell's first line on one baseline, keeps tabular figures for the figures (they widened the hyphens in the codes and the
// headings) and footnotes in two columns. The figures and the order are unchanged.
const SHEETS = new URL('./', import.meta.url);
fs.mkdirSync(new URL('out/', SHEETS), { recursive: true });
// A COUNT IN WORDS, AND NEVER "undefined" (6 Nov 2026): the 30-day count was read from a list that stopped at six, so the
// seventh 30-day design printed "and the undefined where 14 days' leave buys 30 days off". The list runs to twenty now, a
// larger count prints as a figure, and the page is refused below if "undefined" or "NaN" reaches it from anywhere
const countWord = n => 'no one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ')[n] ?? String(n);
// in full, with the no-break spaces longDates (link.mjs) used to put in: a short September is "Sept", which longDates lets through (25 December 2026)
const PREPARED = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).replace(/ /g, '\u00a0');
const html = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>New CEA link proposals — at a glance</title>
${styleLinks(SHEETS, ['satin.css', 'proposal.css', 'folder.css'])}</head><body class="every"><section class="page">
<div class="mast"><div><div class="eyebrow">Marylebone Roster · Link design · At a glance</div><h1>New CEA link proposals — at a glance</h1>
<div class="sub">${rows.length === 1 ? 'The one proposal' : `All ${rows.length} proposals`} against today’s link. <b>${WORDS.chosen.name} is the new CEA link, from January 2027</b>; the others are here to compare. The ${countWord(SHORTLIST.length)} shortlisted ones are marked ★, and the ${countWord(rows.filter(r => r.thirty).length)} where 14 days’ leave buys 30 days off, as today, say so. Sorted by December rules met, then avoidable fatigue warnings, then by name${rows.some(r => r.hard) ? '; a proposal that breaks a hard limit cannot be run as it stands and comes last' : ''}.<span class="how"> Every figure is worked out from the rota, by the same checks for each.</span> Staffing levels and Sunday cover confirmed verbally (29 Sep 2026); the ${LINES}-line link, ${COVER_WEEKS} cover weeks and a ceiling of ${DAYS_CEILING} contracted days a year set on 1 Oct 2026.</div>
<div class="meta">Prepared ${PREPARED} · every figure is computed from the rotas</div></div></div>
<table><thead><tr><th>Proposal · code</th><th>December rules met</th><th>Avoidable fatigue warnings<sup class="fn">§</sup></th><th>Most days in a row<sup class="fn">§</sup></th><th>Full weekends off</th><th>Shortest rest between shifts<sup class="fn">§</sup></th><th>Shift times</th><th>Days a year*</th><th>Heaviest week, <span style="white-space:nowrap">Mon–Sat</span></th><th>Weeks on one shift time, all earlies or all lates</th><th class="mix">Weeks mixing earlies and lates</th><th><span style="white-space:nowrap">Week-to-week</span> change of start</th><th>Finishes 23:00+ a year†</th></tr></thead><tbody>
${tr(todayRow,'today')}
${rows.map(r=>tr(r)).join('\n')}
</tbody></table>
<div class="fnotes"><p>* Monday to Saturday, with a cover week counted as 4 days (Sundays are overtime and left out). † Each person, on average across the whole link, Sundays included; cover-week duties are not known yet and are left out. “Shift times” counts different start–finish times; “new” means nobody works that time today. <b class="gk">Green</b>: every December rule met, or no avoidable fatigue warning in the fixed duties.</p><p>“Weeks on one shift time” means one shift time Monday to Friday, all earlies or all lates; beneath it, the longest block of weeks in a row on one kind, “up to” if the cover weeks beside it go the same way. The week-to-week change is the average move of the start time from one week to the next.</p><p>§ On the duties the rota fixes, the cover weeks left out for the proposal and today alike; “up to” is the worst place a cover week’s four duties could fall, its Sunday worked as overtime — for the 55-hour week, as <span style="white-space:nowrap">8-hour</span> duties. Avoidable fatigue warnings come from the ORR’s good-practice list plus rail-industry checks, leaving out the two that come with the station and the link — the 06:20 open and a weekly rotation — and are reported, never pass or fail.</p>${rows.some(r => r.waived) ? `<p>‡ A rule set aside for that proposal (${rows.filter(r => r.waived).map(r => `${r.name}: the ${WAIVERS[r.code].keys.map(waiveShort).join(' and ')}, ${WAIVERS[r.code].date.replace(/ (\w{3})\w+ /, ' $1 ')}`).join('; ')}).</p>` : ''}<p>Full detail for each proposal is in its own eight-page sheet; the rules themselves are in <span style="white-space:nowrap">links-26-rules.pdf</span>.</p></div>
<div class="foot"><span>Page 1 of 1 — Every proposal against today’s link</span><span><b>At a glance</b> · Marylebone Roster</span></div></section>
</body></html>`;
const OUT = fileURLToPath(new URL('out/links-26-summary.pdf', import.meta.url));
if (/\bundefined\b|\bNaN\b/.test(html.replace(/<style[\s\S]*?<\/style>/, ''))) throw new Error('summary-sheet: "undefined" or "NaN" in the page — a figure or a word is missing');
const htmlOut = fileURLToPath(new URL('out/links-26-summary.html', import.meta.url)); fs.writeFileSync(htmlOut, longDates(html));   // in sheets/out/, gitignored
const b = await browser(); const pg = await b.newPage(); await pg.goto('file://' + htmlOut); await pg.evaluate(() => document.fonts.ready);
const [k] = await fitPages(pg, 'the summary', { width: 1047, least: .66 });   // one page, however many designs
await pg.pdf({ path: OUT, printBackground: true, preferCSSPageSize: true }); await b.close();
keepSent(OUT, new URL('../pdf/links-26-summary.pdf', import.meta.url));
console.log(`the summary: ${rows.length} proposals, today meets ${todayRow.met} of ${todayRow.of}, type at ${Math.round(k * 100)}%`);
