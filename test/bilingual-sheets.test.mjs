// The bilingual proposal sheets and the rotas they came from cannot drift apart: each plain table beside the PDFs in links/bilingual-6/satin/ is the
// kept rota in options.json, and facts.mjs, which works out every printed figure, accepts all of them (it throws at a broken rule or at two counts that disagree).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { DESIGNS, D, T, DAYS, isDuty } from '../links/bilingual-6/sheets/facts.mjs';
import { aims, breaches } from '../links/bilingual-6/tooling/rules.mjs';

const HERE = new URL('../links/bilingual-6/', import.meta.url), kept = JSON.parse(readFileSync(new URL('tooling/options.json', HERE), 'utf8'));
const PRINTS = { A: '199eb106', B: '8646bcf4', C: '26278662', D: 'f662cc8f', E: '9bf49040', W: '07b5fecd', X: 'ad738799', Y: 'b516485e', Z: 'f54d6baf' };   // on printouts people hold: a changed rota is a new design with a new name

test('the nine bilingual designs are the ones that were printed, by fingerprint', () => {
  assert.deepEqual(Object.fromEntries(DESIGNS.map(d => [d.key, D[d.key].fingerprint])), PRINTS);
  assert.deepEqual(Object.keys(kept).sort(), Object.keys(PRINTS).sort());
});

test('each printed bilingual proposal has its PDF and a plain table that is the kept rota', () => {
  for (const d of DESIGNS) {
    const file = `satin/bilingual-6_${d.name.replace(/ /g, '-')}`; assert.ok(existsSync(new URL(`${file}.pdf`, HERE)), `${file}.pdf`);
    const table = readFileSync(new URL(`${file}-import.txt`, HERE), 'utf8').trim().split('\n').map(l => l.split('\t').slice(1));
    assert.deepEqual(table, kept[d.key].map(w => DAYS.map(k => w[k] === 'SPARE' ? 'SP' : isDuty(w[k]) ? w[k] : 'RD')), d.name);
  }
});

test('Option C: 17 full weekends off a year, and the weekend after its cover week is counted as one day worked', () => {
  const y = k => Math.round(D.C[k]); assert.deepEqual([y('off'), y('both'), y('one'), y('long'), y('single')], [17, 9, 26, 17, 9]);
});

test('leave for 28 days off in a row: today 12, and 14 is the fewest on six lines', () => {
  assert.deepEqual(Object.fromEntries(Object.entries({ T, ...D }).map(([k, x]) => [k, [x.leave.fewest, x.leave.most]])), { T: [12, 20], A: [14, 18], B: [14, 18], C: [14, 18], D: [14, 18], E: [14, 18], W: [14, 18], X: [15, 18], Y: [14, 18], Z: [14, 18] });
});

test('the CEA link’s aims: Options C, D and E and Wildcards 3 and 4 meet them all, and each other design misses what RULES.md says', () => {
  assert.deepEqual(Object.fromEntries(Object.entries(kept).map(([k, l]) => [k, aims(l).filter(a => !a.ok).map(a => a.id).join()])), { A: 'G1,G4', B: 'G3', C: '', D: '', E: '', W: 'G3', X: 'G2', Y: '', Z: '' });
});

test('Wildcards 3 and 4: the weekend work is kept together, and the checker refuses one that splits it', () => {
  const y = (k, f) => Math.round(D[k][f]); for (const k of ['Y', 'Z']) assert.deepEqual([y(k, 'off'), y(k, 'both'), y(k, 'one')], [17, 17, 9], k);
  assert.deepEqual([y('Y', 'long'), y('Y', 'single'), y('Z', 'long'), y('Z', 'single')], [9, 0, 0, 9]);
  for (const k of ['Y', 'Z']) assert.ok(breaches(kept.X, k).some(b => b.includes('(Y1)')), 'Wildcard 2 splits its weekends');
});

test('Options D and E: no single rest days, for one of Option C’s two breaks of three days or more', () => {
  const y = (k, f) => Math.round(D[k][f]); assert.deepEqual(['C', 'D', 'E'].map(k => [y(k, 'off'), y(k, 'both'), y(k, 'single'), y(k, 'long'), y(k, 'mixed'), Math.round(D[k].step)]), [[17, 9, 9, 17, 0, 232], [17, 9, 0, 9, 0, 123], [17, 9, 0, 9, 9, 237]]);
});

test('the shortlist is Option C, Option D and Wildcard 4, each with its trade-off beside its selling point', () => {
  const list = JSON.parse(readFileSync(new URL('sheets/shortlist.json', HERE), 'utf8')); assert.deepEqual(list.map(d => d.key), ['C', 'D', 'Z']);
  for (const d of list) assert.ok(d.sell && d.cost && d.sellBest.length && d.costWorst.length, d.key);
});
