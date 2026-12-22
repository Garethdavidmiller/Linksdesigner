// A design kept is a design found: named, coded, measured, and handed over with a fingerprint the app can check. In a
// throwaway copy of the 28-line example, so nothing here touches a real link.
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { fingerprint } from '../rota.mjs';
const at = p => fileURLToPath(new URL(p, import.meta.url)), ID = `_test-${process.pid}`, DIR = at(`../../links/${ID}`), ROTA = at('fixtures/example-28.json');
cpSync(at('../../links/_example-28'), DIR, { recursive: true }); after(() => rmSync(DIR, { recursive: true, force: true }));
const run = (tool, ...a) => { try { return [0, execFileSync('node', [at(`../${tool}.mjs`), ...a], { env: { ...process.env, LINK: ID }, encoding: 'utf8', stdio: 'pipe' })]; } catch (e) { return [e.status, `${e.stdout}${e.stderr}`]; } };

test('keep files the grid, the import file and its measures; the hand-over carries the same cells', () => {
  const [code, out] = run('keep', ROTA, 'First Light', 'FL-28-A'); assert.equal(code, 0, out); assert.match(out, /\| First Light \| FL-28-A · 58ecc00a \|/);
  for (const f of ['drafts/First-Light-FL-28-A.json', 'drafts/First-Light-FL-28-A-import.txt']) assert.ok(existsSync(`${DIR}/designs/${f}`), f);
  assert.equal(JSON.parse(readFileSync(`${DIR}/known.json`, 'utf8'))['First Light'].fingerprint, '58ecc00a'); assert.equal(run('known')[0], 0);
  assert.equal(run('handover', 'First Light', '2027-06-06')[0], 0); const h = JSON.parse(readFileSync(`${DIR}/handover.json`, 'utf8'));
  assert.deepEqual([h.fingerprint, h.startDay, h.lines, h.coverLines.length], [fingerprint(h.patterns), '2027-06-06', 28, 6]); });
test('a name, a code or a set of cells already used is refused, and so is a rota that breaks a hard limit', () => {
  assert.match(run('keep', ROTA, 'Second Light', 'SL-28-A')[1], /these cells are First Light/);
  const p = JSON.parse(readFileSync(ROTA, 'utf8')).patterns, [a, b] = ['2', '3']; [p[a], p[b]] = [p[b], p[a]]; writeFileSync(`${DIR}/other.json`, JSON.stringify(p));
  for (const [n, c] of [['First Light', 'FL-28-B'], ['Other', 'FL-28-A']]) assert.match(run('keep', `${DIR}/other.json`, n, c)[1], /already has that name or code/);
  p[a].mon = '06:20-07:00'; writeFileSync(`${DIR}/bad.json`, JSON.stringify(p)); assert.match(run('keep', `${DIR}/bad.json`, 'Bad', 'BD-28-A')[1], /breaks a hard limit/);
  assert.match(run('keep', ROTA, 'Bad', 'BD-26-A')[1], /not a code for this link/); assert.match(run('handover', 'First Light', '2027-06-07')[1], /not a Sunday/); assert.match(run('handover', 'Nobody')[1], /no kept design/); });
test('a design that went keeps its name and its code', () => { writeFileSync(`${DIR}/retired.json`, '{"OL-28-A":"Old Light"}');
  const p = JSON.parse(readFileSync(ROTA, 'utf8')).patterns; [p['4'], p['5']] = [p['5'], p['4']]; writeFileSync(`${DIR}/new.json`, JSON.stringify(p));
  for (const [n, c] of [['Old Light', 'NL-28-A'], ['New Light', 'OL-28-A']]) assert.match(run('keep', `${DIR}/new.json`, n, c)[1], /was a design that went/, n); });
test('known says so when a figure moves', () => { const f = `${DIR}/known.json`, j = JSON.parse(readFileSync(f, 'utf8')); j['First Light'].card['Full weekends off'] = '9 in 28 weeks'; writeFileSync(f, JSON.stringify(j));
  const [code, out] = run('known'); assert.equal(code, 1); assert.match(out, /MOVED First Light: card › Full weekends off was 9 in 28 weeks, is 6/); });
