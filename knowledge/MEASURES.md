# Measures: what each figure means, and where it misleads

Current figures come from `npm run judge`, never from a page. `npm run known` says whether they have moved.
**Figures in the history are as of their date.** Three changes make older ones useless beside today's: the cover-week Sunday (31 October),
the Saturday office to 22:30 (6 November), and the league's weights (31 October, 3 and 8 November).

## 1. What tells you a rota can be run

| Figure | How it is counted | Watch for |
|---|---|---|
| **Rest between shifts** | The fewest hours between any two shifts, line 26 into line 1 included. The limit is 12 | A 16:00 finish before a 06:20 start is 14h 20m, so any early to 16:00 caps the figure there |
| **Contract** | Every Monday-to-Saturday minute, exactly. Sunday never counts | Test it in minutes. A tick is not a check: one sheet said "exactly" over a rota an hour out |
| **Days in a row** | Two readings: on the fixed duties, and **at worst**, with the cover week's four duties and its Sunday placed as badly as they can be. The limit, 13, is on the worst. **The owner's aim is far lower: ideally not even seven** | **Always quote both**: "5, up to 10". The fixed figure alone hides the bad case |
| **Contracted days a year** | (Mon–Sat duties + 4 a cover week) ÷ lines × 365 ÷ 7 | A shorter shift means more of them, and more days |

**`npm run judge` is the only command that checks these.** `candidates.mjs` prints `hard=0` for a rota with 6h 25m of rest and for one an
hour short of its contract; the league ranks illegal rotas happily; `npm run selfcheck` checks the tools, not your rota.

## 2. What it is like to work

| Figure | How it is counted | Watch for |
|---|---|---|
| **Full weekends off** | A Saturday and the Sunday after it, both off. A cover week does not count as off | 7 in 26 weeks is 14 a year; today's 4 in 20 is 10. **Different lengths are compared a year each** |
| **Longest wait** | Weeks between one full weekend and the next | "One in four" is an average and can hide a wait of seven |
| **Single rest days** | A day off with work either side, one beside a cover week included | 4 in 26 weeks is 8 a year. Outside counts often leave out the ones beside cover weeks |
| **Weeks on one shift time** | Monday to Friday all one time, **and** every duty that week early, or every one late | In the solver, `ONE_MIN` counts Monday to Friday only once mixed weeks are allowed: its 15 was the sheet's 13 |
| **Weeks mixing earlies and lates** | Any week with both. An early starts before 11:00 | |
| **Closing week** | Three or more of the five weekdays finish at 23:00 or later | An older reading, "its most common duty is the close", can tie. The solver's `CLOSE_APART=2` is stricter than both |
| **Closing weeks in a row** | Cover weeks aside; a cover week breaks a run | None in a row is not the same as few closes: Middle Ground still has 10 in some 21 days, Level Crossing 7 |
| **Longest block of earlies or lates** | In weeks, fixed and up to | |
| **Changes between earlies and lates** | A year each, and how many come without two rest days between. Cover weeks aside | V6 has 18 a year, all with two or more. Most designs have 4 to 6: fewer changes, longer runs |
| **Change of start** | How far the start moves from one week to the next, on average, cover weeks skipped | Low is not simply good. At its limit it is months of mornings, which the owner called "a bit excessive and would be unpopular". **It pulls against closing weeks apart** |
| **Late finishes** | Finishes at 23:00 or later, a year each. 42 is the least three closers can give, so it is no achievement | The figure that does differ is finishes at **22:00 or later**: 94 a year on most designs, 78 today. The rules alone would give 74. The rest is two floor lates finishing with the ticket office |
| **Long shifts** | Over 8h 30m | **Say which: earlies only, or every shift.** Short Run has 20 and about 26, today none and 31. Its closers are the long ones |
| **Heaviest and lightest week** | Monday to Saturday hours, working weeks only | No rule sets either. With the Sunday in, the order of two designs can change |
| **Shift times** | How many different ones, and how many Mon–Sat are today's | "Today's time" may be worked on another day today. **It counts times, not shifts**: Home Grown has 10 of 12 times, and 72 of its 89 shifts |

## 3. Leave

Walk from every possible first day: a Monday-to-Saturday duty costs a day of leave, a rest day and a Sunday cost nothing, a cover week
costs four at most.

- **"14 days buys 30"** is the best stretch in the rotation, from one or two first days in the whole 26 weeks. The average is about 23.
- **It assumes the rostered Sundays inside it are given up.** Say so. A day of leave saved is paid for in Sunday overtime.
- **"Four weeks off costs 14"** is a different question, for Sunday-to-Saturday weeks. Counted from a Wednesday it is 14 on every
  link, so say which. A design can do one and not the other.
- Only the rest days matter. New shift times cannot change leave.

## 4. Fatigue

Advice from the ORR's and the rail industry's guidance. **Never pass or fail, and no warning is not approval.** Every figure has two readings,
fixed and at worst.

| Warning | Is really asking | What sets it off here |
|---|---|---|
| **More than 13 shifts without a 48-hour break** (FF11) | Shifts between **two rest days together** | Single rest days do not count as a break. The number 13 is a coincidence: it is not the 13-day limit |
| **More than four early shifts in a row** (FF15) | Starts **before 07:00**, not "earlies" | A 07:00 or 07:15 in the middle breaks it |
| **Fewer than two rest days after a block of earlies** (FF8b) | A run of 06:20s needs two days after it | A single rest day after one |
| **Backward rotation** (FF17) | More moves to an earlier start than to a later one | |
| **Start moves more than two hours in a run** (FF19) | Day to day inside a working block | An 11:15 late among 14:00s; a 09:00 Sunday before an early Monday |
| **More than seven 8-hour shifts in a row** (MRSF) | Shifts of eight hours **or more** | V6 at worst: ten |
| **More than 55 hours in any seven days** | A rolling seven days | Working the Friday **and** Saturday before a cover week, or the three days straight after one. A cover week's Sunday to Thursday is 40 hours, which leaves 15 for two days. Ease both ends of every cover week and there is none in any placement tested |

- **"Up to" is not a ceiling.** The 55-hour figure takes cover duties at 8 hours; longer ones add more.
- **What was tested:** a cover week's four duties together, wherever they fall Monday to Saturday, at 8h and again at 8h 45m, with its Sunday worked. For the 55-hour
  week, every way of placing the four was tried as well.
- Say **"in any cover-week placement tested"**, not "never".
- Compare two designs with `factors-like.mjs`, factor by factor. Both at "none" can still be far apart, and polishing pushes figures to their threshold.
- The app's own page read the 55-hour row differently. Do not put its figure beside one from here.

## 5. Fit to the trains

Each hour's share of the day's carriages against its share of the cover, the ticket office left out except while one of them is helping on the floor; the gaps squared and added. **0 is
exact, lower is closer.** Today: 52.0 weekday, 65.9 Saturday, 70.2 Sunday (71.7 in older pages).

- **It is about shape, not numbers.** An extra person at a quiet hour makes it worse, though nobody is worse off.
- It is squared: half the score is not half as far off. Within 5% of each other is "about the same".
- **It is by the hour, and an hour can hide a quarter of one.** 07:00–15:30 fitted best (33.8, against 40.0 for 07:30–16:00), but
  left three on the floor at 15:30, one of the busiest quarters of the day, before the closers came. V6 has the other. Look at the floor before taking the best fit.
- It is evidence, not a target. Posts set the staffing; trains only say where extra people do most good.
- **Never pad a shorter link by repeating lines to compare it.** That once made today's link look better than three designs that beat it.
- The search's fit, the sheet's fit and fits from before 6 November are three different scales.

## 6. The league

Each measure scored 0 to 100 from the worst design present to the best, weighted, and added up. `npm run league`.

| Group | Share | | Group | Share |
|---|---|---|---|---|
| Rest and weekends | 24% | | Fit to the trains | 13% |
| Closing weeks and switches | 18% | | Shift times, closer, heaviest week | 14% |
| Earlies, lates and steadiness | 18% | | Leave | 12% |

- **It is advice. The winner of the vote is last of the 18** on every weighting kept.
- **It does not check a rota is legal, and it leaves fatigue out.** A swap that added two warnings once raised the score.
- **A score means nothing outside its own table.** One design joining or leaving moves every other. Never quote one from the history.
- **A point apart is no difference.** The bands on the right are the honest reading.
- **Say which league.** `npm run league` has today's link inside the ranges, and puts Level Crossing first. Plain `node tools/league.mjs` does
  not, and puts Clockface first.
- It cannot see everything: it once put first a design whose earlies left just as its closers arrived.
- `EXTRA="Name=grid.json;Other=grid2.json" npm run league` scores a rota beside the others. `OBJ=league` in the solver uses the **old** weights.

## 7. Pay, when somebody asks

The contract is the same everywhere, so only premium and overtime move: Saturday hours are paid a quarter more, and a Sunday is overtime on
top. More pay means more weekends worked, so it is never marked as a gain. Round it, and always say what it is: **gross premium and overtime for a year, with a full share of
Sundays, on the fixed duties, swaps left out**; basic pay does not change. Against today, in November: **Balanced V6 about £200 less, Level Crossing £210, Middle Ground £340**. (The £250 in older pages was for designs since gone.) The workings are in `record/links-26/HISTORY.md` at lines 2207 to 2219, the shortlist's figures at
7635. Check the rate is still right.

## 8. Words that turned out false

Each of these was printed once.

| Written | True |
|---|---|
| "No 55-hour week" | In any placement tested |
| "The longest rest, 14h 35m" | It was the **shortest** |
| "Closest fit overall" | Depends how the three days are added. Say which |
| "Better on everything the sheets compare" | The sheets did not compare long earlies |
| "Next Step is Even Step with three shifts moved" | In the table. 60 of 182 days differ for the people working it |
| "No two 06:20 weeks together" on Middle Ground | Only if one mixed week is called a 07:00 week |
| "Five single rest days is the floor" | Sixteen searches agreed. The solver found four |
| "Every floor is the parent's own" | One was looser. Read them back |
