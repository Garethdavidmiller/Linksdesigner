// The bilingual link and the CEA sheets count a full weekend off the same way (owner, 25 December 2026: "Cea way").
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { TODAY, isCover, isDuty, weekends, longBreaks } from '../links/bilingual-6/tooling/rules.mjs';

const options = JSON.parse(readFileSync(new URL('../links/bilingual-6/tooling/options.json', import.meta.url)));

test('a bilingual weekend is off only when its Saturday and its Sunday are both rest days, and a cover week never makes one', () => {
  for (const [name, lines] of Object.entries({ today: TODAY, A: options.A, B: options.B, W: options.W })) {
    const certain = lines.filter((l, i) => { const next = lines[(i + 1) % lines.length]; return !isCover(l) && !isCover(next) && !isDuty(l.sat) && !isDuty(next.sun); }).length;
    assert.equal(weekends(lines).off, certain, name);
  }
  assert.deepEqual([TODAY, options.A, options.B, options.W].map(l => weekends(l).off), [0, 0, 2, 2]);
  assert.deepEqual([TODAY, options.A, options.B, options.W].map(longBreaks), [0, 0, 0, 0]);
});
