# R4 — notes on HISTORY.md lines 4661–6252 (6 and 7 Nov 2026)

**Read this first (basis of every figure below).**
- Everything here is dated 6–7 Nov 2026. **All league scores and places are on the league as weighted 31 Oct–8 Nov** (now an alternative, `LEAGUE=31oct`). The league was reweighted on 8 Nov for the target "no consecutive closing weeks" [H:6747], so no score here is comparable with today's. Today's (known.json): Level Crossing 78.7, Clockface 78.2, Middle Ground 77.7, Balanced V10 77.4, Next Step 73.4, Balanced V8 68.1, V9 66.9, V7 59.6, V6 51.8.
- "The three" / "the shortlist" in this part = Common Ground, Even Step, Short Run (drawn 5 Nov). Replaced 8 Nov by Balanced V6, Level Crossing, Middle Ground [H:6325].
- Later gone: Second Look, Even Keel, In Step, Open Return, Short Openers (deleted 8 Nov) [H:7112]; Common Ground, Crossover, Even Step, Balanced V5 (discarded 9 Nov) [H:7298]. Some grids stay as bases (Short Openers', Crossover's, Common Ground's, Even Step's, Balanced V5's).
- Record paths `docs/links-26/tooling/…` are now `tools/` and `links/cea-26/{grids,results,designs}` in this repository; the switches named below are still in `tools/exact-rota.py`, `tools/final-table.mjs`, `tools/league.mjs`. Recipes that name `30-days-off/Short-Openers-SO-26-EXT.json` need `results/short-openers.json` instead (same cells) [H:7112 section].
- Fit to the trains: lower = closer, 0 = exact.

---

## 1. RULINGS (owner's, unless said)

**Designs in, out, named**
- 6 Nov · Balanced V5 and Relief Point into the pack, Relief Point renamed Balanced V6 · *"Balanced v5 and Relief Point need adding to the pack, but can you rename Relief Point as Balanced v6"* · V6 STANDS; V5 discarded 9 Nov [H:4663]
- 6 Nov · Nine designs deleted for good (Second Nature, Second Wind, Second Sight, Second Gear, Quiet Friday, Same Again, Well Kept, Little and Often, Quarter Past) · *"Permanently delete well kept, quarter past, the four second designs, quiet friday, little and often and same again"* · STANDS; from then only designs in the pack keep files of their own (exceptions: shared tables and bases) [H:4740-4742]
- 6 Nov · Make Balanced V7 from V6 · *"Can you take balanced v6 and make v7, keeping all of the benefits such as 1545 weekday closer starts, 14 days al buying you 30 days leave, wwekday 1335 and 1345, 1420 finishes without losing anything?"*, then *"Add v7 please"* · STANDS [H:5082-5084]
- 6 Nov · V7's first, all-one-kind layout was offered as the alternative and **not taken**: its runs of early or late weeks were 5 (7 with cover weeks beside them) against V6's 3 (5) · the record says the owner turned it down because of those runs; V9 (7 Nov) is the layout made to keep them [H:5103-5107, 6054-6055]
- 7 Nov · Brief for a two-13:45s design · *"Can you create a proposal that keeps the 1345 finishes and converts all the 1335 finishes to 1345 too. That has all closers on a 1545 start on a weekday. It needs to have 30 days off for 14 days AL. And it needs to meet all the rules, fatigue rules, minimise numbers of shift times and be competitive with the best proposals in the league table. Check every possibility."* · answered by Set Fair, then Crossover [H:5303-5306]
- 7 Nov · **Set Fair's changeover refused** · *"I'm only slightly concerned that the 7.15 shift people will be getting ready to leave for 1545. Before their 1545 start replacements are fully ready. How does changing that affect the league table"* · then *"Okay, give hb a new name and put that into the pack. Delete set fair as it would not work."* ("hb" was the label of the option that became Crossover) · STANDS as a preference; it was never made a rule [H:5516-5519, 5296, 5624-5626]
- 7 Nov · Name · *"Needs a better name"*, then *"Use railway names in future"* · Safe Hands became Crossover · STANDS: the pack's names are railway names from here on [H:5534-5537]
- 7 Nov · Closing weeks apart on Crossover · *"Middle ground is a reworking of common ground to make it a gentle change between weeks. As people don't want to do several weeks of closes. How possible is it to do the same to crossover?"*, shown the costs: *"Do it"* · Level Crossing · STANDS (shortlisted 8 Nov; the wish became the design target that day) [H:5678-5680]
- 7 Nov · Both Ways and Fine Tune cut · *"Please cut both ways and fine tune from the links 26 pack. Do all the necessary work regarding that, then give me the links 26 zip"* · STANDS [H:5865-5867]
- 7 Nov · **Balanced V5, V6 and V7 stay whatever they score**: "their author's roster and two variations of it" (the record's words) · CHANGED for V5, discarded 9 Nov on the owner's word [H:5865-5866, 7298]
- 7 Nov · *"Do the v7 week lay out again"*, then of the two layouts *"Do A as Balanced V8 and B as Balanced V9"* · STANDS [H:5993-5995]
- 7 Nov · *"Put all the Balanced proposals in their own subfolder"* · inside the 30-day folder, not beside it, because all five buy 30 days off [H:6120-6125]
- 7 Nov · Search V8/V9 further · *"Did you say you think you can add 1 more in the score by searching further? If so, do it. Exhaust the possibilities"* [H:6159-6161]
- 7 Nov · 24-line work removed · *"Would it cause any damage to lose the links 24 work from the repo now, that is no longer of use?"*, then *"Do it, but carefully. Don't break anything. Then bug and regression check that work"* [H:5781-5783]

**Staffing, hours, the ticket office**
- 6 Nov · Move the Saturday hour onto one floor late · *"1. Yes, but does this increase the number of shift times? 2. Leave for now. 3. No 4. Why would you cut it down?"* = (1) yes to paying the 22:30 office's hour back from one floor late; (2) today's Saturday office left at 22:00; (3) the read-me does not ask managers which link goes to colleagues; (4) the "at a glance" slide stays whole · STANDS [H:4933-4937]
- 6 Nov · Sunday office finish · *"Sunday ticket office shifts can either finish at 22.00 (that gives them 20 minutes to cash up) or 22.30 adding 1 extra to the floor"* · STANDS in S5; but see section 5, every design must use 22:30 to make S3 [H:4936-4937, 4975-4978]
- 6 Nov · Office hours recorded from National Rail's page (owner sent a screenshot): 06:30–22:10 Mon–Sat and bank holidays, 07:30–21:40 Sunday. They had never been written down, "which is how the Saturday close came to be set at 22:00" · STANDS [H:4915-4917]

**What colleagues and managers are told**
- 6 Nov · Cover weeks (early or late, and how much notice): *"Leave this one for now"* · left open, the sheets' "any turn" unchanged [H:5061-5064, 5284-5285]
- 6 Nov · Middle Ground's row that ended "— but a larger change of start": *"Reword"* · now gives both sides and calls it a preference: the hardest weeks apart, or steadier start times [H:5071-5075]
- 6 Nov · At-a-glance slide with many rows: *"Why would you cut it down?"* · kept [H:4934, 5078]
- 6 Nov · Who chooses: how the choice is made is for S. Silva, who leads the change, to say; the read-me must not say "the chosen link" nor ask colleagues "which they prefer" · STANDS [H:5066-5069]
- 7 Nov · On the outside review's four changes: *"Do the other work to the links pack apart from the shortlist change"* · fatigue headline qualified and other designs given their own sheet; bringing Crossover or Level Crossing onto the shortlist was "the owner's and S. Silva's" (done 8 Nov for Level Crossing) [H:5951-5952, 5971-5972]
- Waiting on owner and S. Silva 6 Nov: whether 30 days off is required of every shortlisted link (Even Step and Short Run gave 28, four weeks for 15) · resolved in effect 8 Nov: all three new ones give 30 for 14 [H:5281-5283; 6325 section]
- Green legend: the owner wanted weekends and the train fit named in it [H:5275]

---

## 2. TRIED

### 2a. Designs

- **Balanced V5** `MB-26-V5` · in pack 6 Nov · an outside author's one-page roster, "grouped 06:20 and 08:00 starts", 15:45 weekday closers · 9/9 rules, 30 days for 14, four weeks for 14, 218.6 days, shortest rest 13h 50m, max run 5 (10 worst), fatigue 0 (up to 4, one a 58h 35m week), ~12 full weekends a year, weekday fit 50.4, 22 single rest days a year, 7 of 21 weeks on one shift time, 3 mixed weeks, change of start 4h 06m · league 53.7, last · discarded 9 Nov as last on both leagues [H:4680-4687, 4702]
- **Balanced V6** `MB-26-V6` `1818a1c2` (drawn as Relief Point `RP-26-V5`) · V5 with a 15-minute weekday handover: three 07:30–16:00s to three 15:45 closers · differs from V5 only in the weekday: weekday fit 40.0 (V5 50.4), shortest rest 14h 20m (30 min longer), one more new shift time, change of start 4h 08m; heaviest week 42h 55m · league 56.4, then 56.3 · kept; shortlisted 8 Nov (its closing weeks are apart, which this league could not see) [H:4668, 4685-4687, 5112-5132]
- **Balanced V7** `MB-26-V7` `75e9e7f3` · 6 Nov · V6's duties exactly, new weeks on Grand Tour's rest days · against V6: worst leave stretch 20 (19), average 23.4 (23.5), fatigue up to 1 (4), worst run 7 (10), six-day weeks 0 (3), full weekends 7 in 26 (6), single rest days 12 a year (22), weeks on one time 13 (7), change of start 2h 33m (4h 08m), mixed weeks 3 (3), heaviest 42h 55m (same), lightest Mon–Sat 24h 00m (24h 30m), with Sundays 30h 15m–42h 55m (24h 30m–50h 55m) · league 77.2, 20th of 22, inside every range so nothing else moved · **relaying the weeks alone was worth 21 points** · kept [H:5112-5140, 5148-5151, 5974-5975]
- **Set Fair** `SF-26-T9` `387ad295` · 7 Nov, deleted the same day · two 06:20–13:45s and three 15:45 closers every weekday, on Short Openers' rest days, **12 shift times, the fewest of any design then** · fatigue 0 fixed and 0 worst, run 6 worst, 19 of 21 one-time weeks, change of start 1h 06m, leave 30/19/14, fit 32.9 · 17.6 · 29.2, rest 14h 35m · league 88.3, first by 1.6 · **deleted though top of the league, because its three weekday 07:15–15:45s leave as the three 15:45 closers come on** · its Saturday, Sunday and rest days live on in Crossover and Level Crossing [H:5296-5317, 5432-5449, 5516-5519]
  - Weekday 7,400 min: 06:20–13:45 ×2, 06:20–14:20 ×2, 07:15–15:45 ×3, 11:00–19:30, 14:00–22:30 ×4, 15:45–23:55 ×3. Saturday 7,100: 06:20–14:45 ×2, 06:20–14:50 ×2, 07:15–15:45 ×3, 14:00–22:30 ×2, 14:30–22:30 ×2, 15:15–23:55 ×3. Sunday 5,010: 07:15–15:45 ×4, 09:00–18:00, 14:30–22:30 ×2, 15:15–23:25 ×3 [H:5418-5424]
- **Set Fair variants, fewer shift times** (each met the whole brief; scored alone beside the pack) [H:5353-5371]:
  - 11 times, 5-time weekday (a fourth 07:15–15:45 for 11:00–19:30): fit 36.9·17.6·29.2, 86.3, 3rd; change of start 1h 54m, one of today's times fewer.
  - 11 times, Saturday's second new time shared with Sunday (08:30–17:30): 32.9·23.2·33.2, 86.0, 3rd; three 9-hour earlies every Saturday.
  - 10 times, both: 36.9·23.2·33.2, 84.2, 11th.
  - 9: **not possible** (2c).
  - All but nine keep weekday 07:15–15:45s (three or four), so they have the changeover Set Fair was deleted for [H:5300-5301].
- **Crossover** `CO-26-T10` `6596c0d9` (first Safe Hands `SH-26-T10`) · 7 Nov · Set Fair with a weekday in which **no early finishes between 15:00 and 16:00**: two 07:30–16:00s stay for the closers' first 15 minutes, a fifth 06:20 opener (06:20–14:50) covers the morning · 13 times (6 new), fatigue 0·0, run 6 worst, rest 14h 20m, 19 one-time weeks, change of start 1h 31m, leave 30/19/14, fit weekday 31.4, Saturday 17.6, by days 29.1, four closing weeks together (lines 17–20) · league 87.3, 1st, +0.6 on Common Ground · discarded 9 Nov: Level Crossing is its duties and rest days with closing weeks apart [H:5521-5532, 5539-5591, 5511-5514, 5684]
  - Weekday 7,400: 06:20–13:45 ×2, 06:20–14:20 ×2, 06:20–14:50, 07:30–16:00 ×2, 11:00–19:30, 14:00–22:30 ×4, 15:45–23:55 ×3; Saturday and Sunday as Set Fair's [H:5562-5568]
- **Crossover's rejected handover options** (on Set Fair's rest days, every requirement held) [H:5539-5554]:
  - three 07:15s moved to 07:30–16:00: 13 times, 86.2, 3rd; weekday fit 37.3, because three fewer are on the floor 07:15–07:30.
  - moved to 07:45–16:15: 84.9, 9th. Moved to 08:00–16:30 (today's time): 84.0, 11th.
  - re-searched weekday, six times (three 07:30–16:00s, fifth 06:20 opener, no 11:00–19:30): 12 times, 85.5, 9th.
  - seven times with 11:30–20:00 (best weekday fit, 30.8): 86.6, 3rd. Taken instead: today's 11:00–19:30, 87.3, a familiar time beating a closer fit.
- **Level Crossing** `LC-26-T10` `32241e32` · 7 Nov · Crossover's duties and rest days, weeks chosen again so no two closing weeks are in a row (lines 3, 9, 17, 20) · costs: 18 of 21 one-time weeks (19), change of start 1h 34m (1h 31m), most in seven days 50h 30m (50h 10m); all else Crossover's; 06:20 weeks up to three together · league 86.8, 2nd · **kept; shortlisted 8 Nov and first in the league since** [H:5682-5692, 5698-5716]
- **Level Crossing's rejected layouts** [H:5698-5715]:
  - Middle Ground's objective, 19 one-time weeks: closing weeks 1 in a row, change of start 2h 00m, 86.8.
  - same with 18: 06:20 weeks 2 in a row, 2h 02m, 86.4.
  - closing weeks only, 17 weeks: 1h 26m, 86.6; not taken because a week beside a closing week has a closing duty in it.
  - closing and 06:20 weeks, early/late weeks free, 18: 4h 25m, not scored; near today's 4h 00m.
- **Balanced V8** `MB-26-V8` `9ac65459` · 7 Nov · V7's duties, every rest day chosen again · 19 of 21 one-time weeks, 0 mixed, runs 4 (6), change of start 1h 39m, heaviest 42h 30m, fatigue 0 (0), worst run 6, leave 30/23.5/20 and **four weeks for 13**, single rest days 12 a year, FF15 4 in a row, FF17 12·12 · league 84.7, 10th of 24 · kept; three closing weeks in a row, so V10 (8 Nov) lays it again [H:6026-6046, 6614-6616]
- **Balanced V9** `MB-26-V9` `8c679ae2`, then `e2b7d945` · 7 Nov · same duties, runs held to 3 (4) with 2 mixed weeks · 18 of 21, change of start 1h 51m, four weeks for 13, fatigue 0 (0) · 83.1, then 83.3 after weeks 13 and 15 swapped Saturday lates (heaviest 42h 40m → 42h 30m), 16th; cost: new-to-learn times now fall in 15 of 21 working weeks, not 14 · kept [H:6026-6055, 6222-6235]
- **V8/V9 rest-day alternative with no mixed week and V9's runs** · only fits without the 55-hour rule: 79.9, a 56h 30m week if a cover week falls badly, 7 in a row, 14 of 21 one-time weeks, change of start 3h 19m · dropped; the full model could not repair it in 15 min. With one mixed week the duties do not fit even without the 55-hour rule [H:6212-6218]
- **The nine deleted** (what each was) [H:4744-4754]: Second Nature `SN-26-F2`, first 26-line design; Second Wind `SW-26-F1`, it with weekends spread; Second Sight `SS-26-F1`, fresh search with weekends spread; Second Gear `SG-26-H1`, Second Look's restart on table H1; Quiet Friday `QF-26-C1`, a 217-day what-if; Same Again `SA-26-S1`, today's link with six weeks added; Well Kept `WK-26-S2`, that tidied; Little and Often `LO-26-EXT`, a 26-week Word roster, **over the 219-day ceiling**; Quarter Past `QP-26-EXT`, a one-page roster, in the pack a few hours. Five-Day Flow `FDF-26-C1` (outside reviewer's reordering of Second Sight) was never shipped [H:4770-4773].
- **Both Ways** `BW-26-T3` `2cb2d145` · 13:35 or 13:45 every weekday and a 16:00 closer · league 81.9, 21st of 24; average place over ten readings 18.7 of 21, the lowest; last on two readings · cut 7 Nov [H:5869-5876]
- **Fine Tune** `FT-26-H1` `702d7a15` · an outside reviewer's reorder of Second Gear · 82.7, 17th; average place 17.6, fourth lowest (Open Return 17.9 and Second Look 17.7 were lower) · cut because, like Both Ways, it was alone best at none of the twenty measures [H:5869-5877]
- **Short Run on 6 Nov, against why it was shortlisted** (colleagues had seen it): 15th of 21, but the closest weekday fit and the shortest weekday lates in the pack, shared only by its own family, each of which works six days in a row on the fixed duties where Short Run works five [H:4927-4929]
- **Lineage facts worth keeping:** Next Step has Even Step's shift times with three weekday ones retimed, laid on Home Grown's weeks (60 of 182 cells differ from Even Step, 8 of them rest days); Fair Share differs from Next Step on Sundays only, 7 cells; Grand Tour is Fair Share's duties in different weeks; Common Ground is on Grand Tour's weeks, not today's; Short Openers is Open Return with weekday 06:20s finishing by 14:20, closers at 15:45 and two weekday lates 15 min shorter to keep 7,450 min [H:4807-4809, 4823-4825].

### 2b. Changes measured on every design

- **The Saturday 22:30 office's hour, first remedy (A):** both floor lates cut 22:30 → 22:00 on sixteen designs. It left the floor at four in the 22:00 hour where it was five, and S3's five made only with both office lates cashing up. Rule met as written; today has two on at 22:00 on a Saturday [H:4876-4879]
- **Second remedy, applied the same day:** take the whole hour off ONE floor late. Fourteen designs: one 14:00–22:00 back to 14:00–22:30, the other to 14:30–22:00 or 13:30–21:00, both worked today; Common Ground and Middle Ground: one 13:30–22:00 to 14:00–22:30. 30 cells on 16 designs, all Saturday. Result: five on the floor to 22:30, six on at 22:00, one *new* shift time fewer on the fourteen, Saturday fit closer on twelve (Common Ground and Middle Ground 11.9 → 9.8; Home Grown 16.4 → 14.7), 0.1 weaker on Short Run's family; every one gained in the league, most 0.8–1.0; no rule, rest, run, weekend or leave figure moved [H:4881-4913, 4939-4972]. Which line got it: the closer Saturday fit with no new fatigue warning (on Even Step the other line added one) [H:4898-4899]
- **Emptying the Sunday office at 22:00 in the model:** every Sunday fit moved 0.2–0.4 (Common Ground 28.2 → 28.6, Even Step and Short Run 29.0 → 29.2, today 71.7 → 70.2); no rule changed [H:4919-4923, 4979-4980]
- **Weekday earlies finishing 15:00–16:00 across 23 designs:** twelve have them: In Step 4 a weekday; Common Ground and Middle Ground 3 (07:00–15:30s, gone before the closers arrive); Closing Time, Even Keel, Even Step, Fine Tune, Home Grown 2 (07:15–15:45); Clean Slate, Fair Share, Grand Tour, Next Step 1. Eleven have none and keep two or three earlies to 16:00 or later. Measured, nothing changed [H:5617-5626]

### 2c. Asked and found impossible (proved, and under what conditions)

- **Runs 3 (5) with no mixed week on V7's duties and Grand Tour's rest days:** `exact-rota.py MIXED=0 BF=3 BW=5` proves no rota in a second. Best without mixing: 17 one-time weeks and 1h 30m change of start, but runs 5 (7) [H:5103-5110]
- **Nine shift times under the two-13:45s brief:** proved. No four-time weekday pays 7,400 at all; each of the ten five-time weekdays leaves a Saturday needing two new times (every table, earlies up to 9h, 275 pools each); Sunday's 23:25 closer is always new. So ten is the floor (`final-table.mjs`) [H:5369-5371]
- **A 7,100-minute Saturday using only the week's own times, or with one new:** none exists; two new is the fewest: 06:20–14:45 and 15:15–23:55, fit 18.5 [H:5347]
- **A Sunday on the week's own times with five earlies:** two new times is the fewest, 09:00–18:00 and 15:15–23:25 (fit 31.2; 09:00–17:30 33.3, 08:00–16:30 43). With only the 23:25 closer new: four closers (88.7) or 11:00–19:30 as a fourth time (50), both with four earlies where every 30-day layout has five [H:5348]
- **The two better-fitting weekdays (28.7 and 30.0) as whole weeks:** thirteen times each, proved over every table: neither has an early that can be worked on a Sunday, so its Sunday needs three new times [H:5349]
- **14h 35m shortest rest on Short Openers' rest days with 07:30–16:00s:** infeasible (`REST=875`); a 16:00 finish before a 06:20 start is 14h 20m and no layout avoids one. Later V8/V9 table: 4 rests under 14h 35m remain in 10 min (a search result, not a proof) [H:5555-5557, 5716, 6202]
- **20 one-time weeks on Crossover's table and rest days:** not possible (record says so without the run) [H:5559]
- **19 one-time weeks, closing weeks apart, under 2h 00m change of start on Crossover's rest days:** proved the least even with early and late weeks free [H:5707-5708]
- **No two 06:20 weeks touching on Crossover's duties:** at least one pair touches on some weekday in every layout, at a change of start of 3h 24m–4h 25m: five 06:20 starts a weekday and only two 07:30s to put between them [H:5711-5715]
- **V6's duties on Short Openers' rest days with 14h 20m rest:** infeasible even with every other rule loosened; one rest is forced: Sunday 09:00–18:00 then Monday 07:30 = 13h 30m. That Sunday duty needs a week with Monday off and no 06:20 the Saturday before; the only early week with Monday off follows a 06:20 Saturday, because both 08:00–16:30 Saturdays are needed before cover weeks [H:6002-6007]
- **V9's runs (3, 4), no mixed week, 6 single rest days:** rest days exist; the duties fit them only without the 55-hour rule [H:6212-6213]
- **NOT proved, only not found:** 5 single rest days on V8/V9 (6 found, lower bound never left 0; without the leave rules it finds 4); V9 with 0 or 1 mixed week in the full model (undecided); any better V8 or V9 [H:6166-6168, 6204-6211]
- **"No worst stretch of 20 with the 55-hour rule" was NOT impossible:** see section 4 [H:5393-5396, 6020-6024]

---

## 3. METHOD

- **The order that made Set Fair, then Crossover** [H:5328-5416, 5539-5571]: (1) write the brief down line by line with a stated reading of each, "so that each reading can be overruled"; (2) do the minutes arithmetic by hand to find what the weekday must total and what that forces on Saturday; (3) exhaustive weekday table search at every plausible total and number of times; (4) Saturday on the week's own times, letting in as few new times as possible; (5) Sunday the same, with the number of earlies the rest-day layout needs; (6) lay the table on the rest days of a design already known to give the leave; (7) score beside the pack; (8) try every way down in number of times and score each; (9) commit the grid and a `FIX=` line that checks it.
- **Table search recipe** (`tools/final-table.mjs`): weekday `CLS=weekday TOTAL=7400 FIXED_FREE=1 REQUIRE=06:20-13:45 REQUIRE_N=2 REQUIRE_MAX=2 ONLY_REQUIRED_EARLY_FINISH=1 EARLY_HI=510 HI=510 LATE_MAX=0 AT22_STRICT=1 EARLY_START_MAX=09:00 LATE_START_MIN=11:00 TODAY=1 CLOSERS_MAX=3 MAX_TURNS=6 TOPN=40 TOPN_OUT=…`. For an early-to-closer handover add `EARLY_HANDOVER=1` (no early finishes 15:00–16:00; off by default) and `MAX_TURNS=7` [H:5409, 5652, 5659]
- **Reusing the week's own times:** `KNOWN=<comma list>` with `NEWPEN=n` charges n on the fit for each time outside the list; `POOL_ONLY=` limits the pool outright; `EARLIES=n` fixes how many earlies; Sunday needs `SUN_PLAN=1 LO=480 HI=540` [H:5347-5348, 5411-5412, 5500]
- **Laying weeks** (`tools/exact-rota.py`): `SKELETON=<grid>` holds that grid's rest days; `OBJ=both` for a first valid rota, then `HINT=<it> OBJ=step ONE_MIN=19` for the gentlest change of start. Floors used for Crossover: `H55=3300 LV_BEST=30 BEST_LEN=30 LV_FOUR=14 LV_WORST=19 FF11_FIXED=10 ISO=6 HEAVY=2550 LIGHT=1530 REST=860`. 240 s then 200 s [H:5660-5661]
- **Closing weeks apart, duties and rest days kept:** `SKELETON=<parent> OBJ=gentle GENTLE_STARTS=15:45 GENTLE_SHARED=0 ONE_MIN=18` + the parent's floors: optimal in seconds. Naming only 15:45 in `GENTLE_STARTS` leaves the 06:20 weeks alone; `GENTLE_SHARED=0` drops the term that buys variety at the cost of change of start [H:5754-5766]
- **When the leaders' rest days will not take your duties** (V8/V9): run `OBJ=rest` with the rest floor off to see which single rest is forced; free only the implicated weeks with `SKELETON_FREE=<lines>`; get one valid grid; then free every rest day and let the whole model climb from it. From nothing it found no first rota in ten minutes. Nine steps, in `exact-rota.py`'s header [H:6002-6009]
- **Mixed weeks:** `MIXED=n` allows up to n weeks mixing earlies and lates, runs held by `BF=` (fixed duties) and `BW=` (with cover weeks beside); set `BLOCK` wide; refuses `FAMILY=1` with it [H:5107-5110, 5187-5190]
- **Trade as the league trades:** `OBJ=league` weighs the remaining measures at the league's own slopes in one run; `OBJ=iso` climbs single rest days [H:6183-6185]
- **Ask the smaller question first:** `rest-days.py` holds only which days are worked. What it rules out is ruled out everywhere; what it allows may still fail with real duties [H:6207-6208]
- **Exhausting a design** meant: league objective 20–40 min; fewest single rest days; lightest heaviest week; longest shortest-rest; re-laying each pair of neighbouring stretches between cover weeks with the other three held (five pairs, 10 min each); asking outright for the next figure. Gain on two designs: 0.2 points on one, none on the other [H:6163-6205]
- **CP-SAT need not return the same layout twice**, so commit the grid and check with `FIX=<grid>` and the same floors; feasible = the claim holds [H:5405, 5760-5761]
- **Say what a relay keeps "by construction":** count the duty table from the parent's grid; any rota laid from it has the same staffing, fits, contract and handover, and only the weeks need judging [H:5086-5090]
- **Compare one with its parent by** `factors-like.mjs parent.json child.json` for every fatigue value, plus the sheet and the league [H:5775-5776]
- **Paying back minutes when one duty lengthens:** keep each day's minutes and nothing else moves (contract, days, leave). Prefer one whole hour off one late, returning to a time worked today, over half an hour off two [H:4881-4900]
- **Deleting a design safely** [H:4756-4791, 5881-5932]: check what duty tables, templates and rest days other designs still use, and keep those; make the build refuse the deleted name (`DELETED`) and the retired one (`RENAMED`); record the league in all ten readings before and compare after; keep the history section, marked; remind that a copy imported into the app's Links designer is separate.
- **Removing the 24-line folder:** find every live reader first, move eight files, record every output, delete, rebuild from a fresh checkout, then take each kept file away in turn to see that its reader stops with a named error (ten cases, none carried on) [H:5790-5816, 5847-5857]
- **Checks run after every change:** fingerprints (`npm run sheets:check` now), `npm run selfcheck`, and here `deck-check.mjs`, `leave.mjs --check`, `newlink-data.mjs --check`, `pack.py` [H:5503-5507, 5925-5927]
- **Mutation:** put the fault in on purpose and see the build stop ("no 55-hour week" put on Grand Tour; a name put back in the read-me; a word list cut to six) [H:4719-4721, 4782-4784, 5966-5968]

---

## 4. MEASURES AND TRAPS

- **Not found ≠ impossible.** With the 55-hour rule held, a worst leave stretch of 20 was not found by the whole model in 20 minutes, and freeing 4, 6 then 8 weeks round the one stretch was proved impossible *on Short Openers' rest days only*; Set Fair's section is headed "19, not 20". Hours later the same model found 20 in ten minutes, started from a grid that already met the rule at 19 [H:5393-5396, 6020-6024]
- **The league did not see closing weeks at all** in this period: Crossover, with four together, ranked above Level Crossing. Reweighted 8 Nov [H:5700-5703; corrected at 6747]
- **Top of the league is not workable.** Set Fair led by 1.6 and in all five main readings, and was deleted for a changeover no rule, sheet or score measures [H:5296, 5451-5458]
- **Joining and leaving move other scores only through the ranges.** A design inside every range moves nobody's score, only places (Set Fair, Crossover, Level Crossing, V7; Both Ways and Fine Tune leaving). An outlier moves all: V5/V6 joining *raised* every other score 1.3–2.4; V8/V9's four weeks for 13 took 0.46 from each design needing 14 and nothing from those needing 15 [H:4689-4690, 5476, 5892-5894, 6063-6065]
- **A reference row can carry the scale:** the 24-line Familiar Nine sits in the main league's range (`REF_IN_RANGE=1`); without it all 24 scores and the order changed (Crossover +0.32) [H:5802-5803]
- **Ten readings, different winners.** Weighted as before 31 Oct, Set Fair was 3rd and Crossover 10th: that weighting does not count the 55-hour week and averages the three days' fits, so one Saturday counts as much as five weekdays. In Step was first there while about 16th–18th on the main one [H:5472-5474, 5593-5606, 5614-5615]
- **Places that turn on hundredths are not printed:** Even Step 4th by 0.02 over Fair Share [H:4704-4705, 4713-4714]
- **The table search's fit is not the sheet's fit.** Set Fair's tables scored 32.6 · 18.5 · 31.2 in `final-table.mjs` and 32.9 · 17.6 · 29.2 on the design; Crossover's weekday 31.7 and 31.4. Reason not given: compare like with like only [H:5345-5348, 5358, 5552-5554, 5654]
- **`ONE_MIN` over-counts when mixed weeks are allowed:** it counts Monday–Friday on one time; the sheets also want the weekend duty of the same kind. V7: solver 15, sheets 13. V9: solver 19, sheets 18 [H:5187-5190]
- **55-hour "up to" is not a ceiling.** It takes a cover week's four duties at 8h (32h, where the contract counts 35) and its Sunday at 8h. At 8h 45m each for the four and Sunday still 8h: Common Ground 57h 00m → 60h 00m, Even Step 56h 45m → 59h 45m, Short Run 56h 50m → 59h 50m; with the Sunday at 8h 45m too, Common Ground would be 60h 45m. No design changes side of 55 either way. A first wording said "if each is 8h 45m", which was wrong for the figure printed [H:5049-5059, 5207-5210]
- **"No fatigue warning even if a cover week falls badly" claimed more than was tested.** Tested: four duties worked together, wherever they fall Monday to Saturday, at 8h and again at 8h 45m, the Sunday worked as overtime. Say "in any cover-week placement tested" [H:5953-5959]
- **The best case of the 55-hour row** has to be taken over all 15 placements of four days in six, not three blocks (Even Keel 49h 00m → 48h 50m); no worst case moved [H:5217-5218]
- **"A single rest day never gives 48 hours" was false.** Both Ways: Saturday 06:20–14:50, Sunday off, Monday 16:00–23:55 = 49h 10m. The count uses two rest days together as a convention, so it can only overstate a run; no design's FF11 warning would change. The only such case in 21 designs; none after Both Ways went [H:5029-5038, 5914-5915]
- **Two "most hours in seven days" figures for Crossover:** 50h 10m in its and Level Crossing's own comparison, 50h 30m for both in the outside review's "cover week placed badly" row. The record does not say how they relate [H:5690-5691, 5775-5776, 5947]
- **A run figure can hide six-day weeks.** V6's longest run is 5 days, and it still has three six-day weeks; V7 has none [H:5122-5123]
- **The range of weekly hours needs both readings.** V7's Mon–Sat range is wider than V6's by 30 min but with Sundays it is far steadier (30h 15m–42h 55m against 24h 30m–50h 55m); the first report said nothing was lower but one figure and missed the second [H:5134-5140]
- **"Every floor is V6's own or stricter" was wrong twice**: one was looser (`GAP=7` where V6's longest gap is 6), harmless because V7's came out at 5. Read floors back against the parent's sheet before saying it [H:5092-5101]
- **"One late finishing at 22:00" does not count as on at 22:00** (S3) [H:4976-4978]
- **"What is closing" by most common duty:** a week with a closer or two but another duty more often is not a closing week; a tie decides nothing. Middle Ground's "no two 06:20 weeks fall together" was passed as true here on 6 Nov; on 8 Nov it was withdrawn, because it held only when week 20 (two 06:20s, two 07:00s) was read as a 07:00 week. "No two closing weeks" stands [H:4826-4828; corrected at 6672 section, point 2]
- **Even Step's 06:20–14:50 and 07:15–15:45 "worked today only on a Saturday and a Sunday"** read as both on each: today 06:20–14:50 is Saturday only, 07:15–15:45 Sunday only [H:4731-4735]
- **Says-less-than-it-looks wording found false by an independent reader, not by any tool:** "Next Step is Even Step with three weekday shifts retimed" (60 cells differ); "biggest change of start" (only of the three); "about 26 a year each" (26 in all: about 20 and 6) [H:4796-4814, 5184-5186]
- **"About the same" needs one band everywhere:** within 5% of today's; four different comparisons had the same score closer on one page and level on another. V5's weekday 50.4 against today's 52.0 became "about the same" [H:5213-5216]
- **Two lengths of Saturday closer** (V5/V6: from 15:00 and from 15:15) must be compared by the longest, or the design is credited with the shorter alone [H:4710-4712]
- **Breaks of three days or more:** today's 13 are three- *or* four-day; one card compared only three-day ones [H:5237-5238]
- **Middle Ground's `FIX=` line no longer returns OPTIMAL**, because its grid had the 22:30 office put in and its duty table did not. A later rule change to a grid leaves its table stale; the retained old tables F, H1 and Quarter Past's still had the Saturday office at 22:00 [H:4760-4763, 5756-5758]
- **The exact model could not hold** Long Break, Second Edition, Second Look, Balanced V5 or V6 even with rules loosened, so `H55=` was checked on 17 designs only [H:5383-5388]
- **06:20 starts were counted as a cost** in this period (Next Step's "70 a year against 60") [H:4841-4843]; reversed 8 Nov: most colleagues prefer them, so it is neutral or a gain [H:6712]
- **S. Silva's document quoted figures for "13 proposals"**: after the 22:30 change familiar times read 46%–75% (was 54%–91%), because no proposal works today's 14:30–22:00 any more [H:4850-4854]

---

## 5. RULES OF THUMB

**The arithmetic (26 lines, 44,100 Mon–Sat minutes, 89 duties = 15 a weekday + 14 on Saturday)**
- Weekday total × 5 + Saturday = 44,100. Every 5 minutes off each weekday puts 25 on the Saturday [H:5337-5338]
- Nine weekday duties are fixed by a brief like this one (office four, two 13:45s, three 15:45 closers = 4,340 min); six more at 8h 30m give 7,400, **the most a weekday can pay with nothing over 8h 30m** under it [H:5329-5331]
- That leaves 7,100 for Saturday, averaging 8h 27m: the office four and three 15:45 closers take 3,450, the other seven would need 521 min each, over 8h 30m. So **short weekday finishes mean a long Saturday**: either closers from 15:15 (8h 40m) or 9-hour earlies [H:5333-5338]. Common Ground, with one 13:45, has 7,435 and 6,925 and a Saturday fit of 9.8 against 17.6 [H:5331-5333, 5946]
- A second 06:20–13:45 a weekday where Common Ground's second 06:20 runs to 14:20: 20 finishes before 14:00 a year each instead of 12, with a weaker Saturday (fit 17.6 against 9.8, an 8h 40m closer against 8h 10m) [H:5331-5333, 5944-5946]

**Shift times**
- **An early used on a weekday can only be reused on Sunday if it starts at 07:15 or later**; 07:15–15:45 is the one that serves both. A 07:00 or 06:20 cannot be worked on a Sunday, which opens 07:15 (and a Sunday duty must be 8 to 9 hours, S8) [H:5345]
- **Sunday always needs its own closer time** (23:25); the 30-day rest-day layouts all have five Sunday earlies and seven Saturday ones [H:5346, 5348]
- Twelve was where fewest times and best score met; each time removed below that cost about 2 points (weekday fit, or 9-hour Saturday earlies) [H:5353-5368]
- From six to five weekday times the fit went from about 30 to 36.6; a seventh gained only 1.1–1.7. Best weekdays found at 7,400: 28.7 with a 9-hour late (11:15–20:15), 30.0 with nothing over 8h 30m (07:00–15:30, 11:30–20:00); at 7,415 and 7,430, 30.4 and 30.9; every other total from 7,400 to 7,550 fits 34 or worse [H:5344]
- A time worked today can beat a slightly better-fitting new one (11:00–19:30 over 11:30–20:00: +0.7) [H:5549-5550]

**Handover to the 15:45 closers**
- 15:45 closers and 07:15–15:45 earlies leave together. To overlap, earlies must run to 16:00. Moving all the 07:15s to 07:30 thins 07:15–07:30 (fit 32.9 → 37.3); better to move two and add a fifth 06:20 opener, giving 31.4 [H:5539-5554]
- Price: 16:00 finish to 06:20 start caps the shortest rest at 14h 20m, where the others get 14h 35m [H:5555-5557]
- No rule asks for it: S7's handover is from someone already on the floor, which the lates give every design [H:5624-5626]

**The 55-hour week is decided by rest days, not by times**
- A cover week placed Monday to Thursday with its Sunday is 40 hours in five days, leaving 15 for the Friday and Saturday before it. Two working days cannot fit in that, so **one of the two must be a rest day before every cover week** [H:5376-5378]
- Of 22 designs exactly the three with that (Short Openers, Open Return, Second Look) never carried the warning. Grand Tour's rest days, shared by Common Ground, Middle Ground and V7, cannot: lines 26, 5 and 20 work both days before a cover week [H:5379-5382]
- Short Openers' rest days are the ones to start from for 30 days + no 55-hour week; price: worst leave stretch 19 (as today) and up to 10 shifts between two-day breaks. V8's give 20 and four weeks for 13 [H:5389-5392, 6032-6033]

**Layout against duties**
- Same duties, new weeks: V6 to V7 +20.9, V7 to V8 +7.9. **Look at the weeks before the duties**; but the duties set a cap. V7 was 10.1 behind Crossover: about 7 layout, about 3 duties (weekday fit 40.0 against 31.4, fewer of today's times); "about 85 at best" was forecast, and V8 came to 84.7 [H:5974-5983, 6057-6061]
- With duties fixed, staffing rules, train fit, late finishes, long earlies, closing shift length, familiar times and contracted days cannot move; only weeks on one time, mixed weeks, change of start, single rest days, runs, rests, heaviest week, leave and fatigue can [H:6170-6181]
- Value of what a layout can still move, in that league: single rest day 0.42 each; mixed week 0.40 each; every rest at 14h 35m 0.33; ten minutes off the heaviest week 0.17; ten off the change of start 0.15 [H:6176-6181]

**What pulls against what**
- Keeping closing weeks apart costs weeks on one shift time or change of start: on Crossover's weeks 19 one-time weeks cost 2h 00m, 18 cost 1h 34m (closing weeks together: 19 and 1h 31m). **Giving up one week is the cheap way** [H:5698-5708]
- Keeping both closing and 06:20 weeks apart needs other starts to put between them: possible with four 06:20s a weekday, not cleanly with five [H:5711-5715]
- Short runs of earlies or lates (3) with no 55-hour week cost mixed weeks: V9's two [H:6220]
- More weeks on one shift time and a smaller change of start trade: Set Fair 20 weeks 1h 35m, 19 weeks 1h 06m, 18 weeks 58m, scores within 0.2 [H:5398-5404]
- A lighter heaviest week (42h) was possible only at 17 one-time weeks, 0.3 lower [H:5403]
- The leave rules hold up single rest days: 6 with four weeks for 13, 4 without the leave rules [H:6209-6211]
- 30 days for 14 comes from the rest-day layout; Second Look's could buy 27 at best [H:5391-5392]

**Sunday office**
- S5 lets the Sunday office lates finish at 22:00 or 22:30, but **every design here must use 22:30**: S3's five on at 22:00 count them, and finishing at 22:00 does not count. A 22:00 finish needs somebody else rostered past 22:00 [H:4975-4978]

---

## 6. PEOPLE AND PROCESS

- **S. Silva leads the change**; the pack must not read as if the choice were made or the developer in charge. Speaker notes that argued ("the whole pitch", "the aim tonight", "three carry the case") were rewritten; "has been independently checked" became "come from the same rota calculations as the proposal sheet"; the colleague cover went from "Our new link — what changes for you" to "A new CEA link proposal — what would change for you"; managers' slide 9 says "Not yet through the roster office" [H:5228-5236]
- **S. Silva's own rules document** (outside the repository) had to be corrected separately when S5 changed; its quoted figures were re-measured only after the method had reproduced every old one [H:4847-4854]
- **Outside reviewers** checked the pack four times in two days, each time finding the numbers right and the words wanting: Next Step's costs understated; Sunday office wording; the 48-hour line; the 55-hour "ceiling"; the fatigue claim. Every finding was checked against the grids before being accepted; suggestions were put to the owner when they touched the choice [H:4832-4845, 5002-5078, 5204-5210, 5936-5972]
- **A reviewer read "but a larger change of start" as steering**; a row that names a cost with no gain takes a side. State both and call it a preference [H:5071-5075]
- **Independent readers find what tools cannot:** mechanical checks all passed while two sentences were false and several ambiguous [H:4795-4798]; four separate readings split by figures/words and by printed pages [H:5197-5203]
- **An outside roster is kept as its author drew it** and improved in new versions that say what they keep (V5 → V6 → V7 → V8/V9), each headline naming what it has and no other design [H:4673-4676, 5146-5147, 6091-6095]
- **Offering, not deciding:** measured options were put with costs and the owner chose ("Yes", "Do it", "Do A as…"); alternatives not taken were recorded. The design top of the league was overruled once, for the changeover, and a layout with more one-time weeks turned down once, for its long runs [H:4881, 5103-5107, 5516-5519, 5678-5680]
- **Errors reported to the owner after the fact:** V7's missed lower figure was reported the day it was found [H:5138-5140]
- **Declining with a reason:** a list of what was not changed and why was kept [H:5268-5278]
- **Colleagues had seen Short Run** (3 October's version), which is why it was on the shortlist though 14th–15th; the page then had to say what had changed since: three Saturday cells [H:4927-4929, 4997-4998]
- **Changes to say first:** a correction affecting every link goes in the read-me's opening lines [H:4838-4840]
- **Sheets that list every design outgrow their page:** the one-page summary went from 85% (22 rows) to its 80% floor (24), each new row costing a round of spacing work; the other designs' table was moved off the shortlist sheet to a page of its own for the same reason [H:5743-5745, 5906, 5960-5966, 6106-6107]
- **Typed sentences that compare designs are held by claims in the build**, so a changed grid stops the build until the words are true again; when the office change moved figures, the sentences were rewritten to the figures [H:4813, 4982-4991, 5491-5497]
- **Codes never reused;** new names checked against every earlier one; renamed designs' old names refused by the build [H:4669-4670, 5647-5651, 5832-5836]

---

## 7. LOOSE ENDS

- Do today's Saturday office lates really finish at 22:00, or are staff already worked or paid to 22:30? If so today's figures move too. Owner: "Leave for now" [H:4856-4858, 4935]
- How a cover week's duties are set as early or late, and how much notice colleagues get: open [H:5061-5064, 5284-5285]
- Whether an early-to-closer overlap (no early finishing 15:00–16:00) should become a rule: "is the owner's" [H:5625-5626]
- V8 and V9 are the best found, not proven best; 5 single rest days undecided [H:6167-6168, 6204, 6209]
- Whether 14h 35m rest can be had on V8's duties: 4 short rests remained after 10 min, no proof [H:6202]
- Where the table search's fit and the sheet's fit differ, and why: not explained [H:5345-5348, 5358]
- Middle Ground's duty table still had the old Saturday office on 7 Nov [H:5756-5758]
- The Links designer's bin may still hold imported copies of deleted designs [H:4790-4791, 5931-5932]

**Contradictions inside this part**
- "The worst leave stretch is 19, not 20" (Set Fair, 7 Nov) against 20 found the same evening (V8); the later stands [H:5393, 6020-6024]
- V7's "every floor is V6's own figure" was corrected twice in place [H:5098-5101]
- Middle Ground's 06:20 weeks "apart": passed as true 6 Nov, withdrawn 8 Nov [H:4826-4828; 6672 section]
- Crossover's most hours in seven days: 50h 10m and 50h 30m [H:5690-5691, 5947]
- The Links designer note "Balanced V5–V7 stay whatever they score" (7 Nov), and V5 discarded two days later on the owner's word [H:5865-5866, 7298]
