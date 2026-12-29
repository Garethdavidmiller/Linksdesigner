# The rules — a 6-line bilingual link

**Set on 27 November 2026, by the owner.** Every 6-line option for the bilingual link is judged against this one list,
and `tooling/check.mjs` checks each option against it; `tooling/rules.mjs` is the same rules as arithmetic, and each
rule there names its number here. The station's hours and the fatigue assessment are the ones the CEA link uses
(`../cea-26/RULES.md`), so where a rule below borrows one it says so.

## Facts the rules start from

- **The bilingual contract is being phased out.** No new ones are added, and bilingual cover is not needed at all times.
- **It must still work as a link until then**, so R5 and R7 stay (owner, 25 December 2026: "Leave the cover rules … the roster needs to be in place
  like a functioning link, even if it is likely being phased out in the long run").
- **Today's link is 8 lines** (`bilingualRoster` in `roster-cycle-data.js`): 6 with fixed duties and 2 cover weeks. Its
  duties start at 07:00 or later and finish before the close, except Saturday's 14:25–23:55 and Sunday's 15:25–23:25.
- **A weekend is a line's Saturday and the next line's Sunday**, because the roster week starts on a Sunday. It is off
  only when both are rest days, as on the CEA sheets. One that touches a cover week, by its Saturday or its Sunday, depends
  on what that week is given; but if the day outside the cover week is worked, the weekend counts as one day worked. (Until 25 December 2026 a cover week's Sunday counted as off. Owner: "Cea way".)

## The rules every option keeps

| | Rule |
|---|---|
| R1 | **4 days and 35 hours, Monday to Saturday, on every line.** Not an average: every week. The owner's view is that losing this would be the biggest reason to reject anything new. A Sunday is rest-day working on top. |
| R2 | **6 lines: 5 with fixed duties and 1 cover week.** A cover week is four contracted duties, Monday to Saturday, placed by the roster clerk; its Sunday can be worked as overtime, and every worst case counts it as worked. |
| R3 | **The quarter-hour rule.** Every duty starts and finishes on :00, :15, :30 or :45, unless it opens the station (06:20, or 07:15 on a Sunday) or closes it (23:55, or 23:25 on a Sunday). A duty that opens or closes keeps the station's own times at both ends, as the CEAs' 06:20–14:20 does. |
| R4 | **Duty times.** A duty starts at 07:00 or later (the wildcards' openings at 06:20, W1, X1 and Y2). A weekday duty finishes by 23:30: bilingual duties do not close on a weekday. Saturday may close, at 23:55. A Sunday duty is 8 to 9 hours (`../cea-26/RULES.md`, S8) and finishes by the 23:25 close. |
| R5 | **Weekends.** Each person works 1 Saturday in 2, as today, and 1 Sunday in 3: two bilingual colleagues on every Sunday, as today, one early and one late. With 6 people that is more Sundays each than today's 1 in 4, and the owner chose it over 1 in 6. |
| R6 | **Fatigue.** No fatigue risk factor present in the app's assessment (`link-designer-fatigue.js`, the CEA link's). At least 12 hours between duties, and no more than 13 days worked in a row in the worst case. |
| R7 | **Cover through the day.** Every day from Monday to Saturday has an early and a bilingual colleague until at least 23:30, as today. Monday to Friday each has 3 or 4 on, not counting cover. |
| R8 | **One of the six lines starts at 07:00 every day, Monday to Saturday**, as today, in every design after the November three (owner, 28 December 2026: "One out of the six lines. Yes"). Option A was set without this rule and has no 07:00 start on a Friday. |

## The CEA link's aims, followed here too

Owner, 28 December 2026: "We should be following similar rules to cea links like as many weekends off as possible", and "Follow the other cea rules apart
from train fit". As on the CEA link (`../cea-26/RULES.md`), an aim shapes a design and never rules one out. `tooling/check.mjs` says which each design misses.

| | Aim | On six lines |
|---|---|---|
| G1 | **As many full weekends off as the Saturdays allow** | Working lines less Saturday duties: 5 less 3 (R5) is **2 in six weeks, about 17 a year** |
| G2 | **28 days off in a row for 14 days' leave.** It takes the place of the CEA link's 30 days for 14 (owner: "a different form … as there are only 6 weeks on the roster") | **14 is the fewest there can be.** Six weeks hold 24 days at work, and the 14 days left outside the break hold at most 10 of them (four in the one whole week, and at most six in the two part weeks), so the other 28 cost at least 14 |
| G3 | **No two closing weeks in a row.** A closing week has three or more weekday finishes at 23:00 or later | |
| G4 | **Two rest days or more at every change between earlies and lates** | |
| G5 | **No more shift times than today** | Today has 10 |

The CEA link's hard limits are in R1 and R6 already, its Sunday length in R4, and its 219 days a year is met by R1 (208.6). Its other wishes stand too: weeks
on one shift time, few shift times, no long run of one kind of week, shorter earlies. **A 06:20 start is neither a gain nor a cost on a sheet**, and a small gain in a league, as there.
Its numbers on duty, its ticket office and its fit to the trains do not apply: bilingual colleagues are extra to that link.

**Options C, D and E and Wildcards 3 and 4 meet all of G1 to G5.** Option A misses G1 and G4; Option B and the Wildcard miss G3; Wildcard 2 misses G2, by one day.

## What each option is for

| | Rule |
|---|---|
| A1 | **Option A stays as close to today as it can.** Today's lines 2 and 4 are kept unchanged, and the rest are built from today's duties. |
| B1 | **Option B gives whole weekends off without losing weekend work.** The same Saturdays and Sundays as Option A, the working ones paired into two weekends of both days. |
| B2 | **Option B has a 07:00 start every day, Monday to Saturday**, as today has. |
| C1 | **Option C gives whole weekends off and fewer single rest days, and keeps some breaks of three days or more.** It is held to R1 to R8 (28 December 2026). |
| D1 | **Options D and E are Option C's idea with no single rest days** (owner, 29 December 2026: "Can you improve on option c based on what you know now? Try every option"). Each keeps R1 to R8, and gives up one of Option C's two breaks of three days or more in six weeks. |
| D2 | **They differ in what comes with it.** Option D nearly halves the change of start time from week to week and has no week mixing earlies and lates. Option E has shorter runs of early or late weeks and fewer long earlies, for one mixed week in six and start times that move as far as Option C's. |
| W1 | **The wildcard is Option B with every 07:00 start opening the station at 06:20 instead**, each duty its length kept. |
| W2 | **As the incentive for the earlier starts, each Sunday is an hour longer**: 9 hours instead of 8. |
| W3 | **The wildcard keeps every rule too.** Option B is accepted only when its wildcard does, so the two are a matched pair. |
| X1 | **Wildcard 2 has one 06:20 start every day, Monday to Saturday, in place of the 07:00 start** (R8). |
| X2 | **As the incentive for the earlier starts, each Sunday is 9 hours**, as in the Wildcard (W2). It has 1 Sunday in 3 (R5): its first draft had 1 in 2, which the owner found too many. |
| X3 | **It is held to every other rule here.** It is not made from Option B, so W1 to W3 do not apply to it. |
| Y1 | **Wildcards 3 and 4 keep the weekend work together**: two weekends in six weeks worked both days, as in the Wildcard, where Wildcard 2 has one (owner, 29 December 2026: "Try and make a version of wildcard 2 but with the weekend work together"). |
| Y2 | **They keep Wildcard 2's one 06:20 start every day and its 9-hour Sundays** (X1, X2), and every other rule here. |
| Y3 | **They differ in what they give up.** Wildcard 3 has no single rest days, but start times move further from week to week. Wildcard 4 keeps those changes small, for one single rest day in six weeks and no break of three days. |

## What the numbers count

- **Weekend extra pay**, in hours of basic pay: a rostered Saturday's hours sit inside the 35 and are paid a quarter more;
  a Sunday is rest-day working at time and a half on top. So one Sunday hour is worth six Saturday hours.
- **Per year** means for one person: a figure for the rotation times 52 weeks over its number of lines, rounded.
- **Duty times not on today's roster** count each distinct time once, whichever day it falls on.

## The search

`tooling/search.mjs` looks for options inside these rules and prefers, in this order of weight: fewer duty times not
on today's roster, fewer distinct times, no lone rest day between two working days, steady weeks (no line mixing
earlies and lates more than four hours apart), more shifts' rest from the 13-shift limit, and Friday-to-Sunday breaks.
For Option A it also prefers cells equal to today's; for Option B, no more 07:00 starts than one a day.

**Option C was found another way (28 December 2026).** First every pattern of early, late and rest days inside the rules was gone
through, with at most one week mixing earlies and lates, before any times were chosen; the two answers that gave are in
`knowledge/TRIED.md`, section 3. Shift times were then fitted by trial. Last, with the late weeks left as they were, all 24,002 sets of
times for the three early weeks with exactly one 07:00 start a day were measured. Sixteen were not beaten by another. This one was
chosen for 14h 55m of rest and whole weeks at one start time; the smallest change of start time among the sixteen was 3h 15m
(Option C's is 3h 52m), with 13h 30m of rest and split-up weeks. Other times for the late weeks were not tried at that stage. The three
scripts that did this are not kept here; the owner has them.

**Wildcard 2 (28 December 2026)** was found the same way. The patterns were Option C's 2,951,726, with two Sundays in six weeks. Those with two
full weekends off, one weekend worked both days, a break of three days or more, at most one single rest day and no more than eleven late turns were fitted with shift times by trial, 78 of
them. The one that did best has no single rest day and no week mixing earlies and lates. On it 935,264 sets of times were measured: all with one 06:20
start a day, no more shifts over 8h 30m than today and, by group, no more than four early and seven Monday-to-Saturday times. This one has the fewest shifts
over 8h 30m of those with no shift over 9h 00m, the fewest late finishes and at least 14h 20m of rest, and then the smallest change of start time. What it gives up is
weeks on one shift time: it has none. Other patterns were not measured in full, so a slightly better one may exist. **Its first draft, `73dfbc19`, with three
Sundays in six weeks, had this name for part of a day**: the owner had it written over.

**Wildcards 3 and 4 (29 December 2026)** came from a fuller search, in three steps. First, every pattern of days on and off that keeps the rules and the weekend
work together: 5,363. Two of them have no single rest day and 24 have one. Second, every way of making each shift on those 26 an early or a late, about 3.1 million; those that
another beat were dropped, and 178 layouts could take shift times. Third, the times, from 8 to 9 hours: on the 14 layouts with no single rest day, every set of up to five different
Monday-to-Saturday times, and of six where each is 8h 30m, 8h 45m or 9h; on the other 164, every set of up to five of those three lengths. All with at least 14 hours of rest, no more shifts over
8h 30m than today, and Sundays at 08:00–17:00 and 14:25–23:25. That left 156 rotas with no single rest day and 772 with one, of which these two were shown to the owner, who kept both.
**Not tried:** patterns with two or more single rest days, or more shift times than that. The scripts are not kept here; the owner has them.

**Options D and E (29 December 2026)** came from the same kind of search, for the 07:00 start. First, every pattern of days on and off with two full weekends off in six weeks: 14,870 keep the day rules, and 88
of those have at most one single rest day. Second, every early or late layout of those 88 with at most one mixed week and two rest days at every change: 532. Third, on each layout, every set of up to four early and up to four late
Monday-to-Saturday times, of 8h to 9h and Saturday's 14:25–23:55, with at least 14 hours of rest, no more shifts over 8h 30m than today and Sundays at 08:00–16:00 and 15:25–23:25. Week orders that another
order of the same week matched or beat were dropped. About 3 billion rotas were laid and 105,779 kept, those that did best on each layout and those no other beat; all of them pass every rule. **None is as good as Option C on every count.** The nearest has a change of start time 11 minutes
smaller, and about 87 starts at 07:00 a year where Option C has 52. **Not tried:** two or more single rest days, more times than that, or fewer than two rest days at a change. The scripts are not kept here; the owner has them.

**Tried and set aside (27 November 2026):** both of Option B's working weekends in the daytime (`search.mjs B-daytime`).
It keeps every rule but R5's late Sunday, and leaves nobody bilingual after 16:00 on a Sunday and one colleague on each
weekday evening.
