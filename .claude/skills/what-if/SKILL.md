---
name: what-if
description: Answer "what would happen if…" about a link - more or fewer people on a day, another shift time, a different number of cover weeks, better weekends, fewer closes. Use for any question about the effect or cost of a change that nobody has asked to adopt yet.
---
# What if

1. **Say the question back** in one line, with how you read anything loose in it.
2. **Has it been answered?** `knowledge/TRIED.md` sections 3 and 4, then `grep` in `record/digest/`.
3. **Does it break a ruling?** `knowledge/RULINGS.md` sections 1 and 2. Still answer, and say which ruling it would need changed.
4. **Do the arithmetic**: `knowledge/METHOD.md` section 2. Many questions end here, in a minute, with a proof.
5. **If it needs a rota,** hold everything not asked about at the design's own figures and change one thing. Work in a scratch folder, not in `links/`.
   For the chosen link start from the BALANCED V6 line in `tools/exact-rota.py`'s header.
   If the question changes a rule or the staffing, copy the link's folder, change that copy's `link.json`, and run with `LINK=<copy>`; delete it after.
6. `npm run judge -- "<the design>" <the new rota>`, side by side.
7. **Answer:** yes, no or not found in the time; what it gives; what it costs and who pays; how sure you are.
8. Write it up in `private/` (git ignores it; the repository is public) with its grid, and **send the owner both**. Only on their word does it get a line in
   `TRIED.md` section 3 or 4. What was proved impossible in general, giving away no idea, can go in straight away.

A what-if is not a proposal. It gets no name or code, and is not shown to colleagues.
