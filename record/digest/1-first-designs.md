# R1 — reader's notes on HISTORY.md lines 1 to 1573 (1 Oct to 30 Oct 2026, plus the opening correction notes)

Reading conventions. `[H:n]` = `record/links-26/HISTORY.md` line n. `[known]` = the current card in `links/cea-26/known.json`, read
22 Dec 2026, used only to say what a figure is NOW. "Leave a · b · c · d" = days off in a row bought by 14 days' leave at best,
on average, at worst · leave days four full weeks off cost. "Fit a · b · c" = weekday · Saturday · Sunday, lower is closer to the
trains. "Fixed" = the fixed duties only; "worst" = a cover week placed as badly as it can be.

**Four corrections apply to almost every figure below:**
- Worst-case days in a row written before 31 Oct are one too low on nearly every design: "5 (up to 6)" and "6 (up to 6)" both became "up to 7", because a cover week's four duties are Monday to Saturday and its Sunday is overtime on top [H:36-39]. At the same ruling "0 fatigue warnings, fixed and worst" became "0, up to 1" (the 55-hour week) on most designs [H:1862; known].
- Every fingerprint in my part has since changed: the Saturday office lates went from 22:00 to 22:30 on 6 Nov, then the hour was moved onto one floor late the same day [H:84-90]. Current: Second Edition `40715a41`, Short Run `247f3636`, Long Break `a57bfbcf`, Home Grown `021e6f03`, Closing Time `d6c56b87` [known].
- League scores here are on October weightings and on a pack of designs that has since changed many times; not one is comparable with a current score [H:41-60, H:92-122].
- "Shift times (new)" counts moved with the 6 Nov change (for instance Home Grown 12 (2) is 13 (3) now) [H:84-90; H:4931 section].

---

## 1. RULINGS

### In the opening correction notes (H:1-131), with later dates
- 1 Oct 2026 · The new link is 26 lines, not 24 · STANDS [H:30]. ("links-26" means 26 LINES, not the year [H:15].)
- 2 Nov, 8 Nov 2026 · The new link starts January 2027; the day is not set. "We don't now know exactly what day" · STANDS as of the notes; until 2 Nov it was called "the December 2026 link" [H:23-26].
- 8 Nov 2026 · The link is for everyone on the normal CEA contract; bilingual-contract staff keep their own links · STANDS [H:26-27].
- The nine "December 2026 rules" keep that name because they are the new timetable's · STANDS [H:27-28].
- 31 Oct 2026 · A cover week's four duties are Monday to Saturday; its Sunday is overtime on top · STANDS; put a day on most worst cases [H:36-39].
- 31 Oct 2026 · League reweighted: long earlies and the closing shift counted, fit by days, the 55-hour cover week in the worst case; the earlier weighting kept as the alternative (`OLD_READINGS=1`) · later reweighted again on 8 Nov for the design target [H:41-44, H:110-122].
- 3 Nov 2026 · Sunday duties taken out of the "familiar shift times" measure · STANDS (`FAM_SUNDAY=1` rebuilds the old scores) [H:46-48].
- 4 Nov 2026 · "Give all proposals individual names" → Quarter Past Relaid became Open Return, Fair Share's 30-day result Grand Tour, Same Again Tidy Well Kept [H:74-79].
- 4 Nov 2026 · The pack is deliberately vague about how the choice is made: "It is deliberately vague". S. Silva leads the change, as the RMT rep; nothing may give the impression that the developer is in charge. A rebuild adds nothing about who decides, votes or recommends · STANDS [H:124-131].
- 5 Nov 2026 · No recommendation: "Remove the marks". Shortlisted designs are presented evenly, A to Z, and the builders refuse a recommendation back · STANDS; it overrides every "recommended" in October's sections [H:61-65].
- 5 Nov 2026 · Colleague decks' last slide says "Tell S. Silva or your manager what worries you"; the union rep came off the sheets' and managers' decks' line; "Not yet seen by the roster office" stays [H:128-131].
- 5 Nov 2026 · In Step's presentations stay though it left the shortlist: "keep the other presentations in the pack, just not the shortlist" · CHANGED 8 Nov: the zip carries only the current three's decks [H:62, H:69-71, H:245-246].
- 6 Nov 2026 · Saturday office lates finish 22:30 (office shuts 22:10, 20 minutes to cash up); later that day the hour moved onto one floor late ("Yes") · STANDS [H:84-90].
- 6 Nov 2026 · "Permanently delete well kept, quarter past, the four second designs, quiet friday, little and often and same again" (nine designs) · STANDS [H:174, H:309, H:381, H:442, H:499, H:1173, H:1268]. The "four second designs" deleted were Second Nature, Second Wind, Second Sight, Second Gear; Second Look went on 8 Nov; Second Edition survives.
- 7 Nov 2026 · Names: "Needs a better name", then "Use railway names in future" (Safe Hands became Crossover). New pack names are railway names from then on · STANDS [H:95-97].
- 7 Nov 2026 · "Please cut both ways and fine tune from the links 26 pack" · STANDS [H:99-100, H:640].
- 7 Nov 2026 · The 24-line folder removed as no longer of use; `git checkout 924b9dbc -- docs/links-24` restores it (in the app's repository) · STANDS [H:15-16, H:30-34].
- 8 Nov 2026 · New design target: no two closing weeks side by side. Shortlist redrawn to Balanced V6, Level Crossing, Middle Ground · STANDS in the notes [H:67-72].
- 8 Nov 2026 · "Delete in step, even keel, open return, short openers and second look from the pack and repo" · STANDS [H:110-112].
- 9 Nov 2026 · "Discard those three and balanced v5 now please, very carefully" (Common Ground, Crossover, Even Step, Balanced V5) · STANDS [H:117-119].

### 1 to 5 Oct 2026
- 1 Oct · Asked: "double check that the 26 line link tooling is optimal" → rules broken on purpose, figures recounted, end-to-end run made [H:137].
- 1 Oct · A roster built "the same way as Familiar Nine", with every possibility tried → Second Nature. The name was Claude's, "chosen for a link built around the shift times people already work" · design later withdrawn (3 Nov) and deleted (6 Nov) [H:181-183].
- 2 Oct · "use the Familiar Nine and Right Away presentations as a basis" for the decks [H:242-243].
- 2 Oct · On the spread-weekends revision: "give it a different name and add it alongside Second Nature ... the same family" → Second Wind. A variant gets its own name; the original is not overwritten [H:331-332].
- 2 Oct · Restart the search "from a different angle", every rule plus one flexible aim: full weekends off four weeks apart or as spread as possible [H:387-388].
- 2 Oct · Fourteen on a Saturday KEPT, when eight weekends never more than four apart would have needed 13 · STANDS (it is F1) [H:389-390].
- 2 Oct · "turn start 111 into its own proposal sheet with its own name, but continue the search" → Second Sight [H:402-404].
- 2 Oct · "create sheets for both please with new names too" → Second Look, Second Gear [H:452].
- 2 Oct · "What if we said 217 was the maximum working days per year. Keep the rest of the rules. What is possible? Try every possibility." → an exploration, Quiet Friday; the ceiling itself stayed 219 [H:503-505, H:571].
- 2 Oct · "Friday is the quietest day" → if one weekday is short, it is Friday [H:516].
- 2 Oct · Asked for "a stronger roster than any we have done so far", back at 219 days → Second Edition [H:571].
- 2 Oct (put on record, not decided) · Letting the clerk's worst case reach 7 days in a row would allow 3 single rest days: "that trade is the owner's and was not taken" · OVERTAKEN in part: since the 31 Oct ruling the worst case reads 7 on nearly every design anyway, by a change of counting, not of layout [H:595-597; H:36-39].
- 3 Oct · "only keep the shortlist's presentations, delete the rest" · standing practice since [H:243, H:404-406].
- 3 Oct · "we can remove Quiet Friday from the proposals" · deleted 6 Nov [H:522].
- 3 Oct · Fine Tune: "give it its own name", for an outside reviewer's reordering of ours [H:656].
- 3 Oct · "run the 14 day leave search" → Long Break [H:766-767].
- 3 Oct · "a two page analysis sheet comparing the three — snappy but evidence led, choose one if you like one, compare to the existing roster too." First shortlist: Second Edition, Short Run, Even Keel; the sheet recommended Short Run · CHANGED many times; recommendations ended 5 Nov [H:823-827, H:246, H:61-65].
- 3 Oct · "are they missing anything?" of the decks → 22:00 rise, earlies that lengthen, weekly range and Sunday overtime hours added [H:269-272].
- 4 Oct · "aesthetic polish everything in the links 26 zip file using screenshots" [H:847-848].
- 4 Oct · Decision: "a card is as tall as its own content"; a short panel is not stretched to match its neighbour, because the empty band reads as something missing · held again 30 Oct [H:1549-1551].
- 5 Oct · Owner asked for the longest block of earlies or lates → shown on every sheet, summary, shortlist and deck, as a range, "5 (up to 7)" · STANDS [H:863-872].

### 26 to 30 Oct 2026
- 26 Oct · "Can you take the original 20 link roster. Keep either the 13.35 or 13.45 finish or both. Expand it to 26 lines, 5 cover weeks, 1600 closing shift start, meet all the rules and match or improve on the fatigue factors in short run." Then "Check every possibility. We need to maintain at least one weekday 13.35 or 13.45 finish per day." → Home Grown, Closing Time, Both Ways [H:884-887].
- 26 Oct · Owner's worry: "Do you think it will be easy to sell to the others when we are losing the 13.35 and 13.45 finishes. It is just this was needed to shorten the lates." [H:1106-1107]
- 26 Oct · "Can you take the existing roster and add the extra weeks whilst minimising the fatigue factors in those weeks"; then settled: 26 weeks (five working, one cover added), 219 days at most, December rules met where that costs no fatigue → Same Again [H:1177-1181].
- 26 Oct · Of a 26-week Word roster: "Can you name and analyse this against our other examples" → Little and Often [H:1272-1273].
- 26 Oct · "What is the best one of these new ones" → answered on the weighted league: Same Again over its tidy version, both far below the shortlist [H:1223-1225].
- 27 Oct · "give me all versions marking which designs are new" → five versions of the league [H:1002].
- 27 Oct · "closing time can't be improved any further? try every possibility if you haven't already" [H:1383].
- 27 Oct · Two repairs of Little and Often (Often Enough, Fair Enough) withdrawn by the owner · reason in his words not given; the record notes neither came near the shortlist [H:1367-1371].
- 30 Oct · "the closer being shorter is what matters, whether it is 1545 or 1600 doesn't matter" · the rule became F3, 15:45 or later, on 31 Oct (RULES.md) [H:1448-1449].
- 30 Oct · "make the changes to closing time" → Short Run's two new Sunday times taken, reversing 27 Oct's "none is taken; it is the owner's call if fit matters more" [H:1411, H:1453-1454].
- 30 Oct · "create the manager and colleague presentations, compare them to existing designs and then deep review them, then run aesthetic polish over the proposal and the presentations" [H:1484-1485].
- 30 Oct · "Can we add closing time to the shortlist? And do the necessary work" → shortlist of four; the recommendation stayed Short Run because he "did not move the recommendation" · CHANGED within hours: cut to In Step and Short Run, In Step recommended [H:1508-1530, H:1019].
- 30 Oct · "do the necessary work and sheet tidy ups"; "review all work done in the last 24 hours" [H:1532, H:1553].
- 1 Nov · A second session's work of 26-27 Oct carried into main, on the owner's word, as a record; its deck changes not carried [H:1086-1094].

---

## 2. TRIED

### Today's link, the yardstick for every row below
20 lines: 4 of 9 December rules · 219.0 days · fatigue 4 fixed (5 worst): FF8b, FF15, the 55-hour week at 60h 48m, six FF19 jumps · 7 days in a row (up to 9) · shortest rest 12h 30m · 4 full weekends in 20, up to 7 weeks apart · 4 single rest days · 7 of 16 weeks mixed · 7 of 16 on one shift time · 43h 50m heaviest, 25h 10m lightest · step 4h 00m · 39 late finishes a year · 18 times · leave 30 · 23.4 · 19 · 14 · fit 52.0 · 65.9 · 71.7 · two early finishers a weekday (13:35, 13:45), ten a week, 26 a year each [H:891-892, H:960-977, H:1105-1119].

### The first designs, all on or near duty table F
- **Test rota** (`test-rota.json`) · 1 Oct · pipeline check, never a proposal; ANNEAL=1 table and a 2.5-minute rota search · 9/9, 3/3, no fatigue warnings, 6 in a row, 14h 05m, 6 full weekends, 13 of 21 on one turn, 7 single rest days · kept as a check. Shows the rules can be met "and comfortably" [H:153-170].
- **Second Nature** `SN-26-F2` `a52d0f20` · 1 Oct · first 26-line design: a table search, then 24-line rotas grown to 26 · 7 weekends but up to 10 weeks apart, 6 in a row, 14h 20m, 15 of 21 one-turn, 4 single rest days, 2 mixed, 43h 40m, step 1h 28m, 15 times (6 new), 42 lates, leave 28 · 23.4 · 20 · 15 · withdrawn 3 Nov, deleted 6 Nov (reason not given here). **Its table F stays: Second Edition, Short Run and Long Break all use it** [H:172-240].
- *Second Nature's other finalists* · other polish: 11 one-turn, 3 single rest days, 14h 05m; first week order: 17 one-turn but 13h 00m rest; four-closer table: 52 lates · dropped for balance: "Four more weeks on one turn are worth one more single rest day", and the best rest of the four [H:230-240].
- **Second Wind** `SW-26-F1` `4bec8d8e` · 2 Oct · Second Nature reordered to spread weekends, after an outside review · gap 10 → 5 weeks, 42h 30m, 16 one-turn; cost: mixed weeks 2 → 4, step 1h 28m → 2h 01m · put forward beside Second Nature; withdrawn 3 Nov, deleted 6 Nov [H:307-377].
- **Second Sight** `SS-26-F1` `3c6aac4d` · 2 Oct · 16 fresh random starts with the gap capped at 5; seed 111 · 0 mixed, 42h 00m, step 1h 55m, 16 one-turn, but 5 single rest days · for a day the strongest of six; withdrawn 3 Nov, deleted 6 Nov [H:379-434].
- **Second Look** `SL-26-G3` `7095fdda` · 2 Oct · table G3 (Saturday 08:00–16:30 pair moved to 07:15–15:45) · 14 times (fewest), 1 mixed, step 1h 30m, 43h 40m, Saturday fit 15.2 · deleted 8 Nov [H:436-472].
- **Second Gear** `SG-26-H1` `8d61e5c3` · 2 Oct · table H1 · 41h 30m, 14h 35m, 5 in a row fixed, step 1h 25m; cost 44 lates (42) and a seventh new time · deleted 6 Nov [H:456-472].
- *Other tables of that restart* · G1 best: 14h 05m, 5 single rest days, worse leave · G2: 6 single rest days · H2: a fatigue factor · every four-single-rest-day rota on table F by that route kept FF19. Of all, only two rotas met every floor: Second Look and Second Gear [H:449-452, H:474-476].
- **Second Edition** `SE-26-F1` `dea6417f` (now `40715a41`) · 2 Oct · table F laid on a separately searched rest-day skeleton · gap 5, 4 single rest days, 0 mixed, 18 of 21 one-turn, 22 of 26 rest breaks of two days or more, 42h 00m, step 1h 01m (the gentlest here), 6 in a row, 14h 20m, leave 28 · 23.4 · 20 · 15 · survives as a proposal; was shortlisted, off since 30 Oct [H:569-636, H:246-252; known].
- **Fine Tune** `FT-26-H1` `9a7393d3` · 3 Oct · outside reviewer's reordering of Second Gear (`SGR-26-C1`) · 1 mixed (2), step 1h 09m (1h 25m), nothing worse · accepted after our own checks; deleted 7 Nov on the owner's word [H:638-659].
- **Even Keel** `EK-26-H1` `8e9a1bcf` · 3 Oct · the reviewer's second reordering (`SGR-26-C2`) · 18 one-turn (Fine Tune 16), step 1h 16m, 14h 35m, 41h 30m; its lates can run 12 weeks at worst · shortlisted 3 to 30 Oct; deleted 8 Nov [H:661-677, H:866-868].
- **Five-Day Flow** `FDF-26-C1` · 3 Oct · the reviewer's reordering of Second Sight; 0 mixed, step 40 minutes (the lowest in this part) · NOT SHIPPED: FF15 present at the worst case (five earlies in a row beside a cover week; their verifier read only the fixed duties) and 5 single rest days, not the 4 they counted [H:678-682].
- **Short Run** `SR-26-F1` `618348d6` (now `247f3636`) · 3 Oct · Second Edition's duties on an exact-solver skeleton with no fixed run over 5 · 5 in a row fixed (then "up to 6", now up to 7), 18 one-turn, 4 single rest days, 0 mixed, gaps 1 5 5 1 5 5 4; cost against Second Edition: 42h 30m (42h 00m), lightest 24h 30m (25h 30m), step 1h 13m (1h 01m) · survives; shortlisted until 8 Nov [H:684-709; H:67-70; known].
- **Long Break** `LB-26-F1` `c193b37e` (now `a57bfbcf`) · 3 Oct · first 26-line design giving four full weeks off for 14 days' leave · leave 29 · 23.5 · 20 · 14; cost: 5 single rest days (4), 16 one-turn (18), step 1h 44m (1h 01m), block up to 9 weeks · survives, outside the shortlist, as "leave-first" [H:763-804, H:827-828, H:868; known].

### The 217-day question (2 Oct 2026) — H:497-567
Going from 219 to 217 takes one duty out: 88, 216.6 days. Four ways, "tried every possibility":
- **A, 15 weekday and 13 Saturday** · breaks F1; gives 8 full weekends, but every rota kept a fatigue factor (early runs, or start times moving over two hours) [H:511].
- **B, 14 and 14** · 214.6 days; only with weekday duties to 9h 30m, and then weekday fit 48.1 (29.3 for Second Nature on the same measure) [H:512].
- **B2, 14 and 16** · 216.6; nine-hour cap held, but only 5 full weekends [H:513].
- **C, 15 Mon–Thu, 14 Friday, 14 Saturday = Quiet Friday** `QF-26-C1` `daf8f3c9` · all rules kept, 3 mixed, 41h 30m, step 1h 36m, gap 5, 4 single rest days. One rota of 15 searches on A and C met every floor. **Costs:** 46 lates (42), 17 times of which 10 new (15 and 6), four weeks off 16 days' leave (15), fit 30.1 · 15.5 · 29.0 · withdrawn 3 Oct by the owner, deleted 6 Nov. The two-day gain cost four more lates each a year, because the Saturday that makes the minutes work has two 14:30–23:30s [H:514-546].

### Last targeted search (3 Oct 2026), four improvements asked for — H:686-744
- Second Edition with no run over five: **FOUND**, Short Run [H:694].
- Even Keel with no mixed week: **not found**. On Second Edition's skeleton two FF19 jumps survived four soft polishes (two of 600,000 moves); on all six exact skeletons it failed at the start [H:695].
- A 19th one-turn week, either table: **not found**, six polishes of 500,000 moves, all stopping at 18 [H:696].
- Three single rest days: **PROVED IMPOSSIBLE** by `exact-floor.py` (pulp + CBC, solved to optimality), under: weekends at most 5 apart AND worst-case run at most 6, rows of 4 or 5 duties, the day counts, 7 full weekends, times set aside. Because the model is a relaxation (no times in it), what it cannot do no rota can [H:697, H:713-722, H:740-741]. **The proof falls if a condition is relaxed**: weekends up to 6 apart → 3; any distance → 1 [H:722-723]; worst-case run allowed to reach 7 or 8 → 3 or 1, by the annealer, not proved [H:591]. CAUTION: "at most 6 at worst" was the counting before 31 Oct, with the cover Sunday inside the four. What the model actually imposes is a layout rule, at most 2 worked days running into a cover week and 2 out of it (read in `tools/exact-floor.py`, not the record); the same layouts read 7 at worst on today's counting [H:36-39], so quote the proof by that rule, not as "6".

### Four weeks off for 14 days: what the solver said — H:770-785
Single rest days, fewest FOUND: 4 with structural rules only; 5 with the family rules, run ≤ 6; 5 with run ≤ 5. **Not proved**: no solve finished in its limit. The first figures printed were 7 and 6, and longer runs gave 5 and 5. (Later designs do reach 14 days or fewer: Common Ground 30 · 23.4 · 20 · 14 [H:275-276]; Balanced V8 and V9 need 13 [H:104-108].)

### Keeping today's early finishes with a 16:00 closer (26 Oct 2026) — H:877-1077
- **The arithmetic (today's times, 16:00 closer, nothing else past 22:30).** A weekday pays at most 7,485 minutes and a Saturday 6,855: 44,280, 180 over the 44,100 needed. A 13:45 costs 65 minutes and a 13:35 75 on a weekday; on a Saturday 35, 35 and 65. So the week holds at most three, at most ONE of them on a weekday. **One every weekday leaves it 145 minutes short** [H:903-910].
- **Exhaustive scan** · 2,250 day-table searches, 5.66 million whole weeks, 5.12 million inside 18 times [H:912-916]. Ways to find the 145 minutes: leave Saturday's closers at 14:45 (42 lates, no new time) · 15:15 ×4 on Saturday (44) · seven more 23:25 finishes (56) · 13:30–22:00 made 13:30–22:30 (42) · that plus 07:15–15:45 made 07:15–16:15, which keeps BOTH every weekday (42) [H:918-925].
- **Home Grown** `HG-26-T1` `7d41fafb` (now `021e6f03`) · every one of today's times kept bar the 16:00 weekday and 15:15 Sunday closers; a 13:35 every weekday, Saturday closers still 14:45 · 14h 35m, 42h 30m, 16 one-turn, step 1h 25m, 50h 30m in seven days, fit 36.8 · 15.5 · 48.6 (weakest of thirteen), 12 times (2 new) · survives as the most familiar one [H:944-977, H:1025-1031; known].
- **Closing Time** `CT-26-T2`, 26 Oct `57429cc4` · 16:00 every day, a 13:45 every weekday and Saturday, one new time 13:30–22:30 · 14h 35m, 41h 30m, 16 one-turn, step 1h 20m, fit 36.4 · 8.7 · 48.6, 11 times (3) [H:947, H:956-977].
- **Closing Time, 27 Oct** `78e18900` · Sunday 08:00–16:30 became 08:30–16:30; the exact model gave 17 one-turn, step 1h 11m, Sunday 45.3; 46 of 99 duties changed time and four rest days moved [H:1388-1403].
- **Closing Time, 30 Oct** `77a235bc` (now `d6c56b87`) · Short Run's two Sunday times laid on by hand, no search: line 7 took 09:00–18:00 (Monday off, Saturday cover, so nothing beside it moved), line 2 took 07:15–15:45, office lates 14:30–22:30 · Sunday 29.0, 51h 00m, step 1h 10m, 13 times (5). **Costs the league does not see:** 104 finishes a year at 22:00 or later (94 on Short Run, 78 today) and four at the Saturday open, not five · survives; shortlisted for a few hours on 30 Oct [H:1448-1474, H:1489-1491; known].
- **Both Ways** `BW-26-T3` `7a513d87` · a 13:35 and a 13:45 every weekday (ten a week, as today) at 42 lates · uses 07:00–16:00 because 07:15–16:15 then a 06:20 leaves only 14h 05m and the rotas could not lose the gaps · 14h 20m, 40h 55m, 16 one-turn, step 1h 40m, 30.2 · 15.2 · 48.6 · deleted 7 Nov on the owner's word [H:948-977, H:879-882].
- *All three* · 9/9, no fatigue factor fixed or worst, every factor's value no worse than Short Run's; they work Home Grown's weeks (rest days, weekends, leave) and differ only in times. All three miss the 15:45 rule by the brief [H:932-936, H:979-991]. A 16:00 closer now MEETS F3, "15:45 or later" (RULES.md).

### Everything tried on Closing Time (27 Oct 2026) — H:1405-1415
- Its way of finding the minutes holds exactly three whole weeks (exhaustive). **B** (13:35 every weekday and Saturday, an 11:00–19:30): 18 one-turn, but a 2h 40m step and 42h 30m; league 85.0 to 85.3 · dropped. **C** (13:45 with 11:00–19:30): kept a mixed week and a fatigue factor · dropped [H:1409].
- Sunday from today's times: 29 tables, best 08:30–16:30. With new times: one 36.8, two 29.0, three 26.4; each lost in familiarity what it gained in fit [H:1410-1411].
- **Not found, NOT proved:** an 18th one-turn week (the solver could rule out only a 21st) · one early/late switch instead of two · heaviest week under 41h 30m · four weeks for 14 days (needs a fifth single rest day) · a best stretch of 29 for 14 days (it costs 15) · a 15h shortest rest (rests under 15h fell from seven to six, not none) [H:1413-1418].

### An early finish swapped into finished designs (`keep-early.mjs`, 26 Oct 2026) — H:1130-1167
Each 13:45 paid for the same day, minute for minute, every placement tried, scored by the sheet's own functions.
- **Short Run, one a weekday**: no warnings, 17 one-turn, 17 times, 41h 50m, 10 early finishes a year each [H:1143].
- **Short Run, two a weekday (today's number)**: no warnings in any of 243 placements, 18 one-turn, 16 times, 42h 30m, 20 a year. Price: both 15:00–22:30 lates start 13:55, lates average 8h 20m (today 8h 29m), one more time; "Nothing else on the sheet changes" [H:1144, H:1151-1157].
- **Second Edition, one a weekday**: clear, 17 times, 43h 00m [H:1145].
- **Second Edition, two a weekday**: **FF17, backward rotation, in every one of 243 placements** [H:1146].
- **Even Keel, its 14:00 made 13:45**: clear, 41h 30m, no new count of times [H:1147].
- Kept as grids only; "a choice to put to colleagues, not a change made here" [H:1156-1157].

### Today's link kept, or somebody else's roster (26-27 Oct 2026)
- **Same Again** `SA-26-S1` · today's twenty weeks untouched, six added, `MODE=staff` · 9/9 rules (4), fatigue 3 (up to 5), no fatigue in or touching a new week, no new times, four weeks off still 14 days; but 8 weekends a year up to 13 weeks apart (10, 7 weeks), 48 lates (39), 12h 30m, worst run 10 (9), league 41.2 · never in the pack as itself; deleted 6 Nov. **Keeping today's weeks keeps today's weaknesses** [H:1171-1264].
- **Same Again Tidy** (later Well Kept, `WK-26-S2`) · `MODE=tidy` · 7/9, 12 weekends a year, 44 lates, 7 single rest days, league 38.9 · the two missed rules cost more than its weekends earned; in the pack 4 to 5 Nov, deleted 6 Nov [H:1204-1246, H:74-79].
- **Little and Often** `LO-26-EXT` `3318d083` · a supplied Word roster, transcribed cell by cell · 7h 59m average duty, 92 duties, **224.6 days: cannot be run**, over the 219 ceiling · 3/9 rules, 4 full weekends a year up to 16 weeks apart, 18 single rest days, five six-day weeks, 45h 30m, 20 times (11 new), fatigue 2 (up to 6), 13h 50m, fit 34.7 · 51.4 · 74.1, league 12.3, last, below today's 23.3 · deleted 6 Nov [H:1266-1365].
- **Often Enough** · 27 Oct · the fewest changes that make Little and Often meet every rule: 42, PROVED (`tooling/exact/`) · league 50.8 · withdrawn by the owner [H:1367-1371].
- **Fair Enough** · the same with today's weekends and 14 one-turn weeks: 77 changes · league 74.3 · withdrawn; the early finishes it kept are available in Short Run [H:1367-1371].

### Named here, told in later parts (from the notes, H:18-131)
In Step, Even Step, Clean Slate, Next Step, Quarter Past, Open Return, Short Openers, Fair Share, Grand Tour, Common Ground, Middle Ground, Balanced V5 to V10, Set Fair, Crossover, Level Crossing, Clockface, Short Working.

---

## 3. METHOD

### The two-stage build that everything rests on
1. **Duty table first** (what is worked each day), then **the rota** (which line works what). Reordering cannot change staffing, times, lates or days a year, so the rules and the fit are settled at stage one, and stage two only decides how the weeks feel [H:194-217, H:325-326].
2. **Table search** (`final-table.mjs`): choose weekday/Saturday splits of the 44,100 minutes (tried: 7,465/6,775 · 7,440/6,900 · 7,415/7,025 · 7,390/7,150), both office settings, several Sundays; settings `HI=540 TODAY=1 NEWPEN=2 AT22_STRICT=1`; score what passes on the rota-free measures (fit, familiar times) [H:196-203].
3. **Cap the closers in the table**: `CLOSERS_MAX=3 MID_END_MAX=1350` (only three finish after 22:30) cut lates from 52 to 42 a year for 0.3 of fit. Without it the best-fitting tables put four people past 23:00 [H:208-210].
4. **`HI=540` is a nine-hour cap on duties: a design choice, not a rule** (only Sunday duties are limited by rule) [H:506].
5. Other table switches: `POOL_ONLY=` restricts a day to named times, for a one-day variant that must respect the 18-times rule across the week [H:516-519]; `REQUIRE` and `LATE_MAX` force a duty and count late finishes [H:913-914]; a per-day column (`fri`) lets one weekday differ [H:518-519]. One table for all five weekdays is what lets a week sit on one shift time; different tables bought under two points of fit for more times [H:933-935].

### Rota searching: the order that worked, by evidence
1. *Growing a 24-line rota* (add a week and a cover week at every insertion point and offset; 16 searches): gave Second Nature. There was no 26-line structure to borrow [H:213-217].
2. *Random starts with every cost raised*: 16 more runs found nothing with all of weekends 5 apart, 4 single rest days, no mixed week and no fatigue factor. Every near-miss failed on the same two, FF8b and FF19 [H:573-577].
3. *Rest-day skeleton first, times after*: the breakthrough. `skeleton.mjs` searches worked/rest cells and one family a line, with times set aside but the SUPPLY of 07:00 and 08:00 duties kept in; `skeleton-start.mjs` lays the table on; `space-polish.mjs` searches the times [H:579-606].
4. *Exact skeletons* (`exact-floor.py`, `exact-skeletons.py`): use when the annealer seems to have hit a floor. Sixteen seeds of "no run over five" ended at five or more single rest days, "which looked like a floor and was not one"; the solver found four [H:711-728].
5. *Lay a new table on a finished rota's weeks* (`skeleton-from.mjs`, then `LOCK_REST=1`): fast and safe when only times change; how Closing Time and Both Ways were made from Home Grown [H:1044-1051].
6. *Exact whole-rota model* (`exact-rota.py`, OR-Tools CP-SAT) to climb from a legal rota: reaches what a polish, which moves by small swaps, cannot [H:1424-1428].
7. *Edit by hand* when a line's neighbours are rest or cover: no search needed (Closing Time's Sunday) [H:1453-1456].

### Polishing recipe (`space-polish.mjs START OUT SEED STEPS`)
- **Soft, soft, hard**: two passes with `FATIGUE_SOFT=1` (fatigue as a cost), then a pass with it refused, then raise one ask at a time (17 one-turn, then 18) with everything else held [H:599-606, H:731-738, H:789-794].
- When it "keeps nothing" it writes `<out>.closest.json` and names the floors missed; feed that to the next pass. Several shipped designs ARE a closest file (Second Sight, Short Run, Long Break) [H:361-363, H:428-429, H:757, H:815].
- Floors: `REST_MIN=860` (14h 20m) `WKENDS_MIN=7 GAP_MAX=5 ISO_MAX=4 MIXED_MAX=0 ONE_MIN=16 STEP_MAX=121 HEAVY_MAX=42 LEAVE_WORST_MIN=20 LEAVE_BEST_MIN=28 LEAVE_FOUR_MAX=15 FIXED_RUN_MAX=5`, weights `ISO_W=1e5 MIX_W=4e4` [H:631-635, H:751-757].
- `FACTORS_LIKE=short-run.json`: no fatigue factor's value worse than another design's. `REST_SLOPE=1`: every gap under the floor costs, not only the tightest [H:1046-1049].
- 300,000 to 500,000 steps a pass is typical [H:373-376, H:632-635].
- `anneal.mjs` from random with the gap capped from the start: `GAP_CAP=5 GAP_CAP_W=60000 GAP_W=1500 ISO_X=6000 MIX_X=5000 STEP_X=30 DAYS_X=30000 HEAVY_W=20000 HEAVY_CAP=43.67 TABLE=… node anneal.mjs NAME 100000 3 SEED` [H:424-425]. Every such run reached a gap of 5 [H:394-396].

### Exact-solver recipes
- `python3 exact-skeletons.py RUN ISO N DIFF OUT` (5 4 6 10 for Short Run; `FOUR=14 … 6 5 4 10` for Long Break); a no-good cut makes each layout differ in at least ten cells [H:729-733, H:749, H:809]. `FOUR=14 [LIMIT=1800] python3 exact-floor.py 5 6 [fam]` for a floor [H:785].
- **The lesson that "cost an hour"**: never REQUIRE a figure the starting rota lacks. Requiring 17 one-turn weeks from a 16-week rota found nothing in ten minutes on every variant; MAXIMISING from the same rota found 17 inside ten minutes on every variant. Start legal, let the objective climb: `HINT=<rota> OBJ=one python3 exact-rota.py TABLE OUT 600` [H:1418-1422].
- Objectives: `one`, `step`, `chg`, `heavy`, `four`, `best`, `rest`, `both`. Hold what you have with `ONE_MIN=17 LIGHT=1620`; without `LIGHT` the step improved by letting a week fall to 25h 30m [H:1414-1415, H:1439-1446].
- `FIX=<rota>` checks a rota against the model [H:1426, H:1479].
- Keep the rules on backward rotation, FF11, leave and step in. Without them the model finds 18 one-turn weeks in half a minute, with FF17 present, a 3h 38m step and 16 days' leave for four weeks [H:1428-1430].
- Commit the grid, not only the command: CP-SAT's parallel search is not reproducible, even in its "deterministic" interleaved mode, and CBC's skeletons vary by version [H:760-761, H:1430-1432].

### Checking
- Mutate each rule: one duty too many, also at exactly the contract's minutes; a cover week moved one line; a duty 15 minutes shorter. Each must make the check fail [H:143-147].
- Test the exact model against finished rotas and against the annealer's own floors; agreement of two methods is the check on the model [H:727, H:1426].
- After any sheet change, compare the footer position of two sheets [H:854-855].
- Fit gaps are worth reading hour by hour: all Closing Time's Sunday gap sat in three hours (14:00 one too many, 17:00 one too few, 08:00 a little over), which named the two duties that cured it [H:1450-1454].

### What is and is not still runnable
In `/home/user/linksdesigner/tools` on 22 Dec 2026: `anneal`, `anneal-from`, `assemble-table`, `final-table`, `skeleton`, `skeleton-start`, `skeleton-from`, `space-polish`, `rota-polish`, `factors-like`, `league`, `leave`, `blocks`, `exact-floor.py`, `exact-skeletons.py`, `exact-rota.py`, `exact/`. **NOT there:** `grow-from-24.mjs`, `keep-early.mjs`, `today-plus.mjs`, `short-earlies.mjs`, `supplied.mjs`, `deck-check.mjs` (checked by listing, not from the record). Rebuild commands in the record give the PRE-6 Nov grids, so they will not land on today's fingerprints [H:84-90].

---

## 4. MEASURES AND TRAPS

### What the figures mean
- **Late finishes, 42**: finishes after 23:00, per person per year. It is the MINIMUM three closers a day allow on 26 lines, so it is no achievement and cannot be improved [H:191-192, H:300]. The other late figure, **finishes at 22:00 or later**, is where designs differ: 94 on Short Run, 104 on Closing Time, 78 today. Sheets print only the first [H:303-305, H:1470-1471, H:1568-1570].
- **Days in a row** has two readings, fixed and worst. Never quote only the fixed one: the convention is "5 (up to 7)" [H:708-709, H:871-872; H:36-39].
- **Longest block of earlies or lates** is a range for the same reason: 4 or 5 weeks fixed everywhere, 6 to 9 at worst on most, 12 on Even Keel, Fine Tune and Second Gear, whose two blocks sit either side of one cover week (today 2, up to 3). The decks quoted the fixed figure alone until 5 Oct [H:863-872].
- **Single rest days** include one beside a cover week. Outside counts that leave those out read one lower [H:680-682].
- **"Shortest rest 14h 35m" is a minimum.** Even Keel's "the longest rest" misread as a maximum; the wording is "never less than 14h 35m between shifts" [H:842-844].
- **Full weekends per 26 weeks and per year differ**: 7 in 26 is 14 a year; today's 4 in 20 is 10 a year [H:319, H:1213].
- **42h, 42h 30m, 43h 40m heaviest weeks are search floors, not limits**: "no rule sets a weekly maximum, only the 35-hour average" [H:736-738].
- **Two rotas with the same table share fit, times, lates, headcount and days exactly.** Six designs tied on 92.2 in the six-factor league for that reason [H:1033-1036]. A summary that printed only those columns showed Second Nature and Second Wind as identical until the longest wait between weekends was added [H:355-356].

### Figures that look comparable and are not
- **Search fit against sheet fit.** Second Nature's weekday was 29.3 in one search and 29.1 on its sheet [H:512]; Sunday 47.6 and 50.9 against 45.3 and 48.6 [H:1410]; Closing Time's options 36.7 · 9.7 against 36.4 · 8.7 as built [H:923, H:977, H:928-930].
- **League scores between tables.** Short Run is 86.5 in the usual table and 87.7 in the Same Again and Little and Often tables, because the range differs [H:995, H:1221, H:1312].
- **A league version can reverse a verdict.** Closing Time (26 Oct) was 3rd usual, 7th without familiar times, 11th in the six-factor league. Today's link in the range (`REF_IN_RANGE=1`) stretches fit to 63.2, so a real fit gap costs 2 to 3 points; with proposals alone setting the scale it costs 8.4 to 11 [H:1007-1032].
- **The six-factor (24-line) league barely separates 26-line designs**: all meet every rule with no warnings and equal weekends, so fit and familiarity decide it alone [H:1032-1036].
- **A lead of 0.04 is not a lead**: 87.22 against 87.18 [H:1017]. The league and the shortlist sheet's priorities pointed at different designs on 30 Oct, and the sheet said both [H:1510-1514].
- **The league did not see** Closing Time's ten more 22:00 finishes or its four at the Saturday open. The record first said it was better on "everything" else and had to correct itself [H:1468-1472].

### Wrong conclusions later corrected
- "Five single rest days is the floor for no run over five": sixteen annealer seeds agreed, the solver found four [H:711-728].
- "Optimal" from CBC on a timed-out solve: it reports the best layout held when the clock ran out. Printed 7 became 5; 6 became 5. The scripts now say proven or timed out [H:779-783].
- "What the 13:30–22:30 pays for is the 16:00 closer": no, with a 16:00 closer alone the week has 180 minutes to spare; it is the 13:45 every weekday that leaves it 145 short [H:1496-1498].
- "The weekday fit gap is mostly the evening": it is the morning and evening peaks as well as 20:00 to 22:00 [H:1498-1499]. (H:1469 still puts it on 20:00 to 22:00 alone.)
- Second Look's 14 times as its "specific advantage": Closing Time has 13 [H:1517-1519].
- "All three flexible rules" and "every closer 30 to 45 minutes shorter": true of three designs, false when a fourth joined, and both had been read off Second Edition alone [H:1515-1518].
- The shortlist sheet called leave "the one exception" where its page 2 lists four shared costs [H:1556-1557].
- The colleague decks said more people at the open AND the close; no shortlisted design has more at the Sunday close [H:1564-1565].

### Tool faults and gaps found
- Fatigue as a cost used to count factors PRESENT, so three FF19 jumps cost the same as one and no run could climb down; a slope fixed it [H:600-602]. The rest floor had the same fault: mending five of six short gaps scored nothing until `REST_SLOPE=1` [H:1048-1049].
- `LOCK_REST` off: the polish moves rest days and families (Second Edition differs from its skeleton in 18 cells and six lines' families, Short Run in 22), so a skeleton is where a search began, not a description of the result [H:603-606, H:733-735].
- The solver's family rules are stricter than the sheets' (no single rest day after ANY early) and omit the 07:00 supply and leave. So its "4" says a layout exists on paper; five of six did not take the times [H:741-744].
- `skeleton-start.mjs` warns "an early run ending at a single rest day" on line 2 of Home Grown's weeks; harmless [H:1076-1077].
- `tools/exact/` model agrees with the sheets on everything but the 55-hour worst case (H55W): since 31 Oct a cover Sunday counts on top and the model does not. The record says to add it to `model.py` before using it again [H:1373-1379]. (Not done as of 22 Dec 2026: `tools/exact/model.py` still lets the four start on the Sunday and adds no overtime Sunday.)
- The league read a typed list of ten designs that had not been kept up; new designs would have been left out. It now reads the registry [H:993-995].
- Chromium shrinks a whole sheet 2 to 3% when any element is wider than the printable 711px, invisibly on one sheet alone [H:850-855]. A fixed-height page HIDES what overflows; the guard passed the broken page when it measured at screen width [H:872-875].
- An exhaustive search stopped part-way was scoring the office the old way: check settings before a long run [H:154-155].

### Fatigue factors that decide layouts
- **FF8b**: a block of two or more 06:20 starts must be followed by two rest days; a 07:00 after the block does not help [H:575-576].
- **FF15**: more than four early starts in a row; so one person cannot have a 13:35 (06:20 start) all week [H:680, H:984-985].
- **FF17**: backward rotation. **FF19**: start times moving more than two hours inside a run of days; an early Saturday into a late Sunday with no rest day is an eight-hour jump [H:476, H:576-577, H:1146].
- 07:00 is not an early start in the ORR's sense (05:00 to 06:59) and leaves 14h 20m after a 16:00 finish before a 06:20; 07:15–16:15 leaves 14h 05m [H:950-954].

---

## 5. RULES OF THUMB

- **Late finishes have a floor**: closers a day × 7 ÷ lines × 52. Three on 26 lines = 21 a week = 42 each a year [H:191-192, H:300]. (So only more lines or fewer closers would lower it, never a new order: my reading of that arithmetic.)
- **Weekends come from the Saturday headcount**: full weekends off at most = working lines − Saturday duties. 21 − 14 = 7; 13 on a Saturday gives 8; 16 gives 5 [H:328, H:389-390, H:511-513].
- **How evenly weekends can fall** is limited by cover weeks: a full weekend cannot start in a cover week or the week before one, leaving 16 of 26 starts, so 7 weekends can be at best 5 weeks apart [H:328-330].
- **Even weekends cost single rest days**: 5 apart pushes each full weekend against a cover week, and the worst-case run rule then leaves a lone rest day beside it. Floors 4 (5 apart), 3 (6 apart), 1 (any distance) [H:593-595, H:718-723].
- **Cover weeks, not earlies-and-lates families, cause the single rest days**: allowing mixed weeks freely still gives 4; not counting the cover week's four gives 1 [H:586-591].
- **The contract is a fixed pot of minutes.** 44,100 ÷ 89 duties = at least 8h 16m average (today 8h 14m). A shorter duty is always paid for by a longer one the same week; shorter lates mean longer earlies (Second Edition: earlies 7h 59m → 8h 26m, lates 8h 29m → 8h 06m) [H:1109-1119, H:1149-1150, H:1317-1319].
- **Shorter shifts mean more days.** Averaging 7h 59m needed 92 duties and 224.6 days a year, 5.6 over the ceiling [H:1283-1286].
- **Fewer days cost lates, new times or leave.** Two fewer days a year cost four more late finishes, four more new times and a dearer month off [H:530-546].
- **Familiarity against fit is close to a straight swap** in the league: one new Sunday time cost as much as it bought; two did the job together [H:1411, H:1472-1474]. Harder on familiarity costs fit, harder on fit costs new times; table F could not be bettered [H:571-573]. A new time earns its place only if another familiar one does not nearly do the job: today's 07:15–15:45 beat a new 07:15–15:30 [H:206-207].
- **An old timetable's times fit a new one badly at weekends**: with today's times Sunday stays near 45 to 49 against 29.0 with two new ones [H:977, H:989-991, H:1410-1411].
- **You cannot fix fatigue by adding weeks to a bad rota.** Same Again left today's weeks whole and kept 3 of 4 warnings, 12h 30m rest and a third of weeks mixed; zero needed the order rebuilt [H:890-893, H:1225-1230].
- **One-turn weeks and early finishes pull apart**: a lone 06:20 early finish a day cannot be one person's week (FF15), so it cost two one-turn weeks (18 → 16; 17 with the exact model) [H:984-989]. **TWO a day can be easier than one**: in Short Run two kept 18 where one gave 17 [H:1143-1144].
- **On Closing Time each early/late switch between working weeks costs the average step about half an hour**; it has two [H:1414].
- **Fewer switches mean longer waits**: a rota of pure weeks holds a colleague on one kind for 4 or 5 weeks, against today's 2 [H:863-867].
- **Leave and single rest days trade**: four weeks off for 14 days cost Long Break a fifth single rest day, two one-turn weeks and 43 minutes of step [H:783-785, H:796-801].
- **The same skeleton takes one table and refuses another.** Even Keel's table H1 failed on every exact skeleton; Second Edition's took one of six [H:731-733, H:790-791].
- **After a good order exists, gains come one at a time and cost something.** Second Edition to Short Run: one day off the longest run for 30 minutes on the heaviest week and 12 minutes of step [H:702-707].

---

## 6. PEOPLE AND PROCESS

- **An outside review started the best line of work.** The first rated Second Nature "remarkably strong ... about 9.2/10 as a first draft" and gave five ordered priorities (keep the rules, spread the weekends, fewer single rest days, lighter heaviest week, cover weeks held). Each figure it quoted was checked first; all were right [H:315-323].
- **Outside designs are run through our own checker before anything else.** Procedure used twice: (1) keep their files unchanged; (2) confirm their "original" is ours byte for byte; (3) confirm the same duties every day, so staffing holds by construction; (4) run rules, hard limits, and fatigue fixed AND worst; (5) compare every figure they reported; (6) only then name it. Two of three passed (Fine Tune, Even Keel); Five-Day Flow failed on the worst case, with its strengths recorded [H:646-659, H:669-682].
- A supplied grid is its own source: their search is time-budgeted and need not reproduce [H:658-659].
- **Reading a supplied paper roster**: cell by cell, nothing changed, each week's hours matched to its own total column (910 hours over 26 weeks), the source file not committed, code ending `-EXT` [H:1275-1288].
- **An owner's brief with room in it was read aloud**, each reading stated "so each reading can be overruled", and the one open question (does Saturday's closer move too) was answered by building both [H:889-901].
- **Say which kind of "no"**: PROVED impossible under these constraints, or NOT FOUND in the time. An outside suggestion, adopted as the standard answer [H:686-697, H:1417-1418].
- **Tell colleagues what they lose.** The first three shortlisted designs all lost the 13:35 and 13:45 and the decks did not say so: "Will my shifts be longer?" answered with the closers only. The rewrite was made on a branch and never carried over, being overtaken [H:1107-1128].
- **Costs go on page 1.** The second outside review (4 Oct, six points, all taken) found that no proposal sheet carried the leave figures; it also had words that tell colleagues what to feel removed, and the story of how designs were found taken out of the staff sheet [H:836-845].
- **Compare with today, not with designs the reader never sees**: every deck compares only with today's link [H:272-273, H:842-844].
- **When a design joins or leaves a comparison, every shared sentence must be tested again.** Sentences are now asserted in code, because prose was where the errors were: a three-way review on 30 Oct found every table figure and league score right, and the faults in wording and in guards that did not check what they claimed [H:1515-1524, H:1553-1568].
- **"Adds" must be unique to the design**: Even Keel's and Short Run's manager decks claimed edges another shortlisted design shared [H:1559-1562].
- **A figure said to be on the sheet must be on the sheet** [H:1499-1500, H:1565-1566]. A length or a time must not break across lines ("8h | 30m") [H:1500-1501, H:1542-1545].
- **Fixes go into generators, never into a file by hand** [H:849-850].
- **Two sessions on one day overlapped.** One's deck changes were lost to main; its write-ups were saved five days later on the owner's word. Work on a side branch dates quickly [H:1079-1102].
- Being shortlisted and being recommended were kept separate: adding Closing Time did not move the recommendation, as the owner had not said so [H:1510-1514]. (Recommendations themselves ended on 5 Nov [H:61-65].)

---

## 7. LOOSE ENDS

- The proof of four single rest days is worded in the counting before 31 Oct. Whether a looser run-in to a cover week (3 worked days, 8 at worst on today's counting) is acceptable, for 3 single rest days, was left to the owner and never put to a decision in my part [H:591, H:595-597].
- Is four single rest days with four weeks off for 14 days possible? Only "five found", never proved [H:779-785].
- An 18th one-turn week on Closing Time and a 19th on tables F or H1: not found, not ruled out [H:696, H:1413-1418].
- H55W in the exact repair model against the 31 Oct ruling: noted as needing work [H:1379].
- Short Run with two 13:45s a weekday, clear in all 243 placements, was measured and never put to colleagues in the record I read [H:1144, H:1156-1157]. Its grid predates 6 Nov.
- Closing Time's sheet does not mention its 104 finishes at 22:00 or later; left for the owner on 30 Oct [H:1568-1570].
- Sheets word the fit as a fraction from a fixed list ("about two-thirds" for 0.70, "a tenth" for 0.13) where decks' notes say "seven-tenths" and "an eighth"; left for the owner [H:1570-1572].
- Does Saturday's closer move to 16:00 with the weekday's? The brief left it open and both answers were built; F3 does not cover Saturday [H:894-896; RULES.md F3].
- Neither 08:30 Sunday early was applied to Home Grown, which would have gained 0.5 in that league [H:1444-1446].
- Where the 13-day limit is written down, and how FF19 treats a rest day (RULES.md, still open).

**Places where the record disagrees with itself**
- Same Again's worst-case fatigue: 5 in its table (H:1211) and in the later table (H:1301), "4 fatigue warnings in the worst case" in the text (H:1227).
- What the 14-day month off is worth in the league: "worth three points there" for Long Break (H:802-803), but "(1)" against single rest days' 4 (H:1415). Possibly two weightings or two leave measures; not explained.
- Where Closing Time's weekday fit gap lies: "20:00 to 22:00, when it is quiet; the peaks are covered alike" (H:1469), against the review's "the morning and evening peaks as well as 20:00 to 22:00" (H:1498-1499). The review is the later.
- Single rest days with weekends any distance apart: "1–3" from the annealer (H:589), 1 from the solver, proved (H:723). The solver's stands, though H:727 says they "agree".
- Whether Same Again's 48 late finishes are "what the third closer every day costs" (H:1242): other designs with three closers a day have 42, so the third closer alone cannot be the whole of it.
