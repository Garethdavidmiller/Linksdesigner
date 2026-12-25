// THE WRITTEN HALF IS CHECKED LIKE THE CODE. A page that names a file that is not there sends the next session looking for
// it; a page that has grown past its size is one nobody reads whole. record/ is the past, kept as it was, and is not checked.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative } from 'node:path';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const walk = d => readdirSync(d, { withFileTypes: true }).flatMap(e => ['node_modules', '.git', 'record', 'out', 'private'].includes(e.name) || e.name.startsWith('_test-') ? [] : e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]);
const FILES = walk(ROOT), PAGES = FILES.filter(f => f.endsWith('.md')), rel = f => relative(ROOT, f);

test('every link and every `path/to/file` in a page leads somewhere', () => {
  const lost = [];
  for (const f of PAGES) { const text = readFileSync(f, 'utf8').replace(/```[\s\S]*?```/g, '');
    const links = [...text.matchAll(/\]\(([^)#\s]+)[^)]*\)/g)].map(m => m[1]).filter(h => !/^[a-z]+:/.test(h));
    const paths = [...text.matchAll(/`((?:[\w.-]+\/)+[\w.-]+\.(?:md|mjs|js|py|json|pdf|css|txt|yml))`/g)].map(m => m[1]);
    for (const p of [...links, ...paths]) if (![join(dirname(f), p), join(ROOT, p)].some(existsSync)) lost.push(`${rel(f)}: ${p}`); }
  assert.deepEqual(lost, []); });

test('the pages every session loads stay small, and the knowledge pages stay readable whole', () => {
  // four characters a token, near enough. CLAUDE.md and START_HERE.md are read by every session before it is asked anything
  const size = f => statSync(join(ROOT, f)).size, over = [];
  if (existsSync(join(ROOT, 'CLAUDE.md'))) { const n = size('CLAUDE.md') + size('START_HERE.md'); if (n > 24000) over.push(`CLAUDE.md and START_HERE.md: ${n} characters of 24,000`); }
  for (const f of PAGES.map(rel).filter(f => f.startsWith('knowledge/'))) if (size(f) > 48000) over.push(`${f}: ${size(f)} characters of 48,000; split it`);
  assert.deepEqual(over, []); });

test('every design that ships has its row in knowledge/TRIED.md, by name and fingerprint', () => {
  const page = join(ROOT, 'knowledge', 'TRIED.md'); if (!existsSync(page)) return assert.ok(!existsSync(join(ROOT, 'CLAUDE.md')), 'knowledge/TRIED.md is gone');
  const text = readFileSync(page, 'utf8'), links = readdirSync(join(ROOT, 'links')).map(l => join(ROOT, 'links', l, 'known.json')).filter(existsSync);
  assert.ok(links.length, 'no link has a known.json'); const known = Object.assign({}, ...links.map(f => JSON.parse(readFileSync(f, 'utf8'))));
  assert.deepEqual(Object.entries(known).filter(([n, d]) => !text.split('\n').some(l => l.startsWith('|') && l.includes(n) && l.includes(d.fingerprint))).map(([n]) => n), []); });

test('every quotation on the rulings page is in the record, word for word', () => {
  // A ruling is the owner's own words; a tidied quotation is a ruling somebody else made. New ones quote a session, which the
  // record does not hold: give those the source "session" and they are not looked for.
  const plain = s => s.replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/[*_`>]/g, '').replace(/^\s*(?:-|#+|\|)\s?/gm, '').replace(/\s+/g, ' ').toLowerCase();
  const all = d => readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? all(join(d, e.name)) : e.name.endsWith('.md') && !d.endsWith('digest') ? [join(d, e.name)] : []);
  const record = all(join(ROOT, 'record')).map(f => plain(readFileSync(f, 'utf8'))).join(' ');
  const rows = readFileSync(join(ROOT, 'knowledge', 'RULINGS.md'), 'utf8').split('\n').filter(l => /^\| .*\|$/.test(l) && !/\| session \|$/.test(l));
  const quotes = rows.flatMap(l => [...l.split('|').slice(3, -2).join('|').matchAll(/"([^"]{4,})"/g)].flatMap(m => m[1].split(/\s*…\s*/))).map(q => plain(q).trim().replace(/[.,;?!]+$/, '')).filter(q => q.length > 3);
  assert.ok(quotes.length > 30, `only ${quotes.length} quotations found: the page's shape has changed`);
  assert.deepEqual(quotes.filter(q => !record.includes(q)), []); });

test('nothing private is in the tree: no payslip, no leave figure, no phone, no email but the commit footer’s', () => {
  const bad = []; for (const f of FILES.filter(f => /\.(md|json|mjs|js|py|txt|yml)$/.test(f))) { const t = readFileSync(f, 'utf8');
    if (/[\w.+-]+@(?!anthropic\.com|types\/)[\w-]+\.(?:com|co\.uk|org|net)\b/.test(t)) bad.push(`${rel(f)}: an email address`); if (/\b07\d{3} ?\d{6}\b/.test(t)) bad.push(`${rel(f)}: a phone number`); if (/\bNI (?:no|number)[:.]? ?[A-Z]{2}\d/i.test(t)) bad.push(`${rel(f)}: an NI number`); }
  assert.deepEqual(bad, []); });

test('the versions in CHANGES.md go up by 0.01 from 1.01, newest first, with none missed and none used twice', () => {
  // owner, 25 December 2026: numbered versions, "Starting with 1.01 and moving up by .01 per time". Every entry from 1.01 up has the next
  // number in its heading; the entries written before the numbers sit below 1.01 with their dates alone
  const heads = readFileSync(join(ROOT, 'CHANGES.md'), 'utf8').split('\n').filter(l => l.startsWith('## '));
  const first = heads.findIndex(h => h.startsWith('## 1.01 · ')); assert.ok(first >= 0, 'CHANGES.md has no entry for version 1.01');
  heads.slice(0, first + 1).forEach((h, i) => { const want = ((101 + first - i) / 100).toFixed(2);
    assert.match(h, new RegExp(`^## ${want.replace('.', '\\.')} · \\d{1,2} [A-Z][a-z]+ 20\\d\\d: \\S`), `entry ${i + 1} from the top should be version ${want}, as "## ${want} · 8 January 2027: a few words"; it is "${h}"`); });
  for (const h of heads.slice(first + 1)) assert.match(h, /^## \d{1,2} [A-Z][a-z]+ 20\d\d: \S/, `an entry from before the numbers has its date alone: "${h}"`);
});
