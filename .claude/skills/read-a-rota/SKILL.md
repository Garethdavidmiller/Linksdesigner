---
name: read-a-rota
description: Read a rota somebody has sent - a photo, PDF, Word table, spreadsheet or typed list - into a grid, exactly as its author drew it, then judge it. Use whenever a rota arrives from outside.
---
# Read a rota somebody sent

**A cell you cannot read is a question, never a guess.** One wrong cell can hide a broken rule or invent one.

1. Keep the file out of the repository (`private/` is ignored by git; the repository is public). It may carry names; nothing with a name comes in.
2. Read it line by line into `{ "patterns": { "1": { "sun": …, "mon": … }, … } }`: a duty is `HH:MM-HH:MM`, a rest day `RD`, a cover week `SPARE` on all seven days.
   The week here starts on **Sunday**. Theirs may not: check, and move the Sunday to the right line if so.
3. **Check it against itself.** Add each line's Monday-to-Saturday hours and compare with the sheet's own totals, then the grand total. A mismatch is
   your misreading first, and their mistake second. Read those cells again.
4. **List every cell you could not read** and ask. Do not judge until you know.
   Ask too **which duties run the ticket office**, if there are not two identical earlies and two identical lates a day: the floor, the fit and the handovers depend on it.
5. Read it a second time without looking at the first, and compare.
6. `npm run judge -- <grid>`. If a rule fails, ask whether the rule is right as well: once, the outside author was right and our rule was wrong.
7. Report its good points first, then what it costs. Change nothing in it.
8. To keep it: the owner's word, then the `record` skill, with the author's own code or one ending `-EXT`. An improved version is a new design.
