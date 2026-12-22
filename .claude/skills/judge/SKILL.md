---
name: judge
description: Check whether a rota can be run and what it is like to work. Use whenever somebody asks if a rota, design or change is legal, allowed, any good, or better than another; and before stating any figure about a rota.
---
# Judge a rota

1. `npm run known`. Stop if anything moved.
2. `npm run judge -- <rota>` for one; add names to compare: `npm run judge -- today "Balanced V6" <rota>`. A rota is a design's name, a grid file or an import file.
3. Changed from a design we know? `node tools/factors-like.mjs <parent> <rota>` as well: a count of warnings hides a figure that has worsened.
4. Say it in this order:
   - Can it be run? A broken hard limit ends the answer: say which, and where.
   - Which staffing rules or aims does it miss?
   - What does it give, then what does it cost, against today and against the design it would replace?
5. **Quote both readings** where there are two: "five days in a row, up to ten if a cover week falls badly".

Do not use the league, `candidates.mjs` or `selfcheck` to say a rota is allowed. Traps for every figure: `knowledge/MEASURES.md`.
