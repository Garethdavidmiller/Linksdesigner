// FAULTS FOUND BY READING THE CODE (25 Dec 2026), each held here so it cannot come back. Every one was shown by a run before it was
// mended, and every test was seen to fail with the mend taken out. The commands run in a COPY of the repository, in a folder with a
// space in its name: `keep` and `handover` write where they stand, and a path with a space used to stop two files loading.
import { test, describe, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFileSync, cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { DAYS, ROTATING_LINES, MIN_REST_MINUTES, SPARE_WORKED_DAYS, CONTRACTED_HOURS_PER_WEEK } from '../../engine/design.js';
import { MAX_CONSECUTIVE_WORKED_DAYS, CONTRACTED_DAYS_CEILING } from '../../engine/limits.js';
import { judge } from '../judge.mjs';
import { longDates } from '../link.mjs';
import { readRota } from '../rota.mjs';
import { week } from '../../links/bilingual-6/tooling/rules.mjs';

const ROOT = fileURLToPath(new URL('../../', import.meta.url)), COPY = join(mkdtempSync(join(tmpdir(), 'tool faults ')), 'a copy');
for (const d of ['engine', 'tools', 'links', 'today']) cpSync(join(ROOT, d), join(COPY, d), { recursive: true, filter: f => !/\.(pdf|pptx|mp4|png|jpe?g|vtt|woff2?|ttf|pyc)$|\/(out|satin|film|presentations|__pycache__|test)$/.test(f) });
after(() => rmSync(dirname(COPY), { recursive: true, force: true }));
rmSync(join(COPY, 'links/cea-26/handover.json'), { force: true });   // `npm run handover` leaves one in the real folder, and git does not ignore it
mkdirSync(join(COPY, 'knowledge')); copyFileSync(join(ROOT, 'knowledge/TRIED.md'), join(COPY, 'knowledge/TRIED.md'));
const run = (script, args = [], env = {}) => { const r = spawnSync('node', [join(COPY, 'tools', script), ...args], { env: { ...process.env, ...env }, encoding: 'utf8' }); return { code: r.status, out: `${r.stdout}${r.stderr}` }; };
const KNOWN = join(COPY, 'links/cea-26/known.json'), kept = () => readdirSync(join(COPY, 'links/cea-26/designs'), { recursive: true }).filter(f => /ZZ-26/.test(f));

// a rota of this link that can be run and that nobody has kept: the chosen design with two duties of one Monday changed over
const V6 = readRota('Balanced V6').patterns, fresh = (() => { const lines = Object.keys(V6).filter(k => /^\d/.test(V6[k].mon));
  for (const a of lines) for (const b of lines) { if (a >= b || V6[a].mon === V6[b].mon) continue; const p = structuredClone(V6); [p[a].mon, p[b].mon] = [p[b].mon, p[a].mon]; if (judge(p, 'x').ok) return p; } })();
const NEW = join(COPY, 'new.json'), SAME = join(COPY, 'same.json'); writeFileSync(NEW, JSON.stringify({ patterns: fresh })); writeFileSync(SAME, JSON.stringify({ patterns: V6 }));

describe('keep: a name and a code are for good, however they are typed', () => {
  test('a kept design’s name in other capitals, or with two spaces, is refused for other cells', () => {
    for (const name of ['Balanced v6', 'BALANCED V6', 'Balanced  V6']) { const r = run('keep.mjs', [NEW, name, 'ZZ-26-A1']); assert.equal(r.code, 1, r.out); assert.match(r.out, /Balanced V6 \(MB-26-V6\) already has that name or code/); }
    assert.deepEqual(kept(), []); });
  test('cells already kept are not kept again under a second code', () => {
    const r = run('keep.mjs', [SAME, 'Balanced V6', 'ZZ-26-A2']); assert.equal(r.code, 1, r.out); assert.match(r.out, /these cells are Balanced V6 \(MB-26-V6 · \w{8}\): a design is kept once/); assert.deepEqual(kept(), []);
    // nor under its own name and code: that wrote a second copy of the design into another folder
    const copies = () => readdirSync(join(COPY, 'links/cea-26/designs'), { recursive: true }).filter(f => /Balanced-V6-MB-26-V6\.json$/.test(f)).length, before = copies();
    const again = run('keep.mjs', [SAME, 'Balanced V6', 'MB-26-V6']); assert.equal(again.code, 1, again.out); assert.match(again.out, /is already kept, with these cells: nothing to do/); assert.equal(copies(), before); });
  test('nothing is kept while a known figure has moved, and the moved figure is not written over', () => {
    const was = readFileSync(KNOWN, 'utf8'), j = JSON.parse(was); Object.values(j)[0].hard.days = '99 days'; writeFileSync(KNOWN, JSON.stringify(j, null, 1) + '\n'); const altered = readFileSync(KNOWN, 'utf8');
    try { const r = run('keep.mjs', [NEW, 'Test Design', 'ZZ-26-A3']); assert.equal(r.code, 1, r.out); assert.match(r.out, /do not measure as they always have[\s\S]*1 figures moved/);
      assert.equal(readFileSync(KNOWN, 'utf8'), altered, 'known.json is as it was found'); assert.deepEqual(kept(), []); } finally { writeFileSync(KNOWN, was); }
    // and a switch that moves the figures (LEGACY=1 moves 46) does not reach known.json through `keep`
    const l = run('keep.mjs', [NEW, 'Test Design', 'ZZ-26-A3'], { LEGACY: '1' }); assert.equal(l.code, 1, l.out); assert.equal(readFileSync(KNOWN, 'utf8'), was); assert.deepEqual(kept(), []); });
  test('a link with designs and no known.json yet is not refused for it', () => {
    const was = readFileSync(KNOWN, 'utf8'); rmSync(KNOWN);
    try { const r = run('keep.mjs', [SAME, 'Balanced V6', 'ZZ-26-A2']); assert.doesNotMatch(r.out, /do not measure as they always have|ENOENT/, r.out); assert.match(r.out, /a design is kept once/); } finally { writeFileSync(KNOWN, was); } });
  test('a rota nobody has kept is still kept, with its figures', () => {
    const r = run('keep.mjs', [NEW, 'Test Design', 'ZZ-26-A3']); assert.equal(r.code, 0, r.out); assert.match(r.out, /kept as links\/cea-26\/designs\//);
    assert.equal(JSON.parse(readFileSync(KNOWN, 'utf8'))['Test Design'].code, 'ZZ-26-A3'); assert.equal(kept().length, 2); });
});

describe('a command says what is wrong in plain words', () => {
  test('handover: no name, a day that is not in the calendar, a day that is not a Sunday', () => {
    for (const [args, says] of [[[], /usage: npm run handover/], [['Balanced V6', '2028-09-31'], /2028-09-31 is not a day in the calendar/], [['Balanced V6', '2027-01-04'], /2027-01-04 is not a Sunday/]]) {
      const r = run('handover.mjs', args); assert.equal(r.code, 1, r.out); assert.match(r.out, says); assert.doesNotMatch(r.out, /undefined|\n\s+at /); }
    assert.ok(!existsSync(join(COPY, 'links/cea-26/handover.json')), 'a refusal writes nothing'); });
  test('judge: a folder is not a rota, and a link that is not here is named', () => {
    const f = run('judge.mjs', [join(COPY, 'links')]); assert.equal(f.code, 2, f.out); assert.match(f.out, /is a folder, not a rota/); assert.doesNotMatch(f.out, /EISDIR|\n\s+at /);
    const l = run('judge.mjs', ['Balanced V6'], { LINK: 'nowhere' }); assert.equal(l.code, 2, l.out); assert.match(l.out, /there is no links\/nowhere\/link\.json\. The links here: .*cea-26/); assert.doesNotMatch(l.out, /ENOENT|\n\s+at /); });
  test('draft: a rota or a design that is not there is said in a line, not a stack', () => {
    const r = run('../links/cea-26/sheets/draft.mjs', ['nosuch', '--beside', 'Balanced V6', '--title', 'A Draft', '--line', 'a line']); assert.equal(r.code, 2, r.out);
    assert.match(r.out, /^draft: no file and no design called "nosuch"/); assert.doesNotMatch(r.out, /\n\s+at /); });
  test('the tools load from a folder with a space in its name', () => {
    const r = spawnSync('node', ['-e', `import(${JSON.stringify(pathToFileURL(join(COPY, 'tools/satin-copies.mjs')).href)}).then(m => console.log(typeof m.sheetOf))`], { encoding: 'utf8' });
    assert.equal(r.stdout.trim(), 'function', r.stderr); });
  test('known leaves no folder behind', () => {
    const tmp = mkdtempSync(join(tmpdir(), 'known-test-')), r = run('known.mjs', [], { TMPDIR: tmp }); assert.match(r.out, /measure as they always have|figures moved/); assert.deepEqual(readdirSync(tmp), []);
    const none = run('known.mjs', [], { TMPDIR: tmp, LINK: '_example-28' }); assert.match(none.out, /ships no designs yet/); assert.deepEqual(readdirSync(tmp), [], 'nor when the link ships nothing'); rmSync(tmp, { recursive: true, force: true }); });
});

test('bilingual: a week of exactly 35 hours is read as 35, whatever its four lengths', () => {
  // 7h, 9h 05m, 9h 05m and 9h 50m make 2,100 minutes; added as fractions of an hour they made 35.00000000000001, "not 35"
  const line = { sun: 'RD', mon: '07:00-14:00', tue: '07:00-16:05', wed: '07:00-16:05', thu: '07:00-16:50', fri: 'RD', sat: 'RD' };
  assert.deepEqual(week(line), { days: 4, hours: 35 }); assert.equal(DAYS.length, 7); });

test('the engine’s own numbers are the new CEA link’s settings', () => {
  // two homes: the engine types them (design.js, limits.js) and link.json states them. The judge follows link.json; the sheets' figures
  // follow the engine. Until 25 Dec 2026 nothing compared the two, so a rule changed in one alone passed every test.
  const S = JSON.parse(readFileSync(join(ROOT, 'links/cea-26/link.json'), 'utf8')), names = ['lines', 'restMinutes', 'coverWeekDuties', 'contractHours', 'mostDaysInARow', 'daysCeiling'];
  assert.deepEqual([ROTATING_LINES, MIN_REST_MINUTES, SPARE_WORKED_DAYS, CONTRACTED_HOURS_PER_WEEK, MAX_CONSECUTIVE_WORKED_DAYS, CONTRACTED_DAYS_CEILING], names.map(n => S[n]), names.join(', ')); });

test('a sheet’s dates have the month in full in a September too', () => {
  // Node writes a short September as "Sept"; the long-date step knew only "Sep", so "Prepared 5 Sept 2026" went out as it was
  for (const short of ['5 Sept 2026', '5 Sep 2026', '5&nbsp;Sept 2026', '28 Dec 2026']) assert.match(longDates(`<p>Prepared ${short}</p>`), /Prepared \d+\u00a0(September|December)\u00a02026/, short);
  assert.equal(longDates('<p>28 September 2026</p>'), '<p>28 September 2026</p>'); });
