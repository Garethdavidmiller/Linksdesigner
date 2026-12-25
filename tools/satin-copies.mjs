// THE SATIN COPIES (23 Dec 2026). The PDFs beside each design are the papers people were handed, in the look of their day, and stay so (keepSent, print.mjs).
// This stores the same designs as they print NOW, in links/<link>/satin/, so nobody has to run anything to see one. Only a kept design goes in, by its
// fingerprint, never a draft or an idea: this repository is public.
//   npm run sheets && npm run sheets:store        and the pages of several designs that are already in sheets/out/
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync } from 'node:fs'; import { join } from 'node:path'; import { fileURLToPath } from 'node:url';
const at = fileURLToPath(new URL('../links/cea-26/', import.meta.url)), out = join(at, 'sheets/out'), to = join(at, 'satin');
const kept = Object.entries(JSON.parse(readFileSync(join(at, 'known.json'), 'utf8'))).filter(([n]) => n !== 'today');
/** The file a kept design prints to, or nothing. */
export const sheetOf = (files, d) => files.find(f => f.endsWith(`-${d.fingerprint}.pdf`) && !f.startsWith('draft-'));
/** The pages about several designs, and the two presentations of each design colleagues chose between. */
export const SHARED = ['links-26-rules.pdf', 'links-26-summary.pdf', 'side-by-side_Balanced-V6_Level-Crossing_Middle-Ground.pdf', 'what-it-means_Balanced-V6_Level-Crossing_Middle-Ground.pdf',
  ...['Balanced-V6', 'Level-Crossing', 'Middle-Ground'].flatMap(n => ['colleagues', 'managers'].flatMap(w => ['pdf', 'pptx'].map(e => `${n}-for-${w}.${e}`)))];
if (fileURLToPath(import.meta.url) === process.argv[1]) { mkdirSync(to, { recursive: true }); const files = readdirSync(out), lost = [];
  for (const [n, f] of [...kept.map(([n, d]) => [n, sheetOf(files, d)]), ...SHARED.map(f => [f, existsSync(join(out, f)) && f])]) if (f) copyFileSync(join(out, f), join(to, f)); else lost.push(n);
  if (lost.length) { console.error(`not printed yet: ${lost.join(', ')}`); process.exit(1); } console.log(`stored ${kept.length} sheets and ${SHARED.length} shared files in links/cea-26/satin/`); }
