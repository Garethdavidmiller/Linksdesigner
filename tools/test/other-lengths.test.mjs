// A LINK OF ANOTHER LENGTH IS A SETTINGS FILE. links/_example-28 is one: 28 lines, six cover weeks. The day tables are
// searched, put together and the finished week judged with no script changed. (The rota itself takes the solver:
// tools/test/solvers.py builds one from the same settings.)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const TOOLS = fileURLToPath(new URL('..', import.meta.url)), dir = mkdtempSync(`${tmpdir()}/len-`);
const run = (script, args, env = {}) => { try { return { code: 0, out: execFileSync('node', [`${TOOLS}${script}`, ...args], { env: { ...process.env, LINK: '_example-28', ...env }, encoding: 'utf8', stdio: 'pipe' }) }; } catch (e) { return { code: e.status, out: `${e.stdout}${e.stderr}` }; } };
const POOLS = { weekday: '06:20-14:20,06:20-14:50,07:15-15:45,07:00-16:00,11:00-20:00,12:00-21:00,13:00-22:00,14:00-22:30,15:45-23:55',
  sat: '06:20-14:20,06:20-14:50,07:15-15:45,07:00-16:00,08:00-16:30,11:00-19:30,13:30-22:00,14:30-22:30,14:00-22:30,15:15-23:55', sun: '07:15-15:30,07:15-15:45,09:00-18:00,08:00-16:30,13:30-22:30,14:00-22:30,15:15-23:25' };

test('three day tables add up to the 28-line contract, to the minute', () => {
  for (const [cls, total] of [['weekday', 7710], ['sat', 7650], ['sun', null]]) {
    const r = run('final-table.mjs', [], { CLS: cls, TODAY: '1', POOL_ONLY: POOLS[cls], OUT: `${dir}/${cls}.json`, ...(total ? { TOTAL: String(total) } : {}) }); assert.equal(r.code, 0, r.out); }
  const r = run('assemble-table.mjs', [`${dir}/table.json`, `${dir}/weekday.json`, `${dir}/sat.json`, `${dir}/sun.json`]); assert.equal(r.code, 0, r.out);
  const T = JSON.parse(readFileSync(`${dir}/table.json`, 'utf8')); assert.equal(5 * T.totals.weekday + T.totals.sat, 22 * 35 * 60); assert.equal(T.spareLines, 6);
  assert.equal(T.slots.reduce((a, s) => a + s.weekday, 0), 15); });
test('a 28-line rota is judged by the 28-line rules, and a 26-line one is refused', () => {
  const good = run('judge.mjs', [fileURLToPath(new URL('fixtures/example-28.json', import.meta.url))]); assert.equal(good.code, 0, good.out);
  assert.match(good.out, /6 cover weeks and 22 working lines/); assert.match(good.out, /46,200 minutes/); assert.match(good.out, /Six cover weeks/);
  const other = run('judge.mjs', [fileURLToPath(new URL('../../links/cea-26/grids/level-crossing.json', import.meta.url))]); assert.equal(other.code, 2); assert.match(other.out, /26 lines; the link has 28/); });
test('no shared tool types the shape of one link', () => {
  // the ten that did (Dec 2026) each said `L = 26` or named the cover lines. Comments may; code may not
  for (const f of [...readdirSync(TOOLS), ...readdirSync(`${TOOLS}exact`).map(f => `exact/${f}`)].filter(f => /\.(mjs|py)$/.test(f))) {
    let code = readFileSync(`${TOOLS}${f}`, 'utf8'); code = f.endsWith('.py') ? code.replace(/"""[\s\S]*?"""/g, '').replace(/#.*$/gm, '') : code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|\s)\/\/.*$/gm, '$1');
    assert.doesNotMatch(code, /\bL(INES)?\b[^=\n]*= ?26\b|\[1, 6, 11, 16, 21\]|\{1, 6, 11, 16, 21\}|, 26, (true|false)\)|\b44,?100\b/, f);
    // nor how many duties a cover week counts as (link.json's coverWeekDuties). Until 25 Dec 2026 link.mjs, check.mjs and leave.mjs each typed 4:
    // with the setting at 5 the judge said 228.63 days a year, link.mjs 218.60, and the self-check that everything agreed
    assert.doesNotMatch(code, /\b4 \* (cover\b|COVER_WEEKS|own\.cover)|\[wk\] <= 4\b/, `${f} types the duties of a cover week`); } });
