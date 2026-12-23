# Method: from "we need a link" to a sheet somebody can judge

**Read `TRIED.md` first.** It is the difference between ten minutes and a day.

The one idea everything rests on: **a link is two separate things.**

| | What it is | What it decides | What cannot change it |
|---|---|---|---|
| **The duty table** | Which shift times are worked on each day | Staffing, handovers, fit to the trains, long shifts, late finishes, contract, days a year | Moving weeks about |
| **The rota** | Which line works which of them | Weekends, runs of days, rest, leave, fatigue, closing weeks, weeks on one shift time | Nothing in it can alter a day's staffing |

Inside the rota there are two layers again. **The rest days** settle weekends, single rest days, runs of days and what leave
buys. **The times laid on them** settle closing weeks, one-time weeks and change of start. So settle things in that order, and
when something is wrong, first ask which layer it lives in. Reordering has fixed more than new shift times ever did.

## 1. A session, start to finish

1. `npm run known`. If a figure has moved, stop and find out why. Nothing measured today can be put beside older figures.
2. Read the question back in one line. If it has room in it, say how you read it, "so it can be overruled".
3. Look in `TRIED.md` sections 3 and 4.
4. **Do the arithmetic before you search** (section 2). It answers about half of all questions in a minute.
5. Search (sections 3 to 5), starting from something that already works.
6. `npm run judge -- <rota>`, and beside the design it must beat: `npm run judge -- <rota> "Level Crossing" today`.
7. `node tools/factors-like.mjs <its parent> <rota>` for every fatigue figure, not only the count of warnings.
8. Answer: yes or no first, then what it gives, then what it costs. Offer; do not decide.
9. Write back: `TRIED.md` for the idea, `RULINGS.md` for anything the owner decided. Then commit.

**When asked "is it possible?" there are three answers, and they are not the same:** proved impossible (the solver said
INFEASIBLE, or the arithmetic does not add up), found, or **not found in the time I gave it**. Never let the third sound like the first: a
worst leave stretch of 20 days was "not found" in twenty minutes, then found in ten from a rota that already met the rest.

## 2. The arithmetic, for 26 lines and for any other length

`cover` is the number of cover weeks. 26 lines with 5 cover is the worked example.

| Question | Sum | 26 lines |
|---|---|---|
| Minutes the link must pay, Mon–Sat, exactly | working lines × 2,100 | 21 × 2,100 = **44,100** |
| Most Mon–Sat duties under the days ceiling | the most `n` with (n + 4 × cover) ÷ lines × 365 ÷ 7 ≤ 219 | **89** (218.6 days) |
| Average length they must then have | minutes ÷ duties | **8h 16m** |
| Full weekends off, at most | working lines − Saturday duties | 21 − 14 = **7** |
| Late finishes a year each, at least | closers a day × 7 ÷ lines × 52 | 3 × 7 ÷ 26 × 52 = **42** |
| How the week splits | 5 × weekday + Saturday = minutes | 5 × 7,440 + 6,900 |

What follows from it, every time:

- **Long shifts can be moved, not removed**, nor cut into more and shorter ones: the days ceiling allows no more duties. A shorter closer makes an early
  or a floor late longer. Ask who should carry it. A cap on length near the average leaves little
  room: nothing over 8h 30m on any day can be done, and Middle Ground, Grand Tour and Fair Share do it.
- **A shorter shift is paid for in the same week**, best on the same day. One 13:45 instead of an 8h 30m early costs a late 65 minutes.
- **Five minutes off every weekday puts 25 on the Saturday.** With nothing over 8h 30m and **two** 13:45s a weekday, a weekday can
  pay at most 7,400 (with one, 7,465).
- **One more duty a week is about two more days a year for everybody.** At 89 there is no room.
- **More trains cannot be met by packing the same lines tighter.** Every extra duty comes out of a rest day. The link has to grow, which means
  more people. That is an argument to take into the room.
- **A later closer costs 15 minutes a closer a day.** 15:45 to 16:00 is 270 minutes a week somebody must work.
- **A shift time worked on a weekday early can only serve a Sunday if it starts at 07:15 or later.** 07:15–15:45 is the one that does.

**At another length** set `links/<name>/link.json` first; every tool reads it. `links/_example-28` is a working example.

## 3. A duty table

`final-table.mjs` tries every table for one kind of day. This made the table in the walk-through below, in half a minute:

```
cd tools; mkdir -p /tmp/w
env TODAY=1 AT22_STRICT=1 MID_END_MAX=1350 HI=510 NEWPEN=1 CLS=weekday WK_CLOSER=15:45-23:55 CLOSERS_MAX=3 FIXED_FREE=1 \
    REQUIRE='06:20-13:45' TOTAL=7440 ANNEAL=1 OUT=/tmp/w/wk.json node final-table.mjs
env TODAY=1 AT22_STRICT=1 MID_END_MAX=1350 HI=510 NEWPEN=1 CLS=sat FIXED_FREE=1 TOTAL=6900 \
    POOL_ONLY=06:20-14:20,06:20-14:50,07:15-15:45,08:00-16:30,13:30-21:00,14:00-22:30,14:30-22:30,15:45-23:55 OUT=/tmp/w/sat.json node final-table.mjs
env TODAY=1 AT22_STRICT=1 SUN_PLAN=1 HI=540 CLS=sun MAX_TURNS=6 ANNEAL=1 OUT=/tmp/w/sun.json node final-table.mjs
node assemble-table.mjs /tmp/w/table.json /tmp/w/wk.json /tmp/w/sat.json /tmp/w/sun.json
```

| Switch | Means |
|---|---|
| `TOTAL` | minutes the day pays. **The split is a choice**: try several, holding 5 × weekday + Saturday |
| `HI` / `LO` | longest and shortest duty, in minutes: 510 is 8h 30m, 540 is 9h. **A choice in one brief, not a rule** |
| `AT22_STRICT=1` | somebody finishing at 22:00 is not on at 22:00. **Always set it** |
| `SUN_PLAN=1` | the Sunday ticket office as RULES.md has it. **Always set it on a Sunday**: without it the search uses the old one |
| `CLOSERS_MAX=3 MID_END_MAX=1350` | only three finish after 22:30. Without it people are put late who need not be |
| `TODAY=1 NEWPEN=n` | prefer today's times: `n` is the price of each new one, in points of fit |
| `REQUIRE`, `REQUIRE_N`, `REQUIRE_MAX` | a shift that must be there, and how many |
| `POOL_ONLY`, `KNOWN` | only these times; or these are free and others cost |
| `EARLY_HANDOVER=1` | no early leaves just as the 15:45 closers arrive. The preference that deleted Set Fair |
| `ANNEAL=1` | a quick estimate. It once said "none" where one existed, so prove what you quote without it |

The whole list is `final-table.mjs`'s header. **Quote the judge's fit, never the search's:** they differ by a point or so.

Changing one shift in a design that works: keep that day's total the same, and take the time back from **one** duty, not two.

## 4. A rota, from a rota that works

`exact-rota.py` states the whole problem to a solver. It is quick when it starts from something, and useless when it does not:
asked for everything from nothing it found nothing in twenty minutes. Continuing from the table above, both steps take seconds:

```
F="LV_BEST=28 LV_FOUR=15 LV_WORST=20 FF11_FIXED=9 FF11_WORST=12 ISO=4 GAP=5 BLOCK=5 HEAVY=2550 LIGHT=1470 REST=860 H7=3100"
G=../links/cea-26/designs/proposals/Clockface-CF-26-T5.json
env $F SKELETON=$G FAMILY=1 CLOSE_APART=2 OBJ=one WORKERS=4 python3 exact-rota.py /tmp/w/table.json /tmp/w/r1.json 60
env $F SKELETON=$G FAMILY=1 CLOSE_APART=2 HINT=/tmp/w/r1.json ONE_MIN=17 OBJ=step WORKERS=4 python3 exact-rota.py /tmp/w/table.json /tmp/w/r2.json 60
node judge.mjs /tmp/w/r1.json /tmp/w/r2.json "Clockface" "Level Crossing"
```

That is a legal rota that meets all nine staffing rules and all four aims, from nothing, in about a minute. (Run on 22 December 2026:
the first keeps 20 weeks on one shift time, the second trades three of them for a gentler change of start.)

| Switch | Means |
|---|---|
| `SKELETON=<grid>` | keep that grid's rest days. `FAMILY=1` keeps its early and late weeks too. `SKELETON_FREE=9,2` frees those lines |
| `HINT=<grid>` | start here. **It must already meet every floor you set** |
| `FIX=<grid>` | check this grid against the floors. OPTIMAL means every one holds; INFEASIBLE means one does not |
| `NEAR=<grid> NEAR_CAP=<n>` | the fewest cells moved, among layouts at least that good |
| `OBJ=` | what to climb: `one` weeks on one time · `step` change of start · `gentle` spreads alike weeks · `heavy` · `four` · `best` · `rest` · `iso` single rest days |
| `ONE_MIN` `ISO` `GAP` `WEEKENDS` `REST` `HEAVY` `LIGHT` `H7` `H55` `BLOCK` | the floors and ceilings, minutes where they are times. `H55=3300` is "no 55-hour week, wherever a cover week falls" |
| `LV_BEST` `LV_WORST` `LV_FOUR` `BEST_LEN` | leave. `BEST_LEN=30` when asking about 30 days: it prices 29 unless told |
| `CLOSE_APART=2` | no weekday closer at all in two neighbouring weeks |
| `MIXED=n BF= BW=` | allow n weeks of both earlies and lates. Set `BLOCK` wide with it |
| `DUTIES_MIN` `DUTIES_MAX` `COVER_EDGE` | needed for Balanced V6, which has weeks of three and six |

**Take a design's duty table with `node table-of.mjs "<Name>" <out.json>`,** not from `results/`: some saved ones still shut the Saturday office at 22:00.

**The rules of searching, each learnt the slow way:**

1. **Climb, do not demand.** Asking outright for 17 one-time weeks from a rota with 16 found nothing in ten minutes on every try.
   Asking for the *most* found 17 on every try.
2. **One thing at a time.** Reach the hard thing first, then hold it and win back what it cost: `HINT` each run from the last.
3. **Hold everything you are not asking about.** Leave `LIGHT` out and the change of start improves by emptying somebody's week.
4. **Ask the smaller question first.** `rest-days.py` and `leave-layouts.py` settle the rest days alone. What they rule out is out.
5. **To see what blocks you**, drop a floor and climb it: `REST=0 REST_TO=860 OBJ=rest` names the rest that is forced. Then free
   only those lines.
6. **To prove the most you can have**, ask for one more until it says INFEASIBLE.
7. **Keep the grid, not the command.** Two runs of one command can return different rotas.

**Which rest days to start from:**

| You want | Start from |
|---|---|
| Fewest single rest days (4), weekends evenly spread | Clockface, or Short Working |
| 30 days off for 14 days' leave | Grand Tour, Middle Ground. It costs single rest days: 5 or 6, not 4 |
| …and no 55-hour week in any cover-week placement tested | Level Crossing (Short Openers' rest days), Balanced V10 |
| …and four weeks off for 13 days' leave | Balanced V8, V10. The day saved is paid for in Sundays |
| To change the chosen link | Balanced V6 itself: its own line of switches is in `exact-rota.py`'s header under BALANCED V6 |

## 5. Jobs that come up again

- **Closing weeks apart, nothing else changed.** The parent's rest days and early and late weeks, every floor at the parent's own
  figure, `CLOSE_APART=2 OBJ=gentle GENTLE_STARTS=15:45 GENTLE_SHARED=0`; then again with `NEAR=` and `NEAR_CAP=` at the best it found.
  It made Balanced V10, Clockface and Short Working. The price: at most one week on one shift time, and 4 to 22 minutes more change of start.
- **One figure better, everything else held.** First try every swap of two cells on one day, in a short script over `judge`: about a
  thousand, in seconds, and the day's staffing cannot move. If none will do, ask the solver for the fewest cells: every floor at the design's own
  figure, the wanted one a step higher, `HINT=` and `NEAR=` its grid, `OBJ=iso NEAR_CAP=<its single rest days>`. OPTIMAL proves the count.
- **New shift times on rest days you like.** Make several tables (section 3) and lay each with `SKELETON= FAMILY=1`: seconds each, and **not every table will go**.
  `OBJ=one` first, then `OBJ=step`. Keep the grid of the one you choose: the same command may not give it again.
- **Moving a cover week** moves that line's whole seven days, and its neighbours' rest. On one 24-line repair it was 22 of the 34 cells changed.
- **A rota somebody sends in.** Read it cell by cell and change nothing. Check each week's hours against its own total column.
  **A cell you cannot read is a question, never a guess.** **Ask its author which duties run the ticket
  office** if no two are alike: the tools assume the plan's, and once showed nobody on the floor because of it (`NAMED_OFFICE` in
  `tools/report-data.mjs` holds the answer). Judge it as it stands, give its good points first, then what it costs. Its code
  keeps the author's, or ends `-EXT`, and nothing about it says it was searched for. Improve it as a **new** design.
- **"What would it take to make this legal?"** `tools/exact/fewest.py` finds the fewest changes, `prove.py` proves it, `tiebreak.py` picks
  the best to work. **Its 55-hour rule is older than the ruling of 31 October** (a cover week's Sunday is on top), so judge what it finds. **The fewest changes can make a poor rota**: set the fit you need first, and put weekends first in the tie-break.
- **"Can it be better?"** Answer figure by figure: which are proved the best, which are only the best found, and for how long you looked.
- **"What if we had two more people on a Saturday?"** Arithmetic first. It costs weekends one for one, then minutes. Then change
  `heads`, `earlies` and `least` in a copy of the link's folder, not in the link itself.
- **Another length.** Copy `links/_example-28`, change its settings, search from nothing with loose floors (`tools/test/solvers.py` has the
  line that works at 28), then tighten.
- **A design goes.** On the owner's word only. First find what was laid from it (`TRIED.md`, "Lives on in"), keep that grid, move its
  row to section 2 with the reason, put its name and code in the link's `retired.json`, and never give its code to anything else.

## 6. Keeping one, and making the sheet

1. `npm run keep -- <rota> "<Name>" <CODE> [folder]`. A railway name, two short words, no hyphen. It refuses a rota that breaks a hard limit
   and a name or code already used. It prints the row `TRIED.md` needs.
2. `npm run league` to see where it falls. Every score can move when one joins.
3. A sheet for a what-if: `npm run draft`. For a design that is kept: `links/cea-26/sheets/supplied.mjs`, one entry in `links/cea-26/sheets/regenerate.mjs`, then
   `npm run sheets:check`. **Look at every page as a picture** before you call it finished.
4. Sentences are where the faults are. In almost every review of this work the figures were right and the words were wrong. Any "only", "most",
   "fewest" or "none" is a claim: check it against every other design, and again when one joins or leaves.
   **Claim an edge or a cost only where a design beats or trails every other beside it by more than 5%.** Nearer than that is "about the same".
5. **A presentation:** `npm run deck -- "<Name>"` makes both, one for colleagues and one for managers, every figure counted from the rota. Look at
   every slide as a picture and read it aloud: a true sentence can still be the wrong one to lead with. What is settled about the link, and
   what happens next, is `links/cea-26/presentations/words.json`; change it there as things are decided.
6. **A choice between designs:** `npm run compare -- "A" "B"` puts two to four beside today's link on one page, and `npm run means -- "A" "B"` says what each
   would mean for the six kinds of colleague in `PEOPLE.md`. A new measure is one line in `links/cea-26/sheets/side-by-side.mjs`.
7. The app gets one small file, copied in by hand: `npm run handover -- "<Name>" <first Sunday>`.
