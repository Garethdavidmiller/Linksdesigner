// SEVEN FAULTS IN THE SHEET SCRIPTS, EACH SHOWN BEFORE IT WAS MENDED (25 December 2026). Every test here failed on the code as it
// stood that morning. Nothing is printed: pages are made as .html only, in a temporary folder (supplied.mjs also leaves its two working files in the
// link's sheets/out/, which git ignores), and the two programs a deck is drawn
// with (python3 and soffice) are stand-ins, so this runs where there is no browser, no python-pptx and no LibreOffice.
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync, existsSync, readdirSync, copyFileSync, symlinkSync, chmodSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readRota } from '../rota.mjs';
import { judge } from '../judge.mjs';
import { differences } from '../../links/cea-26/sheets/draft.mjs';
import { whoIs } from '../../links/cea-26/sheets/deck.mjs';
import { column } from '../../links/cea-26/sheets/side-by-side.mjs';
import { fullSeptember } from '../../links/cea-26/sheets/fresh.mjs';

const ROOT = fileURLToPath(new URL('../../', import.meta.url)), LINK = join(ROOT, 'links/cea-26'), SHEETS = join(LINK, 'sheets');
const DIR = mkdtempSync(join(tmpdir(), 'sheet-faults-')); after(() => rmSync(DIR, { recursive: true, force: true }));
const node = (args, env = {}) => spawnSync(process.execPath, args, { encoding: 'utf8', env: { ...process.env, ...env } });
const grid = (name, patterns) => { const f = join(DIR, name); writeFileSync(f, JSON.stringify({ patterns })); return f; };
const V6 = readRota('Balanced V6').patterns;
// Clockface with two whole weeks changed over: a rota that can be run and is nobody's kept design
const SWAPPED = (p => { [p['2'], p['14']] = [p['14'], p['2']]; return grid('swapped.json', p); })(structuredClone(readRota('Clockface').patterns));

test('a rota that breaks a hard limit gets no proposal sheet, in the words the deck and the draft use', () => {
  // Balanced V6 with one Tuesday 07:30-16:00 ending at 15:53: seven minutes short of the contract
  const p = structuredClone(V6), k = Object.keys(p).find(k => p[k].tue === '07:30-16:00'); assert.ok(k, 'Balanced V6 has a Tuesday 07:30-16:00'); p[k].tue = '07:30-15:53';
  const J = judge(p, 'Seven Short'); assert.equal(J.readable, true); assert.equal(J.ok, false);
  const r = node([join(SHEETS, 'supplied.mjs'), grid('seven-short.json', p), 'Seven Short', 'x', 'ZZ-26-A9'], { HTML_ONLY: '1', OUT: join(DIR, 'seven-short.pdf') });
  assert.equal(r.status, 1); assert.doesNotMatch(r.stdout, /rendered/);
  assert.match(r.stderr, /^Seven Short breaks a hard limit \(The contract exactly[^)]*\), so there is nothing to present\. npm run judge says where\n$/);
  assert.ok(!existsSync(join(DIR, 'seven-short.html')) && !existsSync(join(DIR, 'seven-short.pdf')), 'nothing was made');
});

test('a sheet made in a September says September, once, in its Prepared date and its Created date', () => {
  // Node writes a short September as "Sept", which the long-date step (longDates, link.mjs) does not know. The clock is set to
  // 5 September 2026 for one run, on a rota with no code of its own, so that its Created date is the day it was made
  const clock = join(DIR, 'september.mjs'); writeFileSync(clock, 'const Real = Date, AT = Real.UTC(2026, 8, 5, 12);\nglobalThis.Date = class extends Real { constructor(...a) { super(...(a.length ? a : [AT])); } static now() { return AT; } };\n');
  const r = node(['--import', clock, join(SHEETS, 'supplied.mjs'), grid('v6-copy.json', V6), 'Balanced V6', 'x', 'ZZ-26-A9'], { HTML_ONLY: '1', OUT: join(DIR, 'september.pdf'), TZ: 'UTC' });   // the date is read in local time: in Auckland noon UTC is the 6th
  assert.equal(r.status, 0, r.stderr);
  const text = readFileSync(join(DIR, 'september.html'), 'utf8').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|\u00a0/g, ' ').replace(/\s+/g, ' ');
  const said = k => text.match(new RegExp(`${k} \\d+ \\S+ 20\\d\\d`))?.[0];
  assert.equal(said('Prepared'), 'Prepared 5 September 2026'); assert.equal(said('Created'), 'Created 5 September 2026'); assert.ok(!/\bSept?\b|Septembertember/.test(text), 'a short or a doubled September is on the page');
  assert.equal(fullSeptember('28 September 2026'), '28 September 2026'); assert.equal(fullSeptember('28 Sep 2026'), '28 September 2026'); assert.equal(fullSeptember('5 Sept 2026'), '5 September 2026'); assert.equal(fullSeptember('2 Oct 2026'), '2 Oct 2026');
  // the summary sheet builds its Prepared date the same way and can only be made by printing it, so its line is read instead
  for (const f of ['render.mjs', 'summary-sheet.mjs']) { const src = readFileSync(join(SHEETS, f), 'utf8'); assert.doesNotMatch(src, /month: 'short'/, f); assert.match(src, /month: 'long'/, f); }
});

test('a deck says it made a .pdf only when one was made', () => {
  // stand-ins, first on the PATH: python3 writes the .pptx it is asked for; soffice ends without an error and writes nothing, or writes the .pdf
  const bin = n => { const d = join(DIR, n); mkdirSync(d); return d; }, tool = (d, n, sh) => { writeFileSync(join(d, n), `#!/bin/sh\n${sh}\n`); chmodSync(join(d, n), 0o755); };
  const silent = bin('silent'), writes = bin('writes'); for (const d of [silent, writes]) tool(d, 'python3', ': > "$3"');
  tool(silent, 'soffice', 'exit 0'); tool(writes, 'soffice', ': > "$6/$(basename "$7" .pptx).pdf"');
  const path = d => ({ PATH: `${d}:${process.env.PATH}` }), deck = join(SHEETS, 'deck.mjs');
  const draw = (d, f) => node(['--input-type=module', '-e', `import { draw } from ${JSON.stringify(deck)}; console.log(draw({ slides: [] }, {}, process.argv[1]));`, join(DIR, f)], path(d)).stdout.trim();
  assert.equal(draw(silent, 'a.pptx'), 'false'); assert.equal(draw(writes, 'b.pptx'), 'true');
  assert.equal(draw(silent, 'b.pptx'), 'false', 'a .pdf left by an earlier run is not one made by this run');
  const none = node([deck, 'Clockface', '--only', 'managers', '--out', join(DIR, 'none')], path(silent)); assert.equal(none.status, 0, none.stderr);
  assert.match(none.stdout, /Clockface-for-managers\.pptx: \d+ slides\. No \.pdf was made/); assert.doesNotMatch(none.stdout, /and \.pdf/); assert.deepEqual(readdirSync(join(DIR, 'none')), ['Clockface-for-managers.pptx']);
  const both = node([deck, 'Clockface', '--only', 'managers', '--out', join(DIR, 'both')], path(writes)); assert.equal(both.status, 0, both.stderr);
  assert.match(both.stdout, /Clockface-for-managers\.pptx and \.pdf: \d+ slides\n$/); assert.deepEqual(readdirSync(join(DIR, 'both')).sort(), ['Clockface-for-managers.pdf', 'Clockface-for-managers.pptx']);
});

test('a fit to the trains within 5% is about the same whether or not it comes out whole; a count that differs always differs', () => {
  const FIT = 'Fit to the trains: weekday, Saturday, Sunday (lower is closer)', d = (k, was, now) => { const x = differences([[k, was]], [[k, now]]); return [x.better, x.worse, x.weigh].map(l => l.length); };
  assert.deepEqual(d(FIT, '40.2, 17.3, 29.2', '41.2, 17.3, 29.2'), [0, 0, 0]); assert.deepEqual(d(FIT, '40, 17.3, 29.2', '41, 17.3, 29.2'), [0, 0, 0], 'this one was listed as worse');
  assert.deepEqual(d(FIT, '40, 17, 29', '41, 17, 30'), [0, 0, 0]); assert.deepEqual(d(FIT, '40, 17.3, 29.2', '43, 17.3, 29.2'), [0, 1, 0]); assert.deepEqual(d(FIT, '40, 17, 29', '37, 17, 29'), [1, 0, 0]);
  assert.deepEqual(d('Shortest rest between shifts', '14h 20m', '14h 35m'), [0, 0, 0]); assert.deepEqual(d('Shortest rest between shifts', '12h 00m', '14h 00m'), [1, 0, 0]);
  // weekends, days and weeks are counts: one more or one fewer is a difference, however close
  assert.deepEqual(d('Full weekends off', '40 in 26 weeks', '41 in 26 weeks'), [1, 0, 0]); assert.deepEqual(d('Single rest days', '40', '41'), [0, 1, 0]);
  assert.deepEqual(d('Longest run of days: fixed duties, and at worst', '20 (up to 40)', '20 (up to 41)'), [0, 1, 0]); assert.deepEqual(d('Closing weeks in a row, at most', '40', '41'), [0, 1, 0]);
});

test('a changed rota cannot take a kept design’s name or code, however it is spelt', () => {
  // readRota (tools/rota.mjs) reads all of these as Balanced V6, so a column or a deck under any of them would be taken for it
  for (const n of ['balanced v6', 'Balanced-V6', 'Balanced  V6', 'balanced_v6', 'BalancedV6', ' Balanced V6 ', 'Balanced V6\t', 'Balanced\u00a0V6', 'MB-26-V6', 'mb26v6']) {
    assert.equal(readRota(n.trim()).name, 'Balanced V6', n); assert.throws(() => column(`${n}=${SWAPPED}`), /is a kept design, and this is not its rota/, `compare and means: ${n}`); assert.throws(() => whoIs(SWAPPED, n), /is a kept design, and this is not its rota/, `deck: ${n}`); }
  const mine = column(`Two weeks swapped=${SWAPPED}`); assert.equal(mine.name, 'Two weeks swapped'); assert.equal(mine.draft, true);
  const kept = whoIs(grid('v6-again.json', V6), 'Balanced-V6').who; assert.equal(kept.name, 'Balanced V6'); assert.equal(kept.draft, false, 'its own rota is still itself, whatever it is called');
});

test('npm run sheets:check fails, and names the design, when a kept design’s source grid is missing', () => {
  // A copy of the link's folder in which everything is a link to the real one, but the sheet scripts (copied, so that they work
  // from the copy) and results/ (so that one grid can be left out). Only ever run with --check, which reads and writes nothing
  const tree = join(DIR, 'tree'), link = join(tree, 'links/cea-26'), CHECK = [join(link, 'sheets/regenerate.mjs'), '--check'];
  mkdirSync(join(link, 'sheets'), { recursive: true }); mkdirSync(join(link, 'results'));
  for (const d of ['engine', 'tools']) symlinkSync(join(ROOT, d), join(tree, d));
  for (const f of readdirSync(LINK)) if (!['sheets', 'results'].includes(f)) symlinkSync(join(LINK, f), join(link, f));
  for (const f of readdirSync(SHEETS)) if (f.endsWith('.mjs')) copyFileSync(join(SHEETS, f), join(link, 'sheets', f));
  for (const f of readdirSync(join(LINK, 'results'))) symlinkSync(join(LINK, 'results', f), join(link, 'results', f));
  const whole = node(CHECK); assert.equal(whole.status, 0, whole.stdout + whole.stderr); assert.doesNotMatch(whole.stdout, /FAIL|skip/); const n = +whole.stdout.match(/\n(\d+) proposals\n$/)[1];
  rmSync(join(link, 'results/clockface.json'));   // the link in the copy; the grid itself is not touched
  const short = node(CHECK); assert.equal(short.status, 1); assert.match(short.stdout, /FAIL CF-26-T5: Clockface’s source grid, results\/clockface\.json, is missing/); assert.doesNotMatch(short.stdout, /skip/);
  assert.match(short.stdout, new RegExp(`\\n${n - 1} proposals, 1 FAILED\\n$`)); assert.ok(existsSync(join(LINK, 'results/clockface.json')));
});
