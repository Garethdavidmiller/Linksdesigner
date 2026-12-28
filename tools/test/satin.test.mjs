// EVERYTHING MADE HERE IS SATIN 1.1 (owner, 22 Dec 2026: "Everything created in links designer now on must be in Satin 1.1"). The look has one home,
// each link's sheets/styles/satin.css, and these hold every page and every slide to it, so a new page cannot arrive in a look of its own.
import { test } from 'node:test'; import assert from 'node:assert/strict'; import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path'; import { fileURLToPath } from 'node:url';
import { execFile, execFileSync } from 'node:child_process'; import { promisify } from 'node:util'; import { browser, fitPages, keepSent } from '../print.mjs'; import { SHARED, sheetOf } from '../satin-copies.mjs';
const ROOT = fileURLToPath(new URL('../../', import.meta.url)), SHEETS = readdirSync(`${ROOT}links`).map(l => `${ROOT}links/${l}/sheets`).filter(existsSync), read = f => readFileSync(f, 'utf8');
const files = (dir, re) => readdirSync(dir).filter(f => re.test(f)).map(f => join(dir, f)), code = d => files(d, /\.(mjs|py)$/), styles = d => files(existsSync(`${d}/styles`) ? `${d}/styles` : d, /\.css$/), name = f => f.slice(ROOT.length);
// A link with its own styles/ carries the whole look; one without (the bilingual link) borrows the CEA sheets' and keeps its few extra lines beside its
// scripts. Both kinds are held to every check below; only the checks on the look's own stylesheets are for the first kind alone.
const LENDER = SHEETS.find(d => d.includes('cea-26')), OWN = SHEETS.filter(d => existsSync(`${d}/styles`));

test('satin: no page, slide or stylesheet states a colour of its own: every one is a Satin token', () => {
  assert.ok(OWN.includes(LENDER) && SHEETS.every(d => styles(d).length)); const bad = [];
  for (const d of SHEETS) for (const f of [...code(d), ...styles(d)]) { const s = read(f).replace(/^\s*(\/\/|#).*$/gm, '');
    for (const m of s.matchAll(/(?<![&\w/])#[0-9a-f]{3,8}\b|\brgba?\(\s*\d|\bhsla?\(|(?<=['"])[0-9A-F]{6}(?=['"])/gi)) if (m[0] !== 'FFFFFF') bad.push(`${name(f)}: ${m[0]}`); }
  assert.deepEqual(bad, []);
});
// THE GUIDE'S OWN RULES (knowledge/SATIN.md), read off the styles: the copy of the app's colours is record/roster-app/satin/colours.json.
test('satin: every colour is the app\'s own, value for value', () => {
  const app = JSON.parse(read(`${ROOT}record/roster-app/satin/colours.json`)).colours, num = v => v.match(/oklch\(([\d.]+)% ([\d.]+) ?([\d.]+)?/)?.slice(1).map(n => +(n ?? 0)).join(' ');
  const own = new Set(Object.values(app).map(num)); own.add(num('oklch(86% 0 0)'));   // the hairline, §6.12's own
  const red = num(app['--error-red']).split(' ').map(Number); own.add([Math.round(red[0] * 8.2) / 10, red[1], red[2]].join(' '));   // --error-text: the red, 18% black
  for (const d of OWN) { const t = [...read(`${d}/styles/satin.css`).matchAll(/(--[\w-]+): (oklch\([^)]+\))/g)]; assert.ok(t.length > 12); assert.deepEqual(t.filter(([, , v]) => !own.has(num(v))).map(m => m[1]), [], name(d)); }
});
test('satin: three weights, no blended colour, no capitals, and a day in the printed recipe', () => {
  const bad = []; for (const d of SHEETS) for (const f of [...styles(d), ...code(d)]) { const s = read(f).replace(/\/\*[^]*?\*\//g, '');
    for (const [, w] of s.matchAll(/font(?:-weight)?:\s*(\d{3})\b(?! \d{3})/g)) if (!['400', '600', '700'].includes(w)) bad.push(`${name(f)}: weight ${w}`);
    if (/text-transform:\s*uppercase/.test(s)) bad.push(`${name(f)}: capitals`);
    for (const [g] of s.matchAll(/linear-gradient\((?:[^()]|\([^()]*\))*\)/g)) { const n = (g.match(/\d+% *\d+%|\) \d+%/g) ?? []).length; if (n < 2) bad.push(`${name(f)}: ${g.slice(0, 60)}`); } }
  assert.deepEqual(bad, []);
  for (const d of OWN) { const s = read(`${d}/styles/proposal.css`); assert.match(s, /\.lg-cover \{ background: color-mix\(in oklab, var\(--c\) 14%, white\); border-color: color-mix\(in oklab, var\(--c\) 58%, white\)/, name(d)); }
});
test('satin: every kept design has its Satin copy, by fingerprint, and nothing else is in the folder', () => {
  const at = `${ROOT}links/cea-26/`, have = readdirSync(`${at}satin`).filter(f => f !== 'README.md'), kept = Object.entries(JSON.parse(read(`${at}known.json`))).filter(([n]) => n !== 'today').map(([n, d]) => [n, sheetOf(have, d)]);
  assert.deepEqual(kept.filter(([, f]) => !f).map(([n]) => n), []); assert.deepEqual(have.filter(f => !SHARED.includes(f) && !kept.some(k => k[1] === f)), []); assert.deepEqual(SHARED.filter(f => !have.includes(f)), []);
});
test('satin: every token a page uses is defined, so nothing falls back to no colour at all', () => {
  for (const d of SHEETS) { const css = [...styles(d), ...OWN.includes(d) ? [] : styles(LENDER)].map(read).join(''), has = new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map(m => m[1]));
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
test('satin: the sheet of the link says it is the link, and any other says what it is beside', () => {
  const dir = mkdtempSync(join(tmpdir(), 'link-')), S = SHEETS.find(d => d.includes('cea-26')), page = (g, n, c) => { execFileSync('node', [`${S}/supplied.mjs`, `${S}/../${g}`, n, 'x', c], { env: { ...process.env, HTML_ONLY: '1', OUT: join(dir, `${c}.pdf`) }, stdio: 'pipe' }); return read(join(dir, `${c}.html`)).replace(/&nbsp;|\u00a0/g, ' '); };
  try { const v6 = page('results/balanced-v6.json', 'Balanced V6', 'MB-26-V6'), other = page('results/clockface.json', 'Clockface', 'CF-26-T5');
    assert.match(v6, /<h1>The new CEA link<\/h1>/); assert.match(v6, /<title>[^<]*the new CEA link/); assert.match(other, /<title>[^<]*proposed new CEA link/); assert.match(v6, /This is the new link, from January 2027/); assert.match(other, /<h1>Proposed new CEA link<\/h1>/); assert.match(other, /Balanced V6 is the new CEA link/);
    for (const h of [v6, other]) assert.doesNotMatch(h, /which link is used|For discussion, not a decision|\{chosen\}/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
// The app's Link Designer page went on 23 Dec 2026, and every sheet still signed itself with it. fresh.mjs quotes the old words to replace them.
test('satin: no printed page names the page that has gone from the app', () => {
  for (const f of ['plain', 'rules-sheet', 'summary-sheet', 'side-by-side', 'draft', 'deck']) assert.doesNotMatch(read(join(LENDER, `${f}.mjs`)), /Link Designer|checked again by the app/, f);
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
// Three things the first Satin sheets lost and the words could not show: the four answers level, the floor rows the strong ones (the page's own key says
// so), and today's fatigue warnings in their colour. Read off the drawn page, because each is a colour or a place, not a word.
test('satin: the drawn sheet does what its keys say', async t => {
  let b; try { b = await browser(); } catch { return t.skip('no browser here to draw with'); }
  const dir = mkdtempSync(join(tmpdir(), 'drawn-')), S = `${ROOT}links/cea-26/sheets`; try {
    execFileSync('node', [`${S}/supplied.mjs`, `${S}/../results/balanced-v6.json`, 'Balanced V6', 'x', 'MB-26-V6'], { env: { ...process.env, HTML_ONLY: '1', OUT: join(dir, 'a.pdf') }, stdio: 'pipe' });
    const p = await b.newPage(); await p.goto(`file://${join(dir, 'a.html')}`); await fitPages(p, 'the drawn sheet');
    const d = await p.evaluate(() => { const cs = (e, x) => getComputedStyle(e, x), tops = [...document.querySelectorAll('.ptile b')].map(e => Math.round(e.getBoundingClientRect().top)), row = c => [...document.querySelectorAll(`th.${c}`)].map(th => +cs(th).fontWeight);
      const lum = e => { const c = document.createElement('canvas').getContext('2d'); c.fillStyle = cs(e).backgroundColor; c.fillRect(0, 0, 1, 1); const [r, g, l] = c.getImageData(0, 0, 1, 1).data; return r + g + l; };
      const all = [...document.querySelectorAll('table.p5t tr')].filter(r => r.querySelector('th.cov-heat-day') && !r.querySelector('.office-day, .floor-day, .dem-day')), pick = (rs, k) => rs.flatMap(r => [...r.querySelectorAll(`.heat-b${k}`)]).map(lum), floor = [...document.querySelectorAll('th.floor-day')].map(x => x.parentElement);
      return { tops, floor: row('floor-day'), office: row('office-day'), all3: pick(all, 3), floor3: pick(floor, 3), today: [...document.querySelectorAll('table.ff td.ff-present:nth-child(2)')].map(e => cs(e, '::before').backgroundColor), clear: [...document.querySelectorAll('table.ff td.ff-clear:nth-child(2)')].map(e => cs(e, '::before').content) }; });
    assert.equal(d.tops.length, 4); assert.equal(new Set(d.tops).size, 1, `the four answers stand at ${d.tops}`);
    assert.ok(d.floor.length && d.floor.every(w => w >= 700) && d.office.every(w => w < 700)); assert.ok(d.all3.length && d.floor3.length && Math.min(...d.all3) > Math.max(...d.floor3), 'the same step is paler in the everyone row than on the floor');
    assert.equal(d.today.length, 4); assert.ok(d.today.every(c => c && !/^rgba\(0, 0, 0, 0\)$/.test(c)), 'today\'s four warnings wear their colour'); assert.ok(d.clear.every(c => c === 'none'));
  } finally { await b.close(); rmSync(dir, { recursive: true, force: true }); }
});
