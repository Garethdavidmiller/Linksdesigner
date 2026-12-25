// THE SEARCHES' RANDOM NUMBERS, in one home (25 December 2026). Seven scripts each carried their own copy of the same
// line: skeleton, skeleton-start, anneal, anneal-from, order-polish, rota-polish and space-polish. They now all call
// seeded() here, so the fault below is described once and mended once.
//
// THE FAULT. The line was   seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff;
// JavaScript holds a whole number exactly only up to 2^53, and seed * 1103515245 passes that as soon as the seed is over
// about eight million, so the low bits of the product are lost. What is left is not the generator the line names: it
// falls into a short loop. Seeds 1, 2, 3, 7, 34, 1007, 2007 and 12345 all reach the SAME loop of 10,466 numbers within
// 7,817 draws, so 60,000 steps from any of them draw those 10,466 numbers again and again. Not every seed ends in that
// loop: of seeds 1 to 300, 293 end in a loop of 10,466 numbers, six in a loop of 220 and one in a loop of 61
// (tools/test/search.test.mjs holds this on record).
//
// THE SWITCH, off unless set:
//   FULL_CYCLE=1   does the multiplication exactly (Math.imul, kept to 31 bits), so the generator runs its full cycle
//                  of 2,147,483,648 numbers before it repeats, and two seeds are two different runs.
//                  A draw is from 0 up to, never reaching, 1: the first form of this divided by 2^31 - 1, and seed 230538014
//                  then drew exactly 1, which picks one past the end of a list (found by the check of this work, the same day).
// With the switch unset the arithmetic is the old line's, number for number, so every recorded run, and every design
// that came from one, rebuilds exactly as it did. A run made with FULL_CYCLE=1 is a different run from the same seed:
// say so wherever its seed is written down.
const full = () => process.env.FULL_CYCLE === '1';

/** A generator from a seed. Call it for the next number, 0 to 1; `reseed(n)` starts it again from another seed
 *  (anneal.mjs does, at each restart). `fullCycle` overrides the FULL_CYCLE switch, for the tests. */
export function seeded(start, { fullCycle = full() } = {}) {
  let seed = start;
  const rnd = fullCycle
    ? () => { seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff; return seed / 0x80000000; }   // by 2^31: never exactly 1
    : () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
  rnd.reseed = n => { seed = n; };
  return rnd;
}
