// EVERYTHING MADE HERE IS SATIN 1.1 (owner, 22 Dec 2026: "Everything created in links designer now on must be in Satin 1.1"). The look has one home,
// each link's sheets/styles/satin.css, and these hold every page and every slide to it, so a new page cannot arrive in a look of its own.
import { test } from 'node:test'; import assert from 'node:assert/strict'; import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
import { execFile, execFileSync } from 'node:child_process'; import { promisify } from 'node:util'; import { browser, keepSent } from '../print.mjs';
const ROOT = new URL('../../', import.meta.url).pathname, SHEETS = readdirSync(`${ROOT}links`).map(l => `${ROOT}links/${l}/sheets`).filter(existsSync), read = f => readFileSync(f, 'utf8');
const files = (dir, re) => readdirSync(dir).filter(f => re.test(f)).map(f => join(dir, f)), code = d => files(d, /\.(mjs|py)$/), styles = d => files(`${d}/styles`, /\.css$/), name = f => f.slice(ROOT.length);

test('satin: no page, slide or stylesheet states a colour of its own: every one is a Satin token', () => {
  assert.ok(SHEETS.length); const bad = [];
  for (const d of SHEETS) for (const f of [...code(d), ...styles(d)]) { const s = read(f).replace(/^\s*(\/\/|#).*$/gm, '');
    for (const m of s.matchAll(/(?<![&\w/])#[0-9a-f]{3,8}\b|\brgba?\(\s*\d|\bhsla?\(|(?<=['"])[0-9A-F]{6}(?=['"])/gi)) if (m[0] !== 'FFFFFF') bad.push(`${name(f)}: ${m[0]}`); }
  assert.deepEqual(bad, []);
});
test('satin: every token a page uses is defined, so nothing falls back to no colour at all', () => {
  for (const d of SHEETS) { const css = styles(d).map(read).join(''), has = new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map(m => m[1]));
    for (const f of [...code(d), ...styles(d)]) { const s = read(f), own = new Set([...s.matchAll(/(--[\w-]+)\s*:/g)].map(m => m[1])); for (const [, v] of s.matchAll(/var\((--[\w-]+)(?!,|[\w-])/g)) assert.ok(has.has(v) || own.has(v) || new RegExp(`var\\(${v},`).test(s), `${name(f)}: ${v} is nobody's`); } }
});
test('satin: every page that is printed stands on satin.css, first, and is fitted to its paper', () => {
  for (const d of SHEETS) for (const f of code(d)) { const s = read(f); if (/<!doctype html>/.test(s)) assert.match(s, /styleLinks\([^\n]*\['satin\.css'/, name(f)); if (/\.pdf\(\{/.test(s)) assert.match(s, /fitPages\(/, name(f)); }
});
test('satin: every class the proposal sheet prints is one its stylesheet knows, or one that only names a thing', () => {
  const dir = mkdtempSync(join(tmpdir(), 'satin-')), S = SHEETS.find(d => d.includes('cea-26')); try {
    execFileSync('node', [`${S}/supplied.mjs`, `${S}/../results/balanced-v6.json`, 'Balanced V6', 'x', 'MB-26-V6'], { env: { ...process.env, HTML_ONLY: '1', OUT: join(dir, 'a.pdf') }, stdio: 'pipe' });
    const h = read(join(dir, 'a.html')), css = ['satin', 'proposal'].map(f => read(`${S}/styles/${f}.css`)).join(''), body = h.slice(h.indexOf('<body'));
    // names with nothing to draw: what a thing is, for the code that finds it or the next person to read the page
    const NAMES = 'cover plain ident-main ident-minor psec head4 foot-id dot link-designer-grid shift-cell type-rd cov-foot-label min-cell lg-rd p4gone bb-dense chg tag-none isnew p4side p4note cov-heat cov-heat--dense p5gtk ff-title pmh'.split(' ');
    const lost = new Set([...body.matchAll(/class="([^"]*)"/g)].flatMap(m => m[1].split(/\s+/)).filter(c => c && !css.includes(`.${c}`) && !NAMES.includes(c))); assert.deepEqual([...lost], []);
    assert.doesNotMatch(h, /<style/, 'the look is the stylesheets\', not the page\'s');
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
test('satin: a sheet already sent is never printed over, and a new one is stored', () => {
  const dir = mkdtempSync(join(tmpdir(), 'sent-')), say = console.log; console.log = () => {}; try { const a = join(dir, 'new.pdf'), b = join(dir, 'sent.pdf'); writeFileSync(a, 'new');
    assert.equal(keepSent(a, b), true); assert.equal(read(b), 'new'); writeFileSync(b, 'as it was sent'); assert.equal(keepSent(a, b), false); assert.equal(read(b), 'as it was sent'); assert.equal(keepSent(a, b, true), true); assert.equal(read(b), 'new');
  } finally { console.log = say; rmSync(dir, { recursive: true, force: true }); }
  for (const d of SHEETS) for (const f of code(d)) for (const l of read(f).split('\n')) if (/['`]\.\.\/pdf\//.test(l)) assert.match(l, /keepSent\(/, `${name(f)} prints straight into pdf/`);
});
// The checks above read words; whether a page FITS is only known by printing it. One of each kind, where there is a browser to print with (the cloud image has
// one; GitHub's checks do not, and say so).
test('satin: one of each kind of page prints, and fits its paper', async t => {
  try { await (await browser()).close(); } catch { return t.skip('no browser here to print with'); }
  const dir = mkdtempSync(join(tmpdir(), 'print-')), S = `${ROOT}links/cea-26/sheets`, run = (f, a, env = {}) => promisify(execFile)('node', [`${S}/${f}`, ...a], { cwd: ROOT, env: { ...process.env, ...env } }), at = n => join(dir, `${n}.pdf`), D = ['Balanced V6', 'Level Crossing', 'Middle Ground'];
  try { await Promise.all([run('side-by-side.mjs', ['compare', ...D, '--out', at('compare')]), run('side-by-side.mjs', ['means', ...D, '--out', at('means')]), run('supplied.mjs', [`${S}/../results/balanced-v6.json`, 'Balanced V6', 'x', 'MB-26-V6'], { OUT: at('sheet') })]);
    await Promise.all([run('rules-sheet.mjs', ['--no-ship']), run('summary-sheet.mjs', ['--no-ship']), run('draft.mjs', [`${S}/../results/balanced-v8.json`, '--beside', 'Balanced V6', '--title', 'A', '--line', 'b', '--out', at('draft')])]);
    for (const n of ['compare', 'means', 'sheet', 'draft']) assert.ok(existsSync(at(n)), n);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
