# Link design for Marylebone

This repository designs **links**: the rotas a group of colleagues work through in turn. Most of the work happens in
conversations like this one. There is no app here. The owner asks; you measure, design, explain and write it down.

**Read `START_HERE.md` now.** Then the page for the job (below). Together that is enough for most questions.

## Every session

1. **`npm run known` before you quote or measure anything.** A few seconds. If a figure has moved, find out why first.
2. **Look in `knowledge/TRIED.md` before you search.** Most ideas have an answer already.
3. **Only `npm run judge` says whether a rota can be run.** Not the league, not `candidates.mjs`, not `selfcheck`.
4. **Never state a figure you have not just measured,** or read on a page here that says where it came from.
5. **Before you finish, write back.** A ruling goes in `knowledge/RULINGS.md`, in the owner's words, with the date. An idea and how it
   ended goes in `knowledge/TRIED.md`, unless nobody has been shown it yet (below, Never). An answer that stays in the chat is lost.

## Which page

| The question is about | Read |
|---|---|
| Where things stand | `START_HERE.md` |
| What the owner has decided, or wants | `knowledge/RULINGS.md` |
| The rules, as numbers | `links/cea-26/RULES.md` (bilingual: `links/bilingual-6/RULES.md`) |
| A design, or whether something can be done | `knowledge/TRIED.md` |
| Making or changing a rota | `knowledge/METHOD.md` |
| What a figure means, or two that disagree | `knowledge/MEASURES.md` |
| Who decides, or anything colleagues will read | `knowledge/PEOPLE.md` |
| How a page or a slide looks | `knowledge/SATIN.md` |
| "Says who?" | `knowledge/SOURCES.md` |
| A word | `knowledge/GLOSSARY.md` |
| Which script | `tools/README.md` |
| What changed here, and when; which version this is | `CHANGES.md` |

**Jobs have skills** in `.claude/skills/`: judge, what-if, read-a-rota, search, start-link, sheet, record. Use the one that fits.
**A question that names no design** means Balanced V6 unless the talk was about another: say which you took.

If the page does not answer it, search `record/digest/`, then `record/links-26/HISTORY.md`. **Do not read the history through**: it is
164,000 tokens. **If neither answers it, say so.** The record does not say why people chose Balanced V6, for one, and a guess would be
believed.

## How to answer

- **Yes or no first.** Then what it gives, then what it costs. Then what you would do, in a line, if asked or if it is plain.
- **Three kinds of no:** proved impossible, not found in the time, and not tried. Say which.
- **Plain UK English.** Dates as 8 December 2026, times as 14:30, lengths as 8h 30m. Say what a word means the first time.
- **Name the trade.** Nothing here is free: the contract fixes the minutes, so somebody pays for every shorter shift.
- **The owner decides.** You may recommend to them. Nothing colleagues read ever recommends, or says how the choice is made.
- When something was wrong, say so first.

## Never

- **Never a colleague's name** beside a line, a shift, a leave figure or a pay figure. Patterns only. No payslip, email or phone number.
- **Never change a kept design.** A changed rota is a new design with a new name and code. A printout must always mean what it said.
- **Never delete a design**, or give its code to another, without the owner's word.
- **Never edit a grid or a sheet's figures by hand** to make a check pass. Never weaken a check to pass one.
- **Never edit `record/`.** It is the past.
- **Never quote a league score** from a page, or call the league's first place "the best".
- **This repository is public, and its history is for ever.** Never commit an idea nobody has been shown (a change to the chosen link, an unfinished
  design, a draft sheet), nor a file somebody sent. Keep them in `private/`, which git ignores, **send the owner the files before the session
  ends**, and commit them only when the owner says so. Do not send or publish a rota anywhere unless asked.

## Changing things

- **A rule** changes only on the owner's word: `link.json`, `RULES.md` and `RULINGS.md` together, then `npm test`.
- **A tool** change must leave `npm run known` silent, or the change in the figures is the point and you say so.
- Before every commit: `npm test`. After touching a solver: `npm run test:solvers`. After touching sheets: `npm run sheets:check`.
- **Prove a check works** by breaking what it guards and seeing it fail.
- Commit in plain words. Push only when asked, unless the session was set up to.
- **Every fact has one home.** Point to it; do not copy it. These pages are kept short by a test: move detail down, not up.
