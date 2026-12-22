// A draft sheet (npm run draft): built from Clockface with two whole lines swapped, which is a rota that can be run and is nobody's idea.
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readRota } from '../rota.mjs';
import { judge, hiddenCosts } from '../judge.mjs';
import { draftOf, differences, notesOf } from '../../links/cea-26/sheets/draft.mjs';
const DIR = mkdtempSync(join(tmpdir(), 'draft-test-')); after(() => rmSync(DIR, { recursive: true, force: true }));
const Q = readRota('Clockface').patterns, P = structuredClone(Q); [P['2'], P['14']] = [P['14'], P['2']];
const TOOL = fileURLToPath(new URL('../../links/cea-26/sheets/draft.mjs', import.meta.url)), GRID = join(DIR, 'swapped.json'); writeFileSync(GRID, JSON.stringify({ patterns: P }));

test('a draft builds its sheet, its figures are the judge’s, and nothing calls it a proposal', () => {
  execFileSync('node', [TOOL, GRID, '--beside', 'Clockface', '--title', 'Two weeks swapped', '--line', 'Lines 2 and 14 change places', '--out', join(DIR, 'd.pdf')], { env: { ...process.env, HTML_ONLY: '1' }, stdio: 'pipe' });
  const html = readFileSync(join(DIR, 'd.html'), 'utf8'), was = judge(Q).likeToWork, now = judge(P).likeToWork; assert.equal((html.match(/<section class="page/g) ?? []).length, 9);
  now.forEach(([k, v], i) => assert.ok(new RegExp(`<td>${k.replace(/[()]/g, '\\$&')}</td><td class="num">[^<]*</td><td class="num">${was[i][1].replace(/[()]/g, '\\$&')}</td><td class="num[^"]*">${v.replace(/[()]/g, '\\$&')}</td>`).test(html), `${k}: ${v}`));
  assert.ok(html.includes(hiddenCosts(P).alone.join(', '))); const grid = html.slice(html.indexOf('The 26-line link')), moved = grid.match(/cell-changed"/g).length;
  assert.equal(moved, Object.keys(P).flatMap(k => Object.keys(P[k]).filter(d => P[k][d] !== Q[k][d])).length);
  const words = html.slice(html.indexOf('<body>')).replace(/<!--[\s\S]*?-->/g, ''); assert.doesNotMatch(words.replace('A what-if, not a proposal.', ''), /propos|pack’s import|colleagues’ views come first/i); });

test('every figure that differs is listed once, on the right side', () => {
  const d = draftOf(P, Q, { title: 't', beside: 'Clockface' }).differences; assert.ok(d.better.length && d.worse.length);
  const row = (k, v) => judge(Q).likeToWork.map(r => r[0] === k ? [k, v] : r), one = (k, v) => { const x = differences(judge(Q).likeToWork, row(k, v)); return [x.better, x.worse, x.weigh].map(l => l.length); };
  assert.deepEqual(one('Full weekends off', '6 in 26 weeks'), [0, 1, 0]); assert.deepEqual(one('Single rest days', '3'), [1, 0, 0]); assert.deepEqual(one('Single rest days', '4'), [0, 0, 0]);
  assert.deepEqual(one('Longest block of earlies or lates, in weeks', '2 (up to 9)'), [1, 1, 0]);
  assert.throws(() => differences(judge(Q).likeToWork, [['A new figure', '1']]), /does not know/); });

test('a note holding a figure is refused, and so is a rota that breaks a limit or changes nothing', () => {
  notesOf({ moves: 'The 14:30–22:30 goes from line 2 to line 14' }); assert.throws(() => notesOf({ gives: ['7 weekends off'] }), /may not hold a figure/);
  const bad = structuredClone(P); bad['2'].mon = '06:20-07:00'; assert.throws(() => draftOf(bad, Q, { title: 't', beside: 'Clockface' }), /breaks a hard limit/);
  assert.throws(() => draftOf(Q, Q, { title: 't', beside: 'Clockface' }), /cell for cell/); });
