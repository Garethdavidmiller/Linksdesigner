// The bilingual link's own rules: a full weekend off is counted as on the CEA sheets (owner, 25 December 2026: "Cea way"), and a new design starts at 07:00 every day.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { TODAY, isCover, isDuty, weekends, longBreaks, breaches } from '../links/bilingual-6/tooling/rules.mjs';

const options = JSON.parse(readFileSync(new URL('../links/bilingual-6/tooling/options.json', import.meta.url)));

test('a bilingual weekend is off only when its Saturday and its Sunday are both rest days, and a cover week never makes one', () => {
  for (const [name, lines] of Object.entries({ today: TODAY, A: options.A, B: options.B, W: options.W })) {
    const certain = lines.filter((l, i) => { const next = lines[(i + 1) % lines.length]; return !isCover(l) && !isCover(next) && !isDuty(l.sat) && !isDuty(next.sun); }).length;
    assert.equal(weekends(lines).off, certain, name);
  }
  assert.deepEqual([TODAY, options.A, options.B, options.W].map(l => weekends(l).off), [0, 0, 2, 2]);
  assert.deepEqual([TODAY, options.A, options.B, options.W].map(longBreaks), [0, 0, 0, 0]);
});

test('a weekend beside a cover week with its other day worked is never free: it counts as one day worked, whichever side the cover week is on', () => {
  const day = (sat, sun) => ({ sun, mon: 'RD', tue: 'RD', wed: 'RD', thu: 'RD', fri: 'RD', sat }), D = '15:00-23:00', cover = Object.fromEntries(['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'].map(d => [d, 'SPARE']));
  assert.ok(isCover(cover) && isDuty(D));
  assert.deepEqual(weekends([cover, day('RD', D)]).each, ['one', 'depends']);   // the Sunday after the cover week is worked
  assert.deepEqual(weekends([cover, day(D, 'RD')]).each, ['depends', 'one']);   // the Saturday before it is worked
  assert.deepEqual([TODAY, options.A, options.B, options.W].map(l => weekends(l).one), [4, 3, 1, 1]);
});

test('a new bilingual design has a 07:00 start every day from Monday to Saturday (R8, owner, 28 December 2026)', () => {
  const says = kind => breaches(options.B.map(l => ({ ...l, mon: l.mon === '07:00-16:00' ? '08:00-17:00' : l.mon })), kind, false).filter(b => b.includes('07:00 start'));
  assert.deepEqual(breaches(options.B, 'new', false), []);
  assert.deepEqual(says('new'), ['Mon: no 07:00 start']);
  assert.deepEqual(says('A'), []);
});
