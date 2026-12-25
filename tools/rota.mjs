// READING A ROTA, one way for every new command: a design's name, a grid file or an import file.
import { existsSync, readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { DAYS } from '../engine/design.js';
import { shippedDesigns, today } from './report-data.mjs';

/** A design is its cells: the first eight characters of their hash. Change one cell and it is another design. */
export const fingerprint = p => createHash('sha256').update(JSON.stringify(Object.keys(p).sort((a, b) => a - b).map(k => DAYS.map(d => p[k][d])))).digest('hex').slice(0, 8);

/** A name or a code as it is matched everywhere: capitals, spaces of every kind, hyphens and underscores set aside. One home (25 Dec 2026). */
export const flat = s => String(s).toLowerCase().replace(/[-_\s]/g, '');   // \s: a tab or a no-break space is a space too

/** `today`, a design's name ("Balanced V6") or code (MB-26-V6), or a file: a grid (.json), or lines of day, tab, day (.txt). */
export function readRota(what) {
  if (what instanceof URL) what = fileURLToPath(what);
  if (what.toLowerCase() === 'today') return { name: "today's link", patterns: today().patterns, today: true };
  if (existsSync(what) && statSync(what).isDirectory()) throw new Error(`${what} is a folder, not a rota: name a grid (.json), an import file (.txt) or a design`);
  const file = existsSync(what) ? what : null;
  const ship = file ? null : shippedDesigns().find(d => flat(d.name) === flat(what) || flat(d.code) === flat(what));
  if (!file && !ship) throw new Error(`no file and no design called "${what}". Designs: ${shippedDesigns().map(d => d.name).join(', ')}`);
  const text = readFileSync(ship ? ship.url : file, 'utf8'), name = ship ? ship.name : file.split('/').pop().replace(/\.\w+$/, '');
  if (text.trimStart().startsWith('{')) { const j = JSON.parse(text); return { name, patterns: j.patterns ?? j }; }
  const patterns = {};
  for (const line of text.split(/\r?\n/).filter(l => l.trim())) {
    const [k, ...cells] = line.split('\t').map(c => c.trim());
    if (cells.length !== 7) throw new Error(`"${line.slice(0, 40)}…" has ${cells.length} days after its line number, not seven (Sunday to Saturday, tabs between)`);
    if (patterns[k]) throw new Error(`line ${k} is in the file twice`);
    patterns[k] = Object.fromEntries(DAYS.map((d, i) => [d, cells[i].toUpperCase() === 'SP' ? 'SPARE' : cells[i].toUpperCase().replace('–', '-')]));
  }
  return { name, patterns };
}
