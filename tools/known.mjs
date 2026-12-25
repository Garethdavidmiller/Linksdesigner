// ARE THE FIGURES STILL THE FIGURES? Every design the link ships, measured again and compared with links/<LINK>/known.json.
// Run it first in every session (`npm run known`, a few seconds): if a figure has moved, the tools changed or a grid did,
// and nothing measured today can be put beside anything measured before until that is explained.
//   npm run known              exit 1 if anything moved
//   npm run known -- --write   after a change that was MEANT to move a figure; say why in the commit
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { LINK_DIR, LINK_ID } from './link.mjs';
import { shippedDesigns } from './report-data.mjs';
import { judge } from './judge.mjs';

const FILE = new URL('known.json', LINK_DIR), tmp = `${mkdtempSync(`${tmpdir()}/known-`)}/league.json`;
process.on('exit', () => rmSync(dirname(tmp), { recursive: true, force: true }));   // until 25 Dec 2026 every run left its folder behind
const ships = shippedDesigns();
if (!ships.length) { console.log(`${LINK_ID} ships no designs yet: nothing to check`); process.exit(0); }
if (ships.length > 1) execFileSync('node', [fileURLToPath(new URL('league.mjs', import.meta.url))], { env: { ...process.env, REF_IN_RANGE: '1', LEAGUE: '', JSON: tmp }, stdio: 'ignore' });
const league = existsSync(tmp) ? JSON.parse(readFileSync(tmp, 'utf8')) : null;
const score = name => { const r = (league?.proposals ?? []).find(x => x.name === name); if (league && !r) throw new Error(`the league did not score ${name}`); return r ? +(r.score ?? r.total).toFixed(1) : null; };
const now = Object.fromEntries(ships.map(d => { const j = JSON.parse(readFileSync(d.url, 'utf8')), r = judge(j.patterns ?? j, d.name);
  if (!r.readable) throw new Error(`${d.name}: ${r.why.join('; ')}`);
  return [d.name, { code: d.code, fingerprint: r.fingerprint, league: score(d.name), hard: Object.fromEntries(r.hard.map(h => [h.key, h.value])),
    staffing: `${r.december.filter(x => x.ok).length} of ${r.december.length}`, card: Object.fromEntries(r.likeToWork) }]; }));
if (process.argv.includes('--write')) { writeFileSync(FILE, JSON.stringify(now, null, 1) + '\n'); console.log(`wrote ${Object.keys(now).length} designs to links/${LINK_ID}/known.json`); process.exit(0); }
const was = JSON.parse(readFileSync(FILE, 'utf8')), flat = (o, at = '') => Object.entries(o ?? {}).flatMap(([k, v]) => v && typeof v === 'object' ? flat(v, `${at}${k} › `) : [[`${at}${k}`, v]]);
const moved = []; for (const name of new Set([...Object.keys(was), ...Object.keys(now)])) {
  if (!now[name]) { moved.push(`${name}: gone`); continue; } if (!was[name]) { moved.push(`${name}: new, not in known.json`); continue; }
  const a = new Map(flat(was[name])), b = new Map(flat(now[name])); for (const k of new Set([...a.keys(), ...b.keys()])) if (a.get(k) !== b.get(k)) moved.push(`${name}: ${k} was ${a.get(k)}, is ${b.get(k)}`); }
for (const m of moved) console.log(`MOVED ${m}`);
console.log(moved.length ? `\n${moved.length} figures moved. Find out why before you quote any of them.` : `known: all ${ships.length} designs measure as they always have`);
process.exit(moved.length ? 1 : 0);
