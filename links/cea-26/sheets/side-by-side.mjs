// TWO PAGES FOR A CHOICE BETWEEN DESIGNS (22 Dec 2026), each one side of A4, for any two to four designs.
//
//   npm run compare -- "Balanced V6" "Level Crossing" "Middle Ground"      every figure, side by side with today's link
//   npm run means   -- "Balanced V6" "Level Crossing" "Middle Ground"      what each would mean for six kinds of colleague (one design will do)
//       a rota nobody has kept: "A working name=my-rota.json". The page is then a draft and goes to private/
//       [--out file.pdf]        otherwise sheets/out/
//
// Before this the comparison was three scripts whose sentences were written for Balanced V6, Level Crossing and Middle Ground, and
// refused any other three (record/links-26/tooling/: glance-sheet, what-it-means-sheet and -data). Here nothing is written about a design:
// deck-facts.mjs counts, and every sentence is chosen by the counts. A new measure needs one line in MEASURES and the pages follow.
//
// THE LOOK is Satin's, the app's own printouts' (styles/satin.css). The older sheets keep the look they were sent in.
// THE COLOURS AND MARKS (knowledge/PEOPLE.md): ✓ and ▲ compare with TODAY'S link only; between designs it is bold. A difference is a
// difference for a count; a time, a fit or a length within 5% is about the same, so it earns neither a mark nor bold. A TO Z, no
// recommendation, no place in a league, and nothing about how a link is chosen.
import { writeFileSync, mkdirSync } from 'node:fs';
import { join, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { browser, styleLinks } from '../../../tools/print.mjs';
import { longDates } from '../../../tools/link.mjs';
import { deckFacts, hm, fitCmp, PAY } from './deck-facts.mjs';
import { whoIs, payChange, closerCut, WORDS } from './deck.mjs';

const ROOT = fileURLToPath(new URL('../../../', import.meta.url)), SHEETS = new URL('./', import.meta.url), r = Math.round;
const NUM = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'], word = n => NUM[n] ?? String(n), Cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const and = a => a.length < 2 ? a[0] ?? '' : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`, upTo = (a, b) => b > (+a || 0) ? `${a}, up to ${b}` : `${a}`, esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const time = m => hm(r(m)), none = n => n ? `${n}` : 'none', gross = x => x ? `£${Math.abs(x)} ${x < 0 ? 'less' : 'more'}` : 'the same', near = (a, b) => fitCmp(a, b) === 'same';
/** Pay for somebody who works no overtime at all, against today: the Saturday quarter alone, to the nearest £10. */
export const noOvertime = (T, D) => r(payChange(T, D).sat * PAY.rate / 10) * 10;
/** What swapping every early that finishes before 14:00 for that day's longest late adds in a year, paid at time and a quarter, to £10. */
export const swapPounds = F => r(F.swapEarly / 60 * PAY.rate125 * PAY.rate / 10) * 10;

/** Every measure either page prints. n: the number compared (a list is compared part by part); show: how it is printed; way: 1 more is
 *  better, -1 less, 0 a matter of taste; soft: within 5% is the same; flat: never bold, for a reason the notes give. */
const M = (label, n, show = none, way = 0, more = {}) => ({ label, n, show: more.raw ? show : (F, T) => show(n(F, T)), way, ...more });
export const MEASURES = {
  weekends: M('Full weekends off, a year', F => r(F.weekendsYear), none, 1), gap: M('Longest wait between full weekends, in weeks', F => F.gap ?? Infinity, n => n === Infinity ? 'none off' : `${n}`, -1),
  leaveBest: M('Days off in a row for 14 days’ leave, at best', F => F.leave.best, none, 1), leaveFour: M('Leave for four full weeks off', F => F.leave.fourWeeks, n => `${n} days`, -1),
  sundaysLost: M('Rostered Sundays inside the longest leave', F => F.sundaysInLeave, none, -1), long: M('Breaks of three days or more, a year', F => r(F.longYear), none, 1), single: M('Single rest days, a year', F => r(F.singleYear), none, -1), six: M('Six-day weeks, a year', F => r(F.sixYear), none, -1),
  run: M('Most days in a row', F => F.run, none, -1), rest: M('Shortest rest between shifts', F => F.rest, time, 1, { soft: true }),
  one: M('Weeks a year on one shift time', F => r(F.one * 52 / F.L), none, 1), mixed: M('Weeks a year mixing earlies and lates', F => r(F.mixed * 52 / F.L), none, -1), step: M('Change of start time, week to week', F => F.step, time, -1, { soft: true }),
  block: M('Weeks of earlies, or of lates, in a row', F => [F.block, F.blockWorst], F => upTo(F.block, F.blockWorst), -1, { raw: true }), closeRun: M('Closing weeks together', F => F.closeRun, n => n > 1 ? `up to ${n}` : 'never', -1), fresh: M('New shift times to learn', F => F.fresh.length, none, -1),
  open: M('Starts at 06:20, a year', F => r(F.open0620)), early14: M('Finishes before 14:00, a year', F => r(F.early14), none, 1), late23: M('Finishes at 23:00 or later, a year', F => r(F.late23), none, -1),
  closerWk: M('Longest closing shift, weekday', F => Math.max(...F.closerMins.wk), time, -1, { soft: true }),
  over830: M('Shifts over 8h 30m, Mon–Sat, a year', F => r(F.over830), none, -1), longest: M('Longest shift, any day', F => F.longest, time, -1, { soft: true }), saturdays: M('Saturdays at work, a year', F => r(F.sat), none, -1),
  runWorst: M('Most days in a row', F => F.runWorst, none, -1), warnWorst: M('Avoidable fatigue warnings', F => F.warningsWorst, none, -1), seven: M('Most hours in any seven days', F => F.seven, n => n === null ? 'not worked out' : time(n), -1, { soft: true }), warnCovers: M('Cover weeks that risk 14 shifts unbroken', F => F.warnCovers, none, -1),
  leaveRange: M('Days off for 14 days’ leave: best · worst place', F => [F.leave.best, F.leave.worst], F => `${F.leave.best} · ${F.leave.worst}`, 1, { raw: true }), lateBoth: M('Finishes from 22:00 · 23:00, a year', F => [r(F.late22), r(F.late23)], F => `${r(F.late22)} · ${r(F.late23)}`, -1, { raw: true }),
  closerWe: M('Longest closing shift, weekend', F => Math.max(...F.closerMins.sat, ...F.closerMins.sun), time, -1, { soft: true }), fits: M('Fit to the trains: weekday · Sat · Sun', F => [F.fits.wk, F.fits.sat, F.fits.sun], F => ['wk', 'sat', 'sun'].map(k => r(F.fits[k])).join(' · '), -1, { raw: true, soft: true }),
  met: M('December staffing rules met', F => F.met, F => `${F.met} of ${F.of}`, 1, { raw: true }), warnings: M('Avoidable fatigue warnings', F => F.warnings, none, -1), floor: M('Fewest on the floor at any time', F => Math.min(...F.floor), none, 1),
  payShare: M('Your pay, about, with your share of Sundays', (F, T) => F === T ? 0 : payChange(T, F).pounds, (F, T) => F === T ? '—' : gross(payChange(T, F).pounds), 1, { raw: true, flat: true }), payNone: M('Your pay, about, with no overtime', (F, T) => F === T ? 0 : noOvertime(T, F), (F, T) => F === T ? '—' : gross(noOvertime(T, F)), 1, { raw: true, flat: true }),
  // What it means: the same people's own words for some of the above, and what only one kind of colleague asks about
  earlies: M('Earlies a year', F => r(F.earlyYear), none, 1), lates: M('Lates a year', F => r(F.lateYear), none, 1), avgEarly: M('Average early', F => F.avgEarly, time, -1, { soft: true }), avgLate: M('Average late, closing shifts included', F => F.avgLate, time, -1, { soft: true }), long830: M('Earlies over 8h 30m, a year', F => r(F.over830early), none, -1),
  swap: M('How much longer a late is than that day’s early', F => r(F.swap ?? 0), F => F.swap === null ? 'nothing to swap' : r(F.swap) === 0 ? 'the same' : `${F.swap > 0 ? '+' : '−'}${Math.abs(r(F.swap))} min`, 1, { raw: true, flat: true }), swapAdds: M('Swapping every finish before 14:00 for a late adds', F => r(F.swapEarly), n => n ? `${hm(n)}` : 'nothing', 1, { flat: true }), swapPay: M('That overtime, about, at time and a quarter', swapPounds, n => n ? `£${n}` : 'none', 1, { flat: true }),
  sundays: M('Sundays a year, at time and a half', F => r(F.sun), none, 0), sunHours: M('Sunday hours a year', F => r(F.sunMins / 60), none, 0), satHours: M('Saturday hours a year, at time and a quarter', F => r(F.satMins / 60), none, 0),
  daysRun: M('Most days in a row', F => [F.run, F.runWorst], F => upTo(F.run, F.runWorst), -1, { raw: true }), warns: M('Avoidable fatigue warnings', F => [F.warnings, F.warningsWorst], F => upTo(none(F.warnings), F.warningsWorst), -1, { raw: true }),
};
/** The same measures in a few words, for the cards: "ahead on …". */
const SHORT = { weekends: 'full weekends off', gap: 'the wait between them', leaveRange: 'days off for 14 days’ leave', leaveFour: 'leave for four weeks off', sundaysLost: 'Sundays inside the longest leave', long: 'breaks of three days or more', single: 'single rest days', six: 'six-day weeks', run: 'days in a row', rest: 'rest between shifts', saturdays: 'Saturdays', lateBoth: 'late finishes', early14: 'finishes before 14:00', closerWk: 'the weekday close', closerWe: 'the weekend close', longest: 'the longest shift', over830: 'shifts over 8h 30m',
  one: 'weeks on one shift time', mixed: 'mixed weeks', block: 'runs of one kind', closeRun: 'keeping closing weeks apart', step: 'changes of start time', fresh: 'new shift times', runWorst: 'days in a row at worst', warnWorst: 'fatigue warnings at worst', seven: 'hours in seven days at worst', warnCovers: 'rest around cover weeks', met: 'staffing rules', floor: 'people on the floor', warnings: 'fatigue warnings', fits: 'fit to the trains' };
const sign = (a, b, m) => a === null || b === null ? NaN : a === b || m.soft && near(a, b) ? 0 : Math.sign(b - a) * m.way;
/** Better or worse than `was`, or '' where the parts disagree, the measure is a matter of taste, or the difference is within 5%. */
export function against(m, was, now, T) { const a = [m.n(was, T)].flat(), b = [m.n(now, T)].flat(), d = a.map((x, i) => sign(x, b[i], m));
  return !m.way || d.some(Number.isNaN) || d.every(x => x === 0) ? '' : d.every(x => x >= 0) ? 'better' : d.every(x => x <= 0) ? 'worse' : ''; }
/** Which of the designs are best on a measure: none are beaten, and somebody is. Bold on both pages. */
export const best = (m, D, T) => m.flat || !m.way || D.length < 2 ? [] : (b => b.length < D.length ? b : [])(D.filter(x => D.every(y => against(m, x, y, T) !== 'better') && D.some(y => against(m, y, x, T) === 'better')));
/** What a design alone leads on, or alone trails on: ahead of, or behind, every other. */
export const alone = (m, x, D, T, way) => !m.flat && D.length > 1 && D.every(y => y === x || against(m, y, x, T) === way);
const same = (m, D, T) => D.every(d => m.show(d, T) === m.show(D[0], T));

const WORST = 'If a cover week falls badly', GROUPS = [['Leave and time off', ['weekends', 'gap', 'leaveRange', 'leaveFour', 'sundaysLost', 'long', 'single', 'six', 'run', 'rest']],
  ['Your shifts', ['saturdays', 'lateBoth', 'early14', 'open', 'closerWk', 'closerWe', 'longest', 'over830', 'one', 'mixed', 'block', 'closeRun', 'step', 'fresh']],
  [WORST, ['runWorst', 'warnWorst', 'seven', 'warnCovers']], ['Staffing, trains and pay', ['met', 'floor', 'warnings', 'fits', 'payShare', 'payNone']]];
const tile = v => `<span class="tile ${v.mark}">${say[v.mark]}${v.best ? `<b>${esc(v.text)}</b>` : esc(v.text)}</span>`;
/** The shared figures, three to a row or four alone, and no row left with one on its own. */
const rowsOf = l => { const n = l.length === 4 ? 1 : Math.ceil(l.length / 3), out = []; for (let i = 0, at = 0; i < n; i++) { const c = Math.ceil((l.length - at) / (n - i)); out.push(l.slice(at, at + c)); at += c; } return out; };
const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`, ICONS = { sun: svg('<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>'), moon: svg('<path d="M20 14.2A8.3 8.3 0 1 1 9.8 4a6.6 6.6 0 0 0 10.2 10.2z"/>'), swap: svg('<path d="M4 8.5h14M14.5 5l3.5 3.5L14.5 12M20 15.5H6M9.5 12L6 15.5 9.5 19"/>'), week: svg('<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 2.8V7M16 2.8V7"/><circle cx="8.2" cy="14.8" r="1.3"/>'),
  pound: svg('<path d="M17 7.2A4.2 4.2 0 0 0 9 9v5.5c0 2-1 3.6-2.5 4.5H17.5M6.5 12.6h7.5"/>'), leave: svg('<rect x="3.5" y="8" width="17" height="11.5" rx="2.5"/><path d="M9 8V5.8A1.8 1.8 0 0 1 10.8 4h2.4A1.8 1.8 0 0 1 15 5.8V8M3.5 13h17"/>'), people: svg('<circle cx="9" cy="8.5" r="3.3"/><path d="M2.8 19.5c.4-3.6 2.9-5.6 6.2-5.6s5.8 2 6.2 5.6M15.6 5.5a3.2 3.2 0 0 1 0 6M17.6 14.3c2 .7 3.3 2.5 3.6 5.2"/>') };
const say = { better: '<i class="up">✓</i>', worse: '<i class="down">▲</i>', '': '' };

/** The comparison as data: rows that differ, by group; rows the designs share; and each one's own lead and cost. */
export function comparison(T, D) {
  const all = GROUPS.flatMap(([g, keys]) => keys.map(k => ({ g, k, m: MEASURES[k] }))), shared = all.filter(x => same(x.m, D, T)), differ = all.filter(x => !shared.includes(x));
  return { differ: GROUPS.map(([g]) => ({ g, rows: differ.filter(x => x.g === g).map(({ k, m }) => ({ k, label: m.label, today: m.show(T, T), cells: D.map(d => ({ text: m.show(d, T), mark: against(m, T, d, T), best: best(m, D, T).includes(d) })) })) })).filter(x => x.rows.length),
    shared: shared.map(({ g, k, m }) => ({ k, label: g === WORST ? `${m.label}, at worst` : m.label, today: m.show(T, T), text: m.show(D[0], T), mark: against(m, T, D[0], T) })),
    cards: D.map(d => ({ lead: differ.filter(x => alone(x.m, d, D, T, 'better')).map(x => SHORT[x.k]), trail: differ.filter(x => alone(x.m, d, D, T, 'worse')).map(x => SHORT[x.k]) })) };
}

/** The six kinds of colleague, and everybody: each a sentence the counts choose, then the rows it rests on. */
export function groups(T, D, names) {
  const one = D.length === 1, each = one ? '' : D.length === 2 ? ' on both' : ' on each', trend = (k, more, fewer, level, mixed) => { const m = MEASURES[k], s = D.map(d => { const a = [m.n(T, T)].flat()[0], b = [m.n(d, T)].flat()[0]; return m.soft && near(a, b) ? 0 : Math.sign(b - a); }); return s.every(x => x > 0) ? more : s.every(x => x < 0) ? fewer : s.every(x => x === 0) ? level : mixed; };
  const lead = (k, long) => { const i = D.findIndex(d => alone(MEASURES[k], d, D, T, 'better')); return i < 0 ? '' : ` ${names[i]} has the ${long}.`; }, est = (a, b) => D.length === 2 ? a : b, range = f => { const v = D.map(f), lo = Math.min(...v.map(Math.abs)), hi = Math.max(...v.map(Math.abs)); return `${lo === hi ? `£${lo}` : `£${lo} to £${hi}`}`; };
  const money = (f, why) => { const v = D.map(f); return v.every(x => x < 0) ? `About ${range(f)} a year less${each}, gross: ${why}` : v.every(x => x > 0) ? `About ${range(f)} a year more${each}, gross: ${why}` : v.every(x => x === 0) ? `About the same pay as today${each}: ${why}` : `Between about ${gross(Math.min(...v))} and ${gross(Math.max(...v))} a year, gross: ${why}`; };
  const sats = trend('saturdays', 'more Saturdays at time and a quarter', 'fewer Saturdays at time and a quarter', 'as many Saturdays as today', 'a different number of Saturdays'), sunH = trend('sunHours', 'more Sunday hours', 'fewer Sunday hours', 'as many Sunday hours', 'a different number of Sunday hours'), sh = trend('satHours', 'more Saturday hours at time and a quarter', 'fewer Saturday hours at time and a quarter', 'the same Saturday hours', 'different Saturday hours');
  const cuts = D.map(d => closerCut(T, d)), least = Math.min(...cuts.map(c => c.least)), most = Math.max(...cuts.map(c => c.most)), closers = least > 0 ? `every closing shift ${least === most ? least : `${least} to ${most}`} minutes shorter` : cuts.every(c => c.least >= 0) ? 'no closing shift longer than today’s' : `some closing shifts longer than today’s`;
  const cr = D.map(d => d.closeRun), apart = cr.every(n => n <= 1) ? ' No two closing weeks come together, cover weeks aside.' : cr.every(n => n > 1) ? ` Closing weeks come together${each}, cover weeks aside.` : ` Closing weeks come together on ${and(names.filter((_, i) => cr[i] > 1))}, cover weeks aside.`;
  const fourAs = trend('leaveFour', 'more leave than today', 'less leave than today', 'the same leave as today', null), bestAs = trend('leaveBest', 'further than today', 'less far than today', 'as far as today', null), worst = D.map(d => d.runWorst), over = names.filter((_, i) => worst[i] > T.runWorst);
  const runs = trend('block', 'longer', 'shorter', 'same', 'mixed'), G = (who, icon, gist, keys) => ({ who, icon, gist: gist.replace(/\s+/g, ' ').trim(), rows: keys.map(k => { const [key, way] = [k].flat(), m = way === undefined ? MEASURES[key] : { ...MEASURES[key], way }, b = best(m, D, T); return { k: key, label: m.label, today: m.show(T, T), cells: D.map(d => ({ text: m.show(d, T), mark: against(m, T, d, T), best: b.includes(d) })) }; }) });
  return [
    G('…prefer earlies', 'sun', `${trend('earlies', 'More earlies', 'Fewer earlies', 'As many earlies', 'More earlies on some, fewer on others')}${each} than today${trend('early14', ', and more that finish before 14:00', ', and fewer that finish before 14:00', '', '')}.${lead('block', est('shorter runs of one kind', 'shortest runs of one kind'))}`.replace('As many earlies than', 'As many earlies as').replace(/(As many earlies(?: on (?:both|each))?) than/, '$1 as'), ['earlies', ['open', 1], 'avgEarly', 'long830', 'early14', 'block']),
    G('…prefer lates', 'moon', `${trend('lates', 'More lates', 'Fewer lates', 'As many lates', 'More lates on some, fewer on others')}${each}, and ${closers}.${apart}`, ['lates', 'avgLate', 'closerWk', ['late23', 0], 'closeRun']),
    G('…swap earlies for lates, for the overtime', 'swap', `Swapping the shortest earlies brings ${trend('swapPay', 'more', 'less', 'about as much', 'a different amount of')} overtime${each} ${trend('swapPay', 'than today', 'than today', 'as today', 'from today')}. Other swaps may still add paid time.${runs === 'longer' ? ' Longer runs of one kind can make a partner harder to find.' : ''}`, ['swap', 'swapAdds', 'swapPay']),
    G('…work your share of Sundays and no other overtime', 'week', money(d => payChange(T, d).pounds, `${sats}, and ${sunH}.`), ['sundays', 'sunHours', 'payShare']),
    G('…work no overtime at all', 'pound', money(d => noOvertime(T, d), `${sh}.`), ['satHours', 'payNone']),
    G('…save your leave for long breaks', 'leave', `${fourAs ? `Four full weeks off take ${fourAs}${each}` : 'Four full weeks off take more leave on some than on others'}, and ${bestAs ? `14 days at best go ${bestAs}` : '14 days at best go further on some than on others'}. ${Cap(trend('long', 'more', 'fewer', 'as many', 'a different number of'))} breaks of three days or more${trend('long', ' than today', ' than today', ' as today', '')}.`, ['leaveFour', 'leaveBest', 'sundaysLost', 'long', 'single']),
    G('Whoever you are', 'people', `What everybody gets, cover weeks aside.${over.length ? ` If a cover week falls badly, ${over.map((n) => `${n} can make ${word(D[names.indexOf(n)].runWorst)} days in a row`).join(' and ')}; today’s worst is ${word(T.runWorst)}.` : ''}`, ['weekends', 'daysRun', 'rest', 'warns'])];
}

/** A figure keeps what it belongs to: no line ends between a number and its unit, or inside a design's name. */
const tidy = (h, names) => h.replace(/(<style[\s\S]*?<\/style>)|(?<=>)([^<]+)(?=<)/g, (_, keep, t) => keep ?? (names.includes(t) ? t : names.reduce((s, n) => s.replaceAll(n, n.replace(/ /g, '\u00a0')), t)).replace(/\b(\d+h) (\d\dm)\b/g, '$1\u00a0$2').replace(/\b(\d+) (of|days|weeks|min|minutes|a year)\b/g, '$1\u00a0$2').replace(/(about) (£\d+) (less|more)/g, '$1 $2\u00a0$3'));

/** Either page as HTML. `cols`: [{ name, code, fingerprint, draft, facts }], sorted A to Z here. */
export function page(kind, cols) {
  cols = [...cols].sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true })); const T = cols[0].facts.T, D = cols.map(c => c.facts.D), names = cols.map(c => c.name), draft = cols.some(c => c.draft), n = D.length, all = n === 1 ? '' : n === 2 ? 'both' : `all ${word(n)}`;
  if (new Set(cols.map(c => c.fingerprint)).size < n) throw new Error('two of these are the same rota, cell for cell'); if (n > 4) throw new Error('four designs at most: more will not fit a page anybody can read'); if (kind === 'compare' && n < 2) throw new Error('a comparison needs two designs or more. For one design and today, npm run deck or its proposal sheet');
  const lab = [0, 56, 42, 36, 31][n], cg = `<colgroup><col style="width:${lab}%"><col style="width:${[0, 20, 16, 13, 12][n]}%">${cols.map(() => '<col>').join('')}</colgroup>`, head = `<thead><tr><th></th><th class="today"><span>Today</span></th>${cols.map(c => `<th><span>${esc(c.name)}</span></th>`).join('')}</tr></thead>`, cells = x => `<td class="v today">${esc(x.today)}</td>${x.cells.map(v => `<td class="v">${tile(v)}</td>`).join('')}`;
  const date = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }), title = kind === 'compare' ? 'Side by side' : 'What it means if you…', eyebrow = draft ? 'Draft for the owner · not for colleagues' : `Marylebone Roster · ${WORDS.link}`;
  let body;
  if (kind === 'compare') { const c = comparison(T, D);
    body = `<h2>Where they differ <small>${say.better}better than today &nbsp; ${say.worse}worse than today &nbsp; no mark: about the same, or a matter of taste &nbsp; <b>Bold</b>: best of these</small></h2><table class="t">${cg}${head}<tbody>${c.differ.map(g => `<tr class="band"><td colspan="${n + 2}">${esc(g.g)}</td></tr>${g.rows.map(x => `<tr><td>${esc(x.label)}</td>${cells(x)}</tr>`).join('')}`).join('')}</tbody></table>
<h2>${n > 2 ? 'Where each stands alone <small>better, or worse, than every other design here</small>' : 'What each has over the other'}</h2><div class="cards${n > 2 ? '' : ' two'}">${c.cards.map((k, i) => `<div class="card"><h3>${esc(names[i])}<small>${esc(cols[i].code ?? cols[i].fingerprint)}</small></h3><p><b>+ Better on</b> ${esc(k.lead.join(', ') || 'nothing alone')}</p>${n > 2 ? `<p><b>− Worse on</b> ${esc(k.trail.join(', ') || 'nothing alone')}</p>` : ''}</div>`).join('')}</div>
<h2>The same on ${all} <small>${c.shared.length} figures, against today</small></h2><div class="shared">${rowsOf(c.shared).map(l => `<div>${l.map(x => `<div class="fig ${x.mark}"><b>${say[x.mark]}${esc(x.text)}</b><span>${esc(x.label)}<small>${x.text === x.today ? 'as today' : x.today === '—' ? '' : `today ${esc(x.today)}`}</small></span></div>`).join('')}</div>`).join('')}</div>
<div class="notes"><p><b>How it is counted.</b> Every figure is worked out from the rotas: one person, 52 weeks, cover weeks aside. A cover week’s four duties are placed later; “falls badly” is the worst they and its Sunday can do, and “unbroken” is with no two rest days together. Four full weeks run Sunday to Saturday. Times and fits within 5% are about the same.</p><p><b>Fit to the trains:</b> how closely staff on the floor follow the trains, hour by hour. Lower is closer. <b>Fatigue warnings</b> are good practice, not a pass or fail. <b>Pay</b> is gross, at £${PAY.rate} an hour, and never bold: more pay can mean more hours at work.</p></div>`;
  } else body = `<p class="lead">One person, over a year, cover weeks aside. Earlies and lates are Monday to Saturday, as Sunday is overtime. Pounds are gross, at £${PAY.rate} an hour. ${say.better}better and ${say.worse}worse are against today, for that person.${n > 1 ? ' <b>Bold</b> is the best of these.' : ''}</p><table class="t">${cg}${head}<tbody>${groups(T, D, names).map(g => `<tr class="band"><td colspan="${n + 2}"><div class="kind ${g.icon}">${ICONS[g.icon]}<div><span class="who">${esc(g.who)}</span><span class="gist">${esc(g.gist)}</span></div></div></td></tr>${g.rows.map(x => `<tr><td>${esc(x.label)}</td>${cells(x)}</tr>`).join('')}`).join('')}</tbody></table>
<div class="notes"><p><b>How it is counted.</b> Every figure is worked out from the rotas. An early starts before 11:00, a late from then. “Up to” is the worst place a cover week’s four duties, and its Sunday, could fall. Times within 5% count as the same.</p><p><b>Swaps</b> need a partner each time, so that overtime is the most those particular swaps could bring, not a forecast. They, and pay, are not in bold: which is better depends on the hours you want to work.</p><p><b>Leave:</b> a working day, Monday to Saturday, costs a day of leave; a rest day or a Sunday costs none. Four full weeks run Sunday to Saturday.</p><p><b>None of this is a payslip.</b> Pay leaves out anything given later in a cover week.</p></div>`;
  const html = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>${title}: ${esc(and(names))}</title>${styleLinks(SHEETS, ['satin.css'])}</head><body><section class="page"><header class="mast"><div class="top"><span${draft ? ' class="draft"' : ''}>${esc(eyebrow)}</span><span>Prepared ${date}</span></div><h1>${title}</h1><div class="sub">${kind === 'compare' ? `${esc(and(names))}, beside today’s link` : `${esc(and(names))}, for six kinds of colleague`}</div></header>${body}
<div class="foot"><span>${draft ? 'A draft. Nobody but the owner has seen it' : 'Questions: Sara Silva, the RMT rep, or your manager'}</span><span>${cols.map(c => `${esc(c.name)} ${esc(c.fingerprint)}`).join(' · ')}</span></div></section></body></html>`;
  const bad = html.slice(html.indexOf('<body>')).replace(/<[^>]+>/g, ' ').match(/.{0,40}(?:undefined|NaN|Infinity|\bnull\b|\[object|!).{0,30}/); if (bad) throw new Error(`side-by-side: a figure is missing or a sentence is wrong: “${bad[0]}”`);
  return longDates(tidy(html, names));
}

/** Print it, at the largest type that fits one page. Smaller than 90% is too small to read, so then it stops. */
export async function print(html, file) {
  const at = file.replace(/\.pdf$/, '.html'); writeFileSync(at, html); const b = await browser(); try {
    const pg = await b.newPage(); await pg.goto(`file://${at}`); await pg.evaluate(() => document.fonts.ready); await pg.emulateMedia({ media: 'print' }); await pg.setViewportSize({ width: 711, height: 1100 });
    let k = 1.12, over; const measure = () => pg.evaluate(k => { document.documentElement.style.setProperty('--k', k); const p = document.querySelector('.page'), foot = p.querySelector('.foot'), low = Math.max(...[...p.children].filter(c => c !== foot).map(c => c.getBoundingClientRect().bottom));
      const wide = [...p.querySelectorAll('td.v .tile, td.today, th span, .fig b, .card, .card h3, .foot > span')].some(e => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline'); return Math.max(low + 6 - foot.getBoundingClientRect().top, p.scrollWidth - p.clientWidth - 6, wide ? 99 : 0); }, k);
    while ((over = await measure()) > 0 && k > .9) k = Math.round((k - .02) * 100) / 100;
    if (over > 0) throw new Error(`this does not fit one page, by ${Math.round(over)}px at the smallest type that can be read. Try fewer designs`);
    await pg.pdf({ path: file, format: 'A4', printBackground: true, preferCSSPageSize: true }); return k;
  } finally { await b.close(); }
}

/** "Balanced V6", or "A working name=my-rota.json". */
export function column(arg) { const i = arg.indexOf('='), [title, what] = i > 0 ? [arg.slice(0, i).trim(), arg.slice(i + 1)] : [undefined, arg]; const { patterns, who } = whoIs(what, title); return { ...who, facts: deckFacts(patterns, who.name) }; }

if (process.argv[1]?.endsWith('/side-by-side.mjs')) {
  const [kind, ...a] = process.argv.slice(2), i = a.indexOf('--out'), to = i < 0 ? null : a.splice(i, 2)[1];
  if (!['compare', 'means'].includes(kind) || !a.length) { console.error('usage: npm run compare -- "<design>" "<design>" …    npm run means -- "<design>" …    (a rota nobody has kept: "A name=rota.json")'); process.exit(2); }
  try {
    const cols = a.map(column), draft = cols.some(c => c.draft), dir = join(ROOT, draft ? 'private' : 'links/cea-26/sheets/out'); mkdirSync(dir, { recursive: true });
    const slug = cols.map(c => c.name.replace(/[^\w]+/g, '-')).sort().join('_'), file = resolve(to ?? join(dir, `${kind === 'compare' ? 'side-by-side' : 'what-it-means'}_${slug}.pdf`)), k = await print(page(kind, cols), file);
    console.log(`${relative(process.cwd(), file)}: one page, type at ${Math.round(k * 100)}%${draft ? ', marked as a draft' : ''}`);
  } catch (e) { console.error(e.message); process.exit(1); }
}
