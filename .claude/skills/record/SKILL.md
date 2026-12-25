---
name: record
description: Write down a ruling, a finished search, a new design or a retired one, so the next session has it. Use before ending any session that decided, tried, made or dropped something.
---
# Write it down

| What happened | Where it goes |
|---|---|
| The owner decided something | `knowledge/RULINGS.md`: date, ruling, **their words**, and the source `session`. If it replaces one, move the old one to section 7 |
| A rule or a number in it changed | `links/<link>/link.json`, that link's `RULES.md` and `RULINGS.md` in one commit |
| Something was tried **that nobody has been shown** | `private/`, and a copy to the owner. The rest of this table waits for their word: the repository is public |
| Something was tried | `knowledge/TRIED.md`: section 3 if proved, section 4 if only not found, with how long you looked |
| A design was made | `npm run keep -- <rota> "<Name>" <CODE>`, then the row it prints, in section 1 |
| A design goes, on the owner's word | Its row to section 2 with the reason given, or "reason not given"; its code and name to the link's `retired.json`. Keep its grid if another was laid from it |
| A figure turned out to mislead | `knowledge/MEASURES.md` |
| We learnt where a fact comes from | `knowledge/SOURCES.md` |
| Where things stand has changed | `START_HERE.md`, and its date |
| Something was settled, sent out or started | An entry in `CHANGES.md` with the next version number (up by 0.01) and the date. Its first lines say how |

Then `npm test`. Write what happened, not what you hope. **"Reason not given" is a good entry**; a made-up reason is the worst one, because it will be believed.
Never a colleague's name beside a line, leave or pay.
