// THE AGREED ROTA, FOR THE APP. One small file crosses to the roster app, by hand; nothing depends on the other repository.
//   npm run handover -- "<Name>" [YYYY-MM-DD the first Sunday it is worked]     → links/<link>/handover.json
// Nothing in the app reads it by itself: whoever puts the rota in copies the patterns from it, and checks the fingerprint (tools/rota.mjs) against
// the cells first, so a file edited on the way is noticed.
import { writeFileSync } from 'node:fs';
import { LINK_DIR, LINK_ID, LINES, SETTINGS } from './link.mjs';
import { shippedDesigns } from './report-data.mjs';
import { readRota } from './rota.mjs';
import { judge } from './judge.mjs';
const [name, start = null] = process.argv.slice(2), stop = m => { console.error(`handover: ${m}`); process.exit(1); };
if (!name) stop('usage: npm run handover -- "<Name>" [YYYY-MM-DD the first Sunday it is worked]');
const d = shippedDesigns().find(x => x.name === name); if (!d) stop(`no kept design called "${name}" (npm run keep first)`);
// a day that is not in the calendar is refused: 2028-09-31 used to be read as 1 October, a Sunday, and written down as it was typed (25 Dec 2026)
const day = start && /^\d{4}-\d\d-\d\d$/.test(start) ? new Date(`${start}T12:00:00Z`) : null;
if (start && (!day || Number.isNaN(+day) || day.toISOString().slice(0, 10) !== start)) stop(`${start} is not a day in the calendar (YYYY-MM-DD)`);
if (start && day.getUTCDay() !== 0) stop(`${start} is not a Sunday; a link's week starts on one`);
const { patterns } = readRota(name), r = judge(patterns, name); if (!r.ok) stop('it breaks a hard limit (npm run judge)');
writeFileSync(new URL('handover.json', LINK_DIR), JSON.stringify({ about: 'The agreed rota, for the Marylebone Roster app. Patterns only. Refuse it if the fingerprint is not the cells\'.', link: LINK_ID, linkName: SETTINGS.name, name, code: d.code, fingerprint: r.fingerprint, lines: LINES, coverLines: Object.keys(patterns).filter(k => patterns[k].mon === 'SPARE').map(Number), startDay: start, patterns }, null, 1));
console.log(`links/${LINK_ID}/handover.json: ${name}, ${d.code}, ${r.fingerprint}, ${start ? `from ${start}` : 'start day not set'}`);
