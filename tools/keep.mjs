// KEEP A DESIGN: judge it, give it a name and a code, and put it where every other tool finds it.
//   npm run keep -- <rota> "<Name>" <CODE> [folder]     folder: one of link.json's designDirs, the first unless said
// Writes <Name>-<CODE>.json and its import file, measures it into known.json, and prints the row knowledge/TRIED.md needs:
// `npm test` fails until the row is there, because a design nobody can place is a design somebody will try again.
// A rota that breaks a hard limit is refused. A name or a code already used for other cells is refused: both are for good.
// Names and codes are matched as `readRota` matches them (capitals, spaces and hyphens aside), and cells already kept are kept once,
// under one name and one code. Nothing is kept while `npm run known` reports a moved figure: keeping measures every design afresh,
// so it would write the moved figures down as if they were right (all three: 25 Dec 2026).
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { DAYS } from '../engine/design.js';
import { LINK_DIR, LINK_ID, LINES, SETTINGS } from './link.mjs';
import { shippedDesigns, DESIGNS } from './report-data.mjs';
import { readRota, fingerprint, flat } from './rota.mjs';
import { judge } from './judge.mjs';

const [what, name, code, folder = SETTINGS.designDirs[0]] = process.argv.slice(2), stop = m => { console.error(`keep: ${m}`); process.exit(1); };
const KNOWN = fileURLToPath(new URL('known.mjs', import.meta.url));
if (!code) stop('usage: npm run keep -- <rota> "<Name>" <CODE> [folder]');
if (!new RegExp(`^[A-Z][A-Z0-9]*-${LINES}-[A-Z0-9]+[a-z]?$`).test(code)) stop(`${code} is not a code for this link: letters, ${LINES}, then a version, e.g. AB-${LINES}-A1`);
if (!/^[A-Z][A-Za-z0-9 ]+$/.test(name)) stop(`"${name}": letters, figures and spaces only, starting with a capital`);
if (!SETTINGS.designDirs.includes(folder)) stop(`${folder} is not one of this link's folders: ${SETTINGS.designDirs.join(', ')}`);
const p = readRota(what).patterns, r = judge(p, name); if (!r.readable) stop(r.why.join('; '));
if (!r.ok) stop(`it breaks a hard limit: ${r.hard.filter(h => !h.ok).map(h => `${h.rule} (${h.value})`).join('; ')}`);
for (const d of shippedDesigns()) { const fp = fingerprint(readRota(d.name).patterns); if (fp === r.fingerprint && (d.name !== name || d.code !== code)) stop(`these cells are ${d.name} (${d.code} · ${fp}): a design is kept once, under one name and one code`);
  if (fp === r.fingerprint) stop(`${d.name} (${d.code} · ${fp}) is already kept, with these cells: nothing to do`);   // it used to write a second copy, into the folder named or the first
  if ((flat(d.name) === flat(name) || flat(d.code) === flat(code)) && fp !== r.fingerprint) stop(`${d.name} (${d.code}) already has that name or code, with other cells`); }
// a design that went keeps its name and its code (the link's retired.json): either on other cells would make an old printout lie
const gone = new URL('retired.json', LINK_DIR), retired = existsSync(gone) ? JSON.parse(readFileSync(gone, 'utf8')) : {};
for (const [c, n] of Object.entries(retired)) if ((flat(c) === flat(code)) !== (flat(n) === flat(name))) stop(`${n} (${c}) was a design that went: its name and its code are not used again`);
const tried = new URL('../knowledge/TRIED.md', import.meta.url), old = existsSync(tried) ? readFileSync(tried, 'utf8').split('\n').find(l => l.startsWith('|') && l.includes(code) && !l.includes(r.fingerprint)) : null;
if (old) stop(`${code} is in knowledge/TRIED.md for another design: ${old.slice(0, 120)}`);
if (existsSync(new URL('known.json', LINK_DIR))) try { execFileSync('node', [KNOWN], { stdio: 'pipe', encoding: 'utf8' }); }   // no known.json yet: this run writes the first
catch (e) { stop(`the designs already kept do not measure as they always have, so nothing is kept. ${String(e.stdout ?? '').trim().split('\n').pop() || e.message}\nnpm run known says which`); }
const dir = new URL(`${folder}/`, DESIGNS); mkdirSync(dir, { recursive: true }); const base = `${name.replace(/ /g, '-')}-${code}`, keys = Array.from({ length: LINES }, (_, i) => String(i + 1));
writeFileSync(new URL(`${base}.json`, dir), JSON.stringify({ name: `${name} (${code} · ${r.fingerprint})`, patterns: Object.fromEntries(keys.map(k => [k, Object.fromEntries(DAYS.map(d => [d, p[k][d]]))])) }, null, 1));
writeFileSync(new URL(`${base}-import.txt`, dir), keys.map(k => [k, ...DAYS.map(d => p[k][d] === 'SPARE' ? 'SP' : p[k][d])].join('\t')).join('\n'));
execFileSync('node', [KNOWN, '--write'], { stdio: 'inherit' });
console.log(`kept as links/${LINK_ID}/designs/${folder}/${base}.json\n\nIts row for knowledge/TRIED.md (say what it was for and how it ended):\n| ${name} | ${code} · ${r.fingerprint} | <what it is, in one clause> | <kept, and why; or dropped, and why> | ${new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date())} |`);
if (existsSync(new URL('sheets/regenerate.mjs', LINK_DIR))) console.log('\nThis link has a printed pack: add the design to SUPPLIED in its sheets/regenerate.mjs too, or `npm run sheets:check` fails.');
