// THE LINK BEING WORKED ON. LINK=<folder under links/> chooses it; cea-26 unless said. Every figure comes from that folder's
// link.json, so a link of another length is a settings file, not a hunt through the scripts. The Python solvers read the same
// file through linkcfg.py. (Until Dec 2026 ten scripts each typed the 26-line shape; record/links-26/tooling/ has them.)
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { startMinutes, endMinutes, DAYS } from '../engine/design.js';

export const LINK_ID = process.env.LINK ?? 'cea-26';
export const LINK_DIR = new URL(`../links/${LINK_ID}/`, import.meta.url);
if (!existsSync(new URL('link.json', LINK_DIR))) {   // said plainly (25 Dec 2026): it used to stop with ENOENT and a stack
  const links = readdirSync(new URL('../links/', import.meta.url)).filter(f => existsSync(new URL(`../links/${f}/link.json`, import.meta.url)));
  console.error(`LINK=${LINK_ID}: there is no links/${LINK_ID}/link.json. The links here: ${links.join(', ')}`); process.exit(2); }
export const SETTINGS = JSON.parse(readFileSync(new URL('link.json', LINK_DIR), 'utf8'));
const clock = t => +t.slice(0, 2) * 60 + +t.slice(3);

export const LINES = SETTINGS.lines;
/** A default placement of the cover weeks for a new design: as even as the length allows. */
export const COVER_LINES = SETTINGS.coverLines;
export const COVER_WEEKS = COVER_LINES.length;
export const WORKING_LINES = LINES - COVER_WEEKS;
export const CONTRACT_MINUTES = WORKING_LINES * SETTINGS.contractHours * 60;   // Monday-to-Saturday minutes a week, exactly
// contracted days a year. DAYS_CEILING=<n> judges against another ceiling, for a what-if; unset, the settings' figure
export const DAYS_CEILING = Number(process.env.DAYS_CEILING ?? SETTINGS.daysCeiling);
/** The headcounts the duty tables are built to. */
export const HEADS = SETTINGS.heads, EARLIES = SETTINGS.earlies;
/** Opening and closing, in minutes, by kind of day. */
export const OPEN = Object.fromEntries(Object.entries(SETTINGS.hours).map(([c, [a]]) => [c, clock(a)]));
export const CLOSE = Object.fromEntries(Object.entries(SETTINGS.hours).map(([c, [, b]]) => [c, clock(b)]));
export const LEAST = SETTINGS.least, OFFICE_PLAN = SETTINGS.office;
/** The most Monday-to-Saturday duties the days ceiling allows. */
export const MAX_DUTIES = Math.floor(DAYS_CEILING * LINES * 7 / 365 - SETTINGS.coverWeekDuties * COVER_WEEKS + 1e-9);
/** A weekday's duty minutes at the even split: five of these and a Saturday make the contract exactly. */
export const WEEKDAY_MINUTES = Math.round(CONTRACT_MINUTES * HEADS.weekday / (5 * HEADS.weekday + HEADS.sat) / 15) * 15;
/** When the link starts, as anything printed may say it: a MONTH until the day is agreed (RULINGS.md). */
export const LINK_STARTS = SETTINGS.starts;
const timed = s => !!s && s !== 'RD' && s !== 'SPARE' && s !== 'OFF' && startMinutes(s) !== null;
/** Contracted days a year: Monday to Saturday, a cover week counted as the settings' coverWeekDuties (four), Sunday left out (it is overtime). */
export function daysAYear(p) {
  const keys = Object.keys(p); let duties = 0, cover = 0;
  for (const k of keys) { const r = p[k]; if (DAYS.every(d => r[d] === 'SPARE')) { cover++; continue; }
    for (const d of DAYS) if (d !== 'sun' && timed(r[d])) duties++; }
  return (duties + SETTINGS.coverWeekDuties * cover) / keys.length * 365 / 7;
}
/** The cover lines of a design, and whether they are as evenly spread as the link allows: gaps differing by one at most. */
export function coverSpread(p) {
  const keys = Object.keys(p).sort((a, b) => a - b), L = keys.length;
  const at = keys.filter(k => DAYS.every(d => p[k][d] === 'SPARE')).map(Number);
  const gaps = at.map((l, i) => i < at.length - 1 ? at[i + 1] - l : at[0] + L - l);
  return { lines: at, gaps, even: at.length > 0 && Math.max(...gaps) - Math.min(...gaps) <= 1 };
}
/** Monday-to-Saturday duty minutes, the figure the contract fixes at CONTRACT_MINUTES. */
export function monSatMinutes(p) {
  let m = 0; for (const r of Object.values(p)) for (const d of DAYS) if (d !== 'sun' && timed(r[d])) m += (endMinutes(r[d]) - startMinutes(r[d]) + 1440) % 1440;
  return m;
}

/** "6 Nov 2026" → "6 November 2026" in the TEXT of a finished sheet (the pack's reviews, 6 Nov 2026). The house style is
 *  the month in full — the decks and the read-me already wrote it so, and the sheets set "from January 2027" beside
 *  "Prepared 6 Nov 2026" in one masthead. Tags, styles and scripts are left alone, and the date holds together with
 *  no-break spaces, so it can no longer split "28 / Sep 2026" at a line end. Every sheet builder runs its HTML through
 *  this just before writing and printing it — which is why it is also where a sheet that dates the new link's START to a
 *  day is refused (owner, 8 Nov 2026: the day is not known): "from 1 January 2027" was on all 24 proposal sheets until then.
 *  The text is read with tags, styles and scripts gone and every space one space, so neither markup nor a no-break space
 *  between the day and the month hides one.
 *  THE ENTITY TOO, AND NOTHING SHORT SURVIVES (whole-pack polish, 9 Nov 2026). plain.mjs holds a day to its month with
 *  "&nbsp;" ("8&nbsp;Nov 2026"), and this matched only a typed space or no-break space, so from 6 Nov every proposal sheet
 *  kept "Prepared 8 Nov 2026", "Created 7 Nov 2026" and four dates in its text, under summary sheets reading "Prepared
 *  8 November 2026", and nothing said so. The separator now takes the entity as well, and a short date left in the text
 *  after the change is refused.
 *  "SEPT" IS SHORT TOO (25 Dec 2026). In a September Node writes the short month as "Sept", which this did not know: "Prepared 5 Sept
 *  2026" went through as it was, and was not refused either. */
const MONTHS = { Jan: 'January', Feb: 'February', Mar: 'March', Apr: 'April', Jun: 'June', Jul: 'July', Aug: 'August',
  Sep: 'September', Oct: 'October', Nov: 'November', Dec: 'December' };
const START_DAY = /\b(?:from|starts?(?: on)?|follows(?: from)?) (\d{1,2}(?:st|nd|rd|th)? Jan(?:uary)? 2027)\b|\b(January 1st)\b/gi;
const SP = '(?: | |&nbsp;|&#160;)';
const SHORT_DATE = new RegExp('(<style[\\s\\S]*?</style>|<script[\\s\\S]*?</script>|<title>[\\s\\S]*?</title>|<[^>]+>)'
  + `|\\b(\\d{1,2})${SP}(Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sept?|Oct|Nov|Dec)${SP}(20\\d\\d)\\b`, 'g');
const textOf = html => html.replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>|<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/\s+/g, ' ');
export const longDates = html => {
  const said = [...textOf(html).matchAll(START_DAY)].find(m => (m[1] ?? m[2]) !== LINK_STARTS);
  if (said) throw new Error(`a sheet dates the new link's start to a day ("${said[0]}"); it starts ${/^\d/.test(LINK_STARTS) ? 'on' : 'in'} ${LINK_STARTS} (owner, 8 Nov 2026: the day not yet set)`);
  const out = html.replace(SHORT_DATE, (m, keep, d, mon, y) => keep ?? `${d} ${MONTHS[mon.slice(0, 3)]} ${y}`);
  const left = textOf(out).match(/\b\d{1,2} (?:Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sept?|Oct|Nov|Dec) 20\d\d\b/);
  if (left) throw new Error(`longDates: "${left[0]}" is still a short date in the sheet's text; the pack writes the month in full`);
  return out;
};
