// The presentations (npm run deck): every design's two decks as data, before a slide is drawn. tools/test/decks.py draws them.
import { test } from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import { decks, changes, closerCut, fewestLate, payChange, whoIs, mark, WORDS } from '../../links/cea-26/sheets/deck.mjs';
import { deckFacts } from '../../links/cea-26/sheets/deck-facts.mjs';
import { shippedDesigns } from '../report-data.mjs'; import { readRota, fingerprint } from '../rota.mjs';
const NAMES = shippedDesigns().map(d => d.name), made = Object.fromEntries(NAMES.map(n => { const { patterns, who } = whoIs(n); return [n, { patterns, ...decks(patterns, who), facts: deckFacts(patterns, n) }]; }));
const words = d => d.slides.map(s => JSON.stringify(s)).join('\n'), shown = d => d.slides.map(({ notes, tag, ...s }) => JSON.stringify(s)).join('\n'), table = d => Object.fromEntries(d.slides.flatMap(s => s.kind === 'table' ? s.rows.map(r => [r.label, [r.today, `${{ better: '✓ ', worse: '▲ ' }[r.mark] ?? ''}${r.now}`]]) : []));

test('the figures and marks are those of the seven presentations made by hand before it', () => {
  const { decks: old } = JSON.parse(readFileSync(new URL('fixtures/finished-decks.json', import.meta.url), 'utf8')), off = []; let n = 0;
  for (const [key, rows] of Object.entries(old)) { const [name, who] = key.split('|'), now = table(made[name][who]); for (const [label, want] of Object.entries(rows)) { if (!now[label]) continue; n++; if (JSON.stringify(now[label]) !== JSON.stringify(want)) off.push(`${key}: ${label}: ${want} → ${now[label]}`); } }
  assert.ok(n > 260, `only ${n} rows compared`); // Level Crossing's 21 of 26 beats today's 13 of 17 by 5.6%: over the 5% that counts as a difference, and unmarked on the old slide
  assert.deepEqual(off, ['Level Crossing|colleagues: Rest-day breaks of two days or more: 13 of 17,21 of 26 → 13 of 17,✓ 21 of 26']); });

test('no design is given a sentence that is true of another', () => {
  for (const [n, d] of Object.entries(made)) { const { T, D } = d.facts, all = shown(d.colleagues) + shown(d.managers), cut = closerCut(T, D), has = (re, yes, what) => assert.equal(re.test(all), yes, `${n}: ${what}`);
    has(/never two closing weeks in a row|No two closing weeks in a row/, D.closeRun <= 1, 'closing weeks apart'); has(/Every closing shift is|off every/, cut.least > 0, 'every closing shift shorter'); has(/as now\)/, D.leave.best === T.leave.best, 'leave as now');
    has(/[Nn]o avoidable fatigue warning/, D.warnings === 0, 'no fatigue warning'); has(/Finishes at 23:00 or later are the fewest/, D.late23Week === 21 && D.late23 > T.late23, 'the fewest late finishes the rules allow'); has(/No set shift finishes before 14:00/, D.early14 === 0, 'no early finish'); } });

test('every cost is on the slide or named under it, with the figures in the notes', () => {
  for (const [n, d] of Object.entries(made)) { const { costs } = changes(d.facts.T, d.facts.D), s = d.colleagues.slides.find(x => x.kind === 'cards'); assert.ok(costs.length >= 5, n);
    costs.forEach((c, i) => { assert.ok(i < 8 ? s.cards.some(x => x.head === c.head) : s.bar.includes(c.also), `${n}: ${c.head}`); assert.ok(s.notes.includes(c.text), `${n}: ${c.head} in the notes`); }); }
  // counted here, not by the code under test: Balanced V6 has three six-day weeks and eleven single rest days, and both are said
  const v6 = made['Balanced V6'], six = Object.values(v6.patterns).filter(w => Object.values(w).filter(c => /^\d/.test(c)).length >= 6).length; assert.equal(six, 3); assert.match(shown(v6.colleagues), /Eleven in 26 weeks, about 22 a year each.*three six-day weeks in 26/); });

test('the chosen link is called the new link, the others proposals, and nothing says how it was chosen or recommends one', () => {
  assert.equal(fingerprint(readRota(WORDS.chosen.name).patterns), WORDS.chosen.fingerprint);
  for (const [n, d] of Object.entries(made)) for (const k of ['colleagues', 'managers']) { const t = words(d[k]); assert.equal(/proposal: what would|link proposal, in ten/.test(t), n !== WORDS.chosen.name, `${n} for ${k}`);
    assert.doesNotMatch(t, /\bvot(?:e|ed|ing)\b|recommend|colleagues chose|final (?:call|say)|!|\d\.5 hours|\bfixed rota\b/i, `${n} for ${k}`); if (k === 'colleagues') for (const o of NAMES) if (o !== n && o !== WORDS.chosen.name) assert.ok(!t.includes(`${o} `), `${n} names ${o} to colleagues`); } });

test('beside others: only what beats, or trails, every one of them', () => {
  const at = n => ({ name: n, facts: made[n].facts }), { patterns, who } = whoIs('Balanced V6'), s = decks(patterns, who, { beside: [at('Level Crossing'), at('Middle Ground')] }).managers.slides.find(x => / beside /.test(x.title));
  assert.ok(s.items.some(i => i.mark === 'minus' && i.text === 'Single rest days: 11 (Level Crossing 5, Middle Ground 6)')); assert.ok(s.items.some(i => i.mark === 'plus' && i.text === 'Breaks of three days or more: 3 (Level Crossing 1, Middle Ground 2)'));
  assert.doesNotMatch(s.notes, /Shortest rest/); /* 14h 20m on all three */ assert.match(s.bar, /worse on 12\./); assert.equal(s.items.filter(i => i.mark === 'tick').length, 3);
  // Balanced V10 has fewer single rest days than Balanced V6 and more than Level Crossing, so it is neither better nor worse than both
  const v10 = whoIs('Balanced V10'), n = decks(v10.patterns, v10.who, { beside: [at('Balanced V6'), at('Level Crossing')] }).managers.slides.find(x => / beside /.test(x.title)).notes; assert.doesNotMatch(n, /Single rest days/); assert.match(n, /Leave that four full weeks off cost: 13 days/); });

test('hand-written lines are words: no figure, no recommendation, four at most', () => {
  const { patterns, who } = whoIs('Level Crossing'), go = different => decks(patterns, who, { different });
  assert.throws(() => go(['It gives 14 weekends off']), /may not hold a figure/); assert.throws(() => go(['The best of them']), /recommends nothing/); assert.throws(() => go(['a', 'b', 'c', 'd', 'e']), /four lines at most/);
  const d = go(['A handover every weekday']); for (const k of ['colleagues', 'managers']) assert.equal(d[k].slides[k === 'managers' ? 2 : 2].title, 'What makes it different'); });

test('a rota nobody has kept is a draft on every slide, and one that breaks a limit is refused', () => {
  const p = structuredClone(readRota('Clockface').patterns); [p['2'], p['14']] = [p['14'], p['2']];
  const d = decks(p, { name: 'Two weeks swapped', fingerprint: fingerprint(p), draft: true }); for (const k of ['colleagues', 'managers']) { assert.ok(d[k].draft); for (const s of d[k].slides) assert.match(s.tag, /draft for the owner, not for colleagues/); assert.doesNotMatch(shown(d[k]), /link proposal|undefined/); }
  p['2'].mon = '06:20-07:00'; assert.throws(() => decks(p, { name: 'x', draft: true }), /breaks a hard limit|not a rota/); });

test('the pounds are those of the finished presentations, and the subtitle on late finishes counts from the right figures', () => {
  // typed from slide 5 of each, as sent
  for (const [n, less] of [['Balanced V6', 200], ['Balanced V10', 200], ['Level Crossing', 200], ['Middle Ground', 350], ['Short Run', 250], ['Clockface', 250], ['Short Working', 250]]) { assert.equal(payChange(made[n].facts.T, made[n].facts.D).pounds, -less, n); assert.match(shown(made[n].colleagues), new RegExp(`about £${less} a year less, gross`)); }
  for (const [n, early] of [['Balanced V6', 20], ['Level Crossing', 20], ['Middle Ground', 12], ['Short Run', 0]]) assert.deepEqual([made[n].facts.T.early14, made[n].facts.D.early14], [26, early], `${n}: finishes at 13:35 or 13:45`);   // 14:00 itself does not count
  assert.match(shown(made['Balanced V6'].colleagues), /3 more a year at 23:00 or later \(42, today 39\); 16 more a year at 22:00 or later \(94, today 78\)/); });

test('“the fewest the rules allow” needs exactly three to the close and nobody else after 23:00', () => {
  const three = Object.fromEntries(['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'].map(d => [d, 3])), f = (late23Week, close) => fewestLate({ late23Week, heads: { close } });
  assert.ok(f(21, three)); assert.ok(!f(22, three)); assert.ok(!f(22, { ...three, mon: 4 })); assert.ok(!f(21, { ...three, mon: 4, tue: 2 })); });

test('a mark needs every part to agree', () => { assert.equal(mark([7, 9], [5, 10], -1), ''); assert.equal(mark([7, 9], [5, 9], -1), 'better'); assert.equal(mark(3, 2, 1), 'worse'); assert.equal(mark(3, 3, 1), ''); });
