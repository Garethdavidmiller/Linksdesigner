// The bilingual proposal sheets and the rotas they came from cannot drift apart: each plain table beside the PDFs in links/bilingual-6/satin/ is the
// kept rota in options.json, and facts.mjs, which works out every printed figure, accepts all of them (it throws at a broken rule or at two counts that disagree).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { DESIGNS, D, DAYS, isDuty } from '../links/bilingual-6/sheets/facts.mjs';

const HERE = new URL('../links/bilingual-6/', import.meta.url), kept = JSON.parse(readFileSync(new URL('tooling/options.json', HERE), 'utf8'));
const PRINTS = { A: '199eb106', B: '8646bcf4', C: '26278662', W: '07b5fecd', X: '73dfbc19' };   // on printouts people hold: a changed rota is a new design with a new name

test('the five bilingual designs are the ones that were printed, by fingerprint', () => {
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
