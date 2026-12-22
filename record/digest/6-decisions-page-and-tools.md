# R7 — everything that is not the history

Sources, shortened: `RULES` = links/cea-26/RULES.md · `RM` = record/links-26/README.md · `30D` = links/cea-26/designs/30-days-off/README.md · `DEC` = record/roster-app/decisions.md · `PR` = page-rules.md · `PP` = page-paused.md · `REF` = page-reference.md (all record/roster-app/) · `BR` = links/bilingual-6/README.md · `BIL` = links/bilingual-6/RULES.md · `MP` = record/roster-app/move-plan.md (not on my list; three lines used) · a script name = tools/ · `sheets/x` = links/cea-26/sheets/ · `engine/x`. Line numbers are of the first commit, b14fb4a, whose files I read; RULES.md and exact-rota.py were being edited as I finished. `[ran]` = I ran the tool on 22 Dec 2026 and read the figure off it.
**Basis of figures.** Unless a line says otherwise, figures are the current ones: after the Saturday office went to 22:30 (6 Nov), cover-week Sundays counted as overtime on top (31 Oct), and the last deletions (9 Nov). `npm run known` on 22 Dec 2026: all 18 designs measure as recorded [ran].

## 1. RULINGS

### The link and its size
- 1 Oct 2026 · 26 lines, worked in turn, Sunday to Saturday, line 26 into line 1 (was 24) · STANDS [RULES:13-16,31-32]
- 1 Oct 2026 · Five cover weeks of the 26 (was 4), so 21 working lines · STANDS [RULES:16-17,33]
- 1 Oct 2026 · 219 contracted days a year is a CEILING, today's own figure; replaces the 24-line aim of 217–219 · STANDS, a hard limit [RULES:80-86; report-data.mjs:452-456]
- 29 Sep 2026 · Staffing levels confirmed VERBALLY only, as was the 24-person link "which then turned out to be 26"; get them in writing before a design goes forward · STILL NOT in writing here [RULES:8-9]
- The new link is the CEA (main) roster WIDENED to increase staffing; it does not include the bilingual roster at all: not its lines, shift times or work · STANDS; "evidence class C", owner-confirmed, no document [REF:1087-1091; PR:233]
- 8 Nov 2026 · It is for everyone on the normal CEA contract; bilingual-contract staff keep their own links · STANDS [RM:6-7; HISTORY.md correcting notes]
- Start: January 2027. 8 Nov 2026 "We don't now know exactly what day". 27 Nov 2026: provisionally Sunday 17 January · provisional; link.json says "January 2027" and sheet builders refuse a start DAY until it is set [RM:7; link.mjs:56-75]
- "Dec 26" means the December 2026 timetable change, not 26 December; "links-26" means 26 lines, not 2026 [DEC:23; RM:3]
- CEA headcount is driven by posts, not trains: the train service is EVIDENCE beside the cover, never a target [DEC:30-31]
- The staffing requirement comes from the December 2026 staffing, not from denser lines, which is why the generator refuses a table that misses the contract either way [DEC:32-34]
- "every extra duty comes out of a rest day": more service cannot be absorbed by denser lines, the link has to get bigger, which means more staff. "an argument to take into the room" [REF:977-980]
- Every line rotates and carries a real worked pattern; a vacancy is a missing person, not a missing pattern. Who works which line is decided AFTER the patterns are agreed [PR:228-229; REF:270-271,1071-1074]
- A member on fixed hours is not a special case: outside the rotation; the link must not depend on any one person staying [PR:240-241; REF:1139-1143]

### Hours and contract
- 35 hours a week on AVERAGE, Monday to Saturday, exactly, across every line, a cover week counting as a full contracted week: 21 × 35h = 44,100 minutes · hard limit H3 · STANDS [RULES:53]
- A table must pay the contract EXACTLY. A surplus is not a lesser fault ("a permanent surplus commits the rotation to overtime nobody declared or agreed"); no tolerance [PR:174-176; REF:702-716]
- Sunday is not contracted for any grade: a Sunday duty is rest-day working on top; keep it out of hours figures, because folding it in "flatters" [REF:689-692; PR:171-172]
- The Sunday column is cover "you HOPE to fill"; the generator does not treat it as voluntary, a chosen simplification [REF:982-989]
- "Hours a week" divides by the whole rotation; "days worked" divides by the WORKING lines [PR:44,171-173; REF:727-733]
- An uplift control ("increase every target by N%") built and removed: *"over complicates it."* If it ever returns: round the day-class TOTAL, and a slot at 0 stays 0 [PR:207-211; REF:967-975]

### Cover weeks
- Aug 2026 · Spare is a whole week, not a scatter of days, as the real roster is built [PR:180; REF:748-755]
- 31 Oct 2026 · A cover week is four contracted duties, Monday to Saturday, placed by the roster clerk; its Sunday can be worked as overtime on top, and every worst case counts it. *"Although people could be rostered for RDW on a Sunday cover week. The 4 days can only be the contractual days which are Monday to Saturday"* · STANDS; until then the Sunday could be one of the four [RULES:33-36; REF:629-633; cover-placement.mjs:26-34]
- Cover weeks as evenly spread as possible: gaps differ by at most ONE line, so 5,5,5,5,6 (e.g. lines 1, 6, 11, 16, 21); flexible rule F2 [RULES:77]
- Evidence that four of seven is right: counting all seven read the live main cycle at 15 days in a row "against a true 9". Never count seven "to be safe" [PR:163-167; REF:634-637]
- 1 Oct 2026 · Lead with runs and fatigue on the FIXED duties, the worst cover placement beside it as "up to". Owner: "you were highlighting worst case on cover-week placement for days in a row — now you are just doing worst possible with cover week. Isn't that misleading?" Hard limits still tested at the worst case [report-data.mjs:436-442; RULES:110-113]
- 5 Oct 2026 · Blocks of earlies or lates get the same two figures. Owner, of Even Keel's run of lates: "that's a best case/worst case thing though isn't it?", then "you need to do this for all the other proposals too" [blocks.mjs:1-10]

### Rest, runs, fatigue
- At least 12 hours between duties anywhere, Saturday into Sunday and line 26 into 1 included. Owner of an 11h 45m gap: *"It keeps offering me a gap of 11 hours 45 minutes between a shift. That would never be allowed by Chiltern."* A gate, never a finding · STANDS [RULES:51; REF:796-802; PR:185-188]
- No more than 13 days worked in a row at the worst case. Chiltern's roster limit (origin: the post-Clapham Hidden standard, withdrawn 2007). Never call it law or a current industry rule; its written source is still outstanding · STANDS [RULES:52; engine/limits.js:9-33]
- The owner's design target is BELOW the limit: ideally a new link would not carry even 7 days in a row; the app's target constant is 6 [PR:169-170; REF:653-659; engine/design.js:83]
- A run of 8 was accepted in the line-order tool rather than losing 3–4 full weekends (weight 40), "an OWNER decision on that trade" [engine/adjacency.js:342-352]
- Do not promote another limit (maximum turn, weekly ceiling) from recall; a confirmed figure and a source are needed [PR:154-156; REF:562-565]
- Fatigue factors are advice, never pass or fail: 21 from the ORR's list and 4 rail-industry (MRSF) checks; FF2 and FF18 are standing, recorded but not counted [RULES:108-109]
- 28 Sep 2026 · The owner checked the unsettled fatigue rows against ORR's *Managing rail staff fatigue* (Aug 2024): MRSF 7×8h means eight hours OR MORE; FF17 = a shift starting earlier than the last; FF18 = ORR's cadence reading. FF19 is reset by a rest day: the OWNER's reading, more lenient than ORR's words, and must carry "(definition to confirm)" · STANDS [REF:584-590]
- Do not turn FF18 "present" above some figure: the ORR gives none [PR:160-162]
- 17 Nov 2026 · The app's 55-hour row is never clear while a cover week's worst case crosses 55 [PR:168; REF:619-627]
- 6 Nov 2026 · The 55-hour "up to" also gives the week with four cover duties at 8h 45m (the 35 hours), beside the 8-hour figure [RULES:114-117]

### Staffing rules S1–S9
- Headcounts are MINIMUMS: "too few is the problem, never too many" [RULES:57; report-data.mjs:261-264]
- S1 four at the open; S2 three to the close; S3 five still on AT 22:00, and someone finishing at 22:00 does not count; S4 ten on a Sunday; S6 two on the floor at every moment, checked every five minutes; S8 every Sunday duty 8–9 hours; S9 no more shift times than today (18) [RULES:60-70]
- S7: 15 minutes to each closer; 20 in the ticket office (30 on a Sunday, from 15:00); on a Sunday each opener stays until 15 minutes after the last closer arrives [RULES:68]
- S5 ticket office, two identical earlies and two identical lates every day: Mon–Fri 06:20–14:20 and 14:00–22:30; Sat 06:20–14:50 and 14:30–22:30; Sun two starting 07:15 and two finishing 22:00 or 22:30 · STANDS [RULES:66]
- 6 Nov 2026 · Saturday office lates CHANGED from 22:00 to 22:30: "it does close at 22.10 and needs to be a 22.30 ticket office closer. Do A on every proposal". Office shuts 22:10, 20 minutes to cash up. Today's roster still finishes at 22:00 [RULES:66; sheets/shortlist-sheet.mjs:113-114]
- 6 Nov 2026 · Sunday: "Sunday ticket office shifts can either finish at 22.00 (that gives them 20 minutes to cash up) or 22.30 adding 1 extra to the floor". Every design here uses 22:30, because five at 22:00 (S3) needs it [report-data.mjs:147-151; RULES:66]
- Station hours: opens 06:20 (07:15 Sunday), closes 23:55 (23:25 Sunday). 28 Sep 2026: no duty past 23:25 on a Sunday, "agreed practice", settled; later trains are a neutral fact, never a finding [RULES:25-26; DEC:31-32]
- Ticket office hours: 06:30–22:10 Mon–Sat and bank holidays, 07:30–21:40 Sunday (National Rail, checked 6 Nov 2026). "These hours were not written down until 6 November 2026, which is how the Saturday office came to be set at 22:00" [RULES:26-30]
- 27–28 Sep 2026 · The ticket office is NOT floor cover: left out of the train fit and the floor minimum, but counted for headcount, openers, closers, 22:00 and contract. One of each PAIR helps on the floor until 08:00 (09:00 Sunday) and from 19:30 [final-table.mjs:37-44; report-data.mjs:165-171]
- 29 Sep 2026 · December Sunday office: one early on the floor until 09:00; both lates on the floor until 15:00, then both in the office; one back from 18:00, the other at 22:00 [RULES:41-43; report-data.mjs:172-176]
- 27 Sep 2026 · The brief for a day table: "Saturday evenly balanced to demand (not leaning late); keep the number of shift patterns similar to today (not necessarily the times)"; three at the close "is a MINIMUM — more is fine" (the script gives these as the brief "in substance") · STANDS as S9 and S2 [final-table.mjs:3-8]
- 27 Sep 2026 · "Nothing finishes in the hour before the close" was dropped the same day ("can go") [final-table.mjs:21-25]

### Flexible aims (designed to, never scored on a sheet)
- 30 Sep 2026 · Three tiers: hard limits; the nine soft December rules, scored on every sheet; flexible rules. "They should stay in the background": a presentation may mention them, a proposal sheet never [report-data.mjs:270-279]
- F1 fourteen on a Saturday · STANDS, flexible [RULES:76]
- 31 Oct 2026 · F3 weekday closers start 15:45 or later: "1530 closer is not a big enough change from 1515. 1545 is the minimum", "Only for weekdays". 16:00 meets it ("whether it is 1545 or 1600 doesn't matter", 30 Oct) · STANDS; Saturday not covered [RULES:78; report-data.mjs:358-360]
- 8 Nov 2026 · DESIGN TARGET: "The design target should be no consecutive closing weeks, with changes between early and late duties placed around useful rest breaks … Weeks on one time is still Important" · STANDS. NOTE: it is NOT in RULES.md and `judge` prints it as a figure, not an aim [sheets/shortlist-sheet.mjs:152-153; closing.mjs:1-4]
- 7 Nov 2026 · "people don't want to do several weeks of closes" [30D:119-122]
- 8 Nov 2026 · "Most colleagues prefer the opening shifts, but not all": 06:20 starts are neither a gain nor a cost on a sheet; a modest gain in the league (weight 3.5 of 83) [sheets/plain.mjs:216; closing.mjs:20-21; league.mjs:31]
- `variety` stays ON by default in line order: months of mornings are "a bit excessive and would be unpopular" [PR:199-200]
- Aug 2026 · Line order: switches, not a formula; each shows what it cost, all off leaves the order alone [PR:197-201]
- 7 Nov 2026 · Handover, of three 07:15–15:45s against 15:45 closers: "getting ready to leave for 1545. Before their 1545 start replacements are fully ready" → no early finishing between 15:00 and 16:00 where asked for [final-table.mjs:153-156]
- 26 Oct 2026 · "Check every possibility. We need to maintain at least one weekday 13.35 or 13.45 finish per day" [sheets/short-earlies.mjs:1-4]
- 3 Nov 2026 · Clean Slate's brief: closers from 15:45, nothing over 9h, "8 hours 30 openers maximum on a weekday", one 13:45 a weekday ("only 10 13:45 finish openers") [sheets/regenerate.mjs:91-94; final-table.mjs:140-146]
- 4 Nov 2026 · Common Ground's brief: "Try where possible to start/finish on a half hour apart from the open and close"; "Keep the 13.45 and 14.20 shifts as the opening shift finish times"; "Change the closing shift to 1545" [half-hour-pool.mjs:1-5]
- 4 Nov 2026 · Of Quarter Past: "keep the 14 days off to buy 30 days annual leave (sundays can be made not available) but meet all the other fatigue rules, maximise weekends off, double day rest days and weeks on one time" [leave-layouts.py:1-3]
- 5 Nov 2026 · Of Common Ground: "rather than all closers bunched together and openers bunched together, make it gently change the shift times between weeks" → Middle Ground [exact-rota.py:389-390]
- 7 Nov 2026 · "What type of change would have to happen to get balanced v6 or v7 upto the standard of the leaders" → "Do the v7 week lay out again" → "Do A as Balanced V8 and B as Balanced V9" → "Exhaust the possibilities" (nothing more found for V8, one step for V9) [30D:139-141; exact-rota.py:83-90; rest-days.py:1-2]
- 9 Nov 2026 · Asked of Balanced V10: "there are a lot of Sundays in the 14 days AL for 30 days off period. Is that avoidable?" The answer is in the history; the switches SUN_ALL, SUN_SOME and OBJ=sunmax/sunmin were built for it [exact-rota.py:440-445]
- Sunday early and late should pay about the same: Fair Share's idea (4 Nov 2026) [sheets/regenerate.mjs:97]
- Waivers are per design, decided one by one; none is carried into 26 lines. 24-line precedents: 16:25 closers, twelve on a Saturday, cover weeks uneven but never adjacent, a design's own named office [RULES:122; sheets/fresh.mjs:143-160]

### Night shifts, Sundays, reading a rota
- June 2026 · CEAs do not work night shifts: no start 21:00–03:59 and no end past midnight; an unreadable shift shows as `night`, never turned into a rest day · STANDS [PR:120-122; REF:383-387]
- An early starts before 11:00; from 11:00 a late [RULES:37]
- An import becomes a design or a refusal, never a half-design; an unreadable cell is refused BY NAME; an empty row is an empty week in its place, never skipped [PR:43]

### The generator (the page is paused; the engine still has it)
- A settled week rotates FORWARD (16 Dec 2026): late waves walked latest first, so no default build has FF17 [PR:194-196]
- The default table is Short Run's duties. It stayed when Short Run left the shortlist on 8 Nov; "which design's duties the generator starts from is the owner's question" [PR:181-184; REF:764-773]
- Cover spread and week-boundary rest are constraints, not switches [PR:202-203]
- Interleaving waves inside the generator: WON'T-DO, measured [PR:191-193]
- An automatic optimiser was not built into the page [DEC:35]
- 27 Nov 2026 · Link Designer page paused, not deleted: its job was done [PP:13-17]

### The league
- 3 Oct 2026 · Today's link and Familiar Nine are reference only, unranked [league.mjs:147-148]
- 31 Oct 2026 · "Are we weighting correctly in the tables?" → "Use your weights and fix the league"; "Keep the old leagues as alternatives, but this should now be the main one" · REPLACED 8 Nov, kept as `LEAGUE=31oct` [league.mjs:39-54]
- 3 Nov 2026 · "Familiar shift times shouldn't apply to Sunday in the league" · STANDS [league.mjs:56-64]
- 8 Nov 2026 · Reweighted for the design target ("Make the changes you mentioned"): closing weeks counted, December rules and the ceiling as gates, fatigue shown apart · STANDS, the main league [league.mjs:17-37]
- The weights are the owner's judgement, "not a measurement" [RM:195-196]

### Shortlist, choice, who decides, what is said
- 4 Nov 2026 · S. Silva, the RMT rep, leads the change and makes the final call on which proposal goes forward; the developer built the tool and the pack. The pack must stay "deliberately vague" about this and never suggest the owner decides · STANDS [DEC:25-28; PR:19-22; RM:12-14]
- 5 Nov 2026 · No recommendation ("Remove the marks"); the shortlist runs A to Z · STANDS for the pack [sheets/shortlist-sheet.mjs:106-112; sheets/fresh.mjs:103-105]
- 5 Nov 2026 · Shortlist Common Ground, Even Step, Short Run: "I would like common ground in the shortlist as the best 30 day example, short run too because colleagues have seen it and the best one of the others which I think is even step?" · REPLACED 8 Nov [sheets/shortlist-sheet.mjs:94-96]
- 8 Nov 2026 · "Put Level Crossing, Middle Ground and Balanced V6 as the shortlist for now" · STANDS as the last shortlist [30D:9-12]
- 8 Nov 2026 · "For now leave the shortlist until I see Balanced v10"; it was never added [30D:185-186]
- 8 Dec 2026 · THE VOTE: Balanced V6 is the new CEA link. Colleague pages lead with it; the other two kept as the record; no push notification · STANDS [DEC:47-57]
- After the vote the pack is a record, not rebuilt; the zip script stops on purpose [RM:160-184]
- 28–29 Sep 2026 · Managers are "fresh eyes": every sheet compares with TODAY'S LINK only, names, counts and ranks no other proposal; "it needs to be easy to understand" [sheets/fresh.mjs:1-8; sheets/plain.mjs:1-19; sheets/solo.mjs:1-8]
- 30 Sep 2026 · "page 1 tells me what I need to know, pages 2–8 prove it"; one home per figure, one meaning per colour, a failed rule is part of the verdict; full weekends and train fit are "both positives" (31 Oct) [sheets/plain.mjs:307-317]
- 30 Sep 2026 · The train fit is given in words beside today's, never as a bare number [sheets/plain.mjs:113-117]
- 2 Oct 2026 · Weekends off are quoted PER YEAR per person: "7 in 26" against "4 in 20" made the reader divide [RM:200-206]
- 5 Nov 2026 · "the proposal description headlines should not reference other proposals"; the builder refuses one that does [sheets/fresh.mjs:61-63; sheets/regenerate.mjs:218-222]
- Printed lengths of time in one form ("13h 35m"); dates with the month in full [sheets/plain.mjs:1292; link.mjs:53-66]
- 27 Nov 2026 · Proposals on dates only when marked "A proposal, not your roster" [DEC:37-45]

### Names and folders
- 28 Sep 2026 · "give them distinctive names": no two share a word [sheets/render.mjs:46]. 4 Nov 2026 · "Give all proposals individual names" [30D; sheets/regenerate.mjs:104]
- 7 Nov 2026 · "Use railway names in future" (Crossover had been Safe Hands: "Needs a better name") · STANDS [HISTORY.md correcting notes; 30D:135]
- 8 Nov 2026 · A code names one design for good, even after deletion; the list of retired codes is in the script and it refuses a reuse. Short Working is SWK because SW-26-F1 was Second Wind's [sheets/regenerate.mjs:155-177]
- 4 Nov 2026 · "Put all of the links that give 30 days off for 14 days AL into a subfolder within links 26"; 7 Nov · "Put all the Balanced proposals in their own subfolder" · STAND [30D:7-8,30-33]
- 3 Nov 2026 · The zip is never committed ("build it on demand"): sixteen copies at about 15 MB each [RM:211-213]

### Bilingual link, 6 lines (all set 27 Nov 2026 by the owner; a DISCUSSION DRAFT, nothing decided)
- The bilingual contract is being phased out: no new ones, and cover is not needed at all times [BIL:10; BR:3-5]
- R1: 4 days and 35 hours, Mon–Sat, on EVERY line, "Not an average: every week"; losing it "would be the biggest reason to reject anything new" [BIL:20]
- R2: 6 lines, 5 fixed and 1 cover week, instead of today's 8 (6 and 2) [BIL:11,21]
- R3 quarter-hour rule: every duty starts and finishes on :00/:15/:30/:45 unless it opens or closes the station, in which case both ends keep the station's own times [BIL:22]
- R4: starts 07:00 or later (the wildcard's openers 06:20); no weekday duty past 23:30, "bilingual duties do not close on a weekday"; Saturday may close at 23:55; Sunday 8–9 hours, by 23:25 [BIL:23]
- R5: 1 Saturday in 2, as today, and 1 Sunday in 3 with two on every Sunday, one early and one late. The owner chose that over 1 in 6; today is 1 in 4 [BIL:24]
- R6: NO fatigue factor present; 12 hours' rest; 13 days worst case [BIL:25]
- R7: every Mon–Sat an early and a bilingual colleague until at least 23:30; Mon–Fri 3 or 4 on, cover aside [BIL:26]
- Option A stays closest to today (lines 2 and 4 unchanged); B gives whole weekends; wildcard = B with every 07:00 start at 06:20 and Sundays an hour longer as the incentive. B is accepted only if its wildcard passes too [BIL:31-37]

## 2. TRIED

### The 18 designs in the pack
Order: league place (main league, `npm run league`, 22 Dec 2026 [ran]). Common to all: 9 of 9 staffing rules, every hard limit, 218.6 days a year, 15·14·10 on duty; about 42 late finishes a year each [ran].
- **Level Crossing** LC-26-T10 · 32241e32 · 7 Nov 2026 · Crossover's duties and rest days in new weeks, no two closing weeks together · 78.7, 1st (first in 26% of re-weightings, top three in 88%); 18/21 weeks on one time; step 1h 34m; 5 single rest days; run 5 (6); fatigue 0 (0); 13 times (6 new); 30 days for 14 · paid one one-time week and 3 minutes of step; weakest Saturday fit in the 30-day folder (17.6), worst leave stretch 19. Shortlisted 8 Nov; lost the vote [30D:37-52,119-137]
- **Clockface** CF-26-T5 · 62abf5eb · 8 Nov 2026 · Even Step's duties and rest days, closing weeks apart · 78.2, 2nd (first in 41%, more often than Level Crossing) · no duty over 8h 30m Mon–Sat, but 28 days for 14 and four weeks cost 15 · 18/21 proved the most. Not shortlisted [exact-rota.py:105-125; ran]
- **Middle Ground** MG-26-T8 · 20668ac9 · 5 Nov 2026 (first "good turn") · Common Ground's rest days, times varied week to week · 77.7, 3rd; 18/21; 1h 42m; fatigue 0 (1); up to 10 closes in some 21 days though closing weeks never touch. Shortlisted; lost the vote [30D:86-90; closing.mjs:14-16]
- **Balanced V10** MB-26-V10 · e745f804 · 8 Nov 2026 · Balanced V8's duties and rest days, closing weeks apart, 31 cells on 10 lines moved · 77.4, 4th; 18/21 (V8 19); step 2h 01m (1h 39m); closes in any 21 days 9 (15); fatigue 0 (0); four weeks off for 13 days' leave. Left off the shortlist until the owner saw it [30D:167-186]
- **Next Step** NS-26-T6 · 150a0d25 · 3 Nov 2026 · Even Step with Clean Slate's three weekday changes · 73.4; weekday fit 30.3; closing weeks 2 together. Not shortlisted [sheets/regenerate.mjs:91-96]
- **Grand Tour** GT-26-T7 · d9b82d23 · 4 Nov 2026 · Fair Share's duties in new weeks for 30 days off · 73.3; nothing over 8h 30m any day; 16/21; three closing weeks together; 56h 40m week if a cover week falls badly [30D:72-76; sheets/regenerate.mjs:112-114]
- **Fair Share** FS-26-T7 · cb5849c3 · 4 Nov 2026 · Next Step with seven Sunday cells retimed, every Sunday duty 8h 10m or 8h 15m · 73.1 [sheets/regenerate.mjs:97-98]
- **Short Working** SWK-26-F1 · be95ed62 · 8 Nov 2026 · Short Run's duties and rest days, closing weeks apart, 32 cells moved · 72.1; 19/21, proved the most [exact-rota.py:116-124]
- **Clean Slate** CS-26-N2 · e4486f13 · 3 Nov 2026 · times chosen as if today's had no weight · 72.0; 19/21; the best Saturday fit in the pack when it joined [sheets/regenerate.mjs:91-94; sheets/shortlist-sheet.mjs:31-32]
- **Balanced V8** MB-26-V8 · 9ac65459 · 7 Nov 2026 · V7's duties, every rest day chosen again · 68.1; 19/21, no mixed week, fatigue 0 (0), leave 13; but three closing weeks together [30D:139-150]
- **Long Break** LB-26-F1 · a57bfbcf · 3 Oct 2026 · four weeks off for 14 days on an exact skeleton · 68.0; best stretch 29; paid 5 single rest days, 16/21, step 1h 44m [sheets/regenerate.mjs:77-80]
- **Home Grown** HG-26-T1 · 021e6f03 · 26 Oct 2026 · today's times, two new closers, a 13:35 every weekday · 67.9 [sheets/regenerate.mjs:81-89]
- **Balanced V9** MB-26-V9 · e2b7d945 (first 8c679ae2) · 7 Nov 2026 · V7's duties, at most 3 early or late weeks in a row · 66.9; 2 mixed weeks, 18/21; re-searched the same day, heaviest 42h 40m → 42h 30m [30D:151-156]
- **Second Edition** SE-26-F1 · 40715a41 · 2 Oct 2026 · "a roster stronger than any so far", from a rest-day skeleton · 66.8; 18/21; heaviest 42h 00m; step 1h 01m, the smallest in the pack [sheets/regenerate.mjs:64-69; ran]
- **Closing Time** CT-26-T2 · d6c56b87 · 26 Oct 2026 · 16:00 closer Mon–Sat, 13:45 every weekday · 66.7; three closing weeks together. Shortlisted 30 Oct, cut the same day [sheets/fresh.mjs:96-98]
- **Short Run** SR-26-F1 · 247f3636 · 3 Oct 2026 · Second Edition's duties, no fixed run over five · 63.2; heaviest 42h 30m; closing weeks 24, 25, 26 together. Shortlisted until 8 Nov ("colleagues have seen it"); left for the new target [sheets/regenerate.mjs:70-76; exact-rota.py:125]
- **Balanced V7** MB-26-V7 · 75e9e7f3 · 6 Nov 2026 · V6's duties on Grand Tour's rest days, asked for as V6 again "without losing anything" · 59.6; against V6: no six-day weeks (3), 12 single rest days a year (22), run up to 7 (10), 7 full weekends (6), 13/21 (7), step 2h 33m (4h 08m); three closing weeks together [30D:105-117]
- **Balanced V6** MB-26-V6 · 1818a1c2 · drawn 5 Nov 2026 as Relief Point RP-26-V5 · Balanced V5 with the three weekday 08:00–16:30s at 07:30–16:00, a 15-minute handover to the closers · 51.8, LAST of 18, by nearly 8 points · fixed fatigue 0, up to 4 if a cover week falls badly (19 shifts without a 48-hour break; 6 earlies; 10 eight-hour shifts; 58h 35m); run 5 (10); 11 single rest days (22 a year); 6 full weekends in 26; 7/21 on one time; 3 mixed weeks; step 4h 08m · for it: closing weeks never together, shortest runs of earlies or lates of the three (3, up to 5), today's leave · **WON THE VOTE 8 Dec 2026**; why people chose it is not recorded [30D:92-103; DEC:47; MP:255; ran]

### Out of the pack (as these files give them)
- **Common Ground** CG-26-T8 · 03af96b2 · 4 Nov · today's link taken to 26 weeks on the owner's half-hour brief; 30 days for 14 · shortlisted 5–8 Nov; four closing weeks together; discarded 9 Nov ("Discard those three and balanced v5 now please, very carefully"). Grid kept: Middle Ground came from it [30D:22-27; closing.mjs --check, ran]
- **Crossover** CO-26-T10 (drawn as Safe Hands, SH-26-T10) · 7 Nov · two 13:45s every weekday and an early handover; led the league that day · four closing weeks together · discarded 9 Nov; grid kept for Level Crossing [30D:119-127]
- **Even Step** ES-26-T5 · fb7a3988 · 31 Oct · In Step's weeks, nothing over 8h 30m Mon–Sat; recommended until the marks went · closing weeks 13 and 14 together · discarded 9 Nov; grid kept for Clockface [exact-rota.py:124-125]
- **Balanced V5** MB-26-V5 · ded4a15f · a one-page roster by an outside author, "Marylebone Balanced 26 / Version 5", read cell by cell · discarded 9 Nov; grid kept as V6's start [30D:92-96]
- **Short Openers** SO-26-EXT · 4 Nov · Open Return with every weekday 06:20 finishing by 14:20 and closers at 15:45 · deleted 8 Nov; grid kept for its rest days (Crossover, V8) [30D:16-20; sheets/regenerate.mjs:51-57]
- **Open Return** (Quarter Past Relaid), **In Step**, **Even Keel**, **Second Look** · deleted 8 Nov with Short Openers, on the owner's word; reason not given in these files [30D:16-18]
- **Both Ways** BW-26-T3, **Fine Tune** FT-26-H1 · deleted 7 Nov: of 21 designs Both Ways had the lowest average place over ten league readings, Fine Tune the fourth lowest; neither was alone best at any measure [sheets/regenerate.mjs:46-50]
- **Second Nature, Second Wind, Second Sight, Second Gear** · "Remove the four weak proposals", 3 Nov: bottom four, each matched or beaten on all but one measure; deleted 6 Nov [sheets/regenerate.mjs:37-45]
- **Quarter Past** QP-26-EXT · dfdbd724 · a supplied one-page roster; in the pack a few hours on 4 Nov [sheets/regenerate.mjs:109-111]
- **Well Kept** (Same Again Tidy) WK-26-S2 · 1db1381a · missed two December rules · out 5 Nov [sheets/shortlist-sheet.mjs:77-93]
- **Quiet Friday, Little and Often, Same Again, Set Fair** · deleted; codes QF-26-C1, LO-26-EXT, SA-26-S1, SF-26-T9 retired [sheets/regenerate.mjs:169-177]

### Proved impossible (tool: exact-rota.py, CP-SAT, "infeasible")
- 19 of 21 weeks on one shift time WITH no two closing weeks together, on Balanced V8's duties, rest days and early/late weeks at V8's floors: impossible, on CLOSE_APART=2 and 3 alike. 18 is the most [exact-rota.py:101-103; 30D:176-177]
- The same on Even Step's (19, so Clockface's 18 is the most). On Short Run's, 20 is impossible even WITHOUT the closing rule, so Short Working's 19 is the most at its floors [exact-rota.py:122-124]
- No rota on Grand Tour's rest days, with V6's duties and floors and no mixed week, keeps V6's short runs of early or late weeks (MIXED=0 BF=3 BW=5): infeasible in a second [exact-rota.py:49-52]
- V7's duties on Short Openers' rest days with 14h 20m rest: infeasible with every other floor loosened. Cause: the Sunday 09:00–18:00 worker is back at 07:30 Monday, 13h 30m later. Freeing the early weeks' rest days clears it [exact-rota.py:66-71; 30D:161-163]
- Arithmetic: 90 Mon–Sat duties give 220.6 days, over the ceiling; 89 is the most [RULES:91-100]
- Weekends: with cover weeks at 1, 6, 11, 16, 21 only 16 weeks can START a full weekend, so with seven full weekends the longest wait between them cannot be under five weeks [space-polish.mjs:22-24]

### Searched and NOT found (not proved)
- 30 days for 14 with 7 weekends and only 4 single rest days: every run stopped at 5; 4 neither found nor ruled out (bound 0) [leave-layouts.py:20-24]
- V8 with fewer than 6 single rest days: two 15-minute runs stop at 6; 5 is "neither found nor ruled out". Without the leave rules, 4 [rest-days.py:23-28]
- V9 with no mixed week: the rest days are possible; the duties lay on them only without the 55-hour floor (56h 30m). With one mixed week, not even then [rest-days.py:25-28]
- Asking for 17 one-time weeks from a rota with 16 found nothing in ten minutes; MAXIMISING from the same rota found 17 [exact-rota.py:8-11]
- Level Crossing with its 06:20 weeks kept apart as well: measured and set aside, a start moving over two hours a week (five 06:20s every weekday and only two 07:30s to put between) [30D:129-131]
- A 13:35/13:45 every weekday with today's times and a 16:00 closer: the minutes run out 145 short; each extra way of paying listed in short-earlies.mjs (2,250 table searches) [sheets/short-earlies.mjs:6-24]

### Generator and 24-line ideas
- Waves interleaved in the generator: cut block length but put a 23:55 Saturday beside a 06:20 Sunday; reverted [REF:866-869]
- Starting points still named: **Familiar Nine** F9-24-K31s (every rule met, 14/20 on one turn; 54.1 for reference), **Right Away** FR-24-F34s, **Silva Lining** SL-24-Hs (14 times, no fatigue warning, 9-hour cap); now in record/links-24/designs/ [RM:71-75; ran]
- 24-line proposals placed 84–88 Mon–Sat duties averaging 7h 58m to 8h 20m [RULES:102-104]

### Bilingual options (six lines; all keep every rule [ran])
| | whole weekends off a year | both days worked | extra pay, hours | shifts without a two-day break | new times | main cost |
|---|---|---|---|---|---|---|
| Today (8 lines) | 7 | 7 | 209 | 15 (over 13), 3 fatigue factors | – | – |
| A | 9 | 9 | 263 | 10 | 1 (08:00–16:00) | few whole weekends; a lone rest day on line 5; 52 starts at 07:00 (39) |
| B | 17 | 17 | 263 | 9 | 2 | 17 weekends with both days worked; no Friday-to-Sunday break |
| Wildcard | 17 | 17 | 289 | 9 | 5 | 52 starts at 06:20, four in a row on line 3, "the most they allow"; 9-hour Sundays |
- B with both working weekends in the daytime (`B-daytime`): keeps all but the late Sunday; set aside because nobody bilingual after 16:00 on a Sunday and one on each weekday evening [BIL:53-55]

## 3. METHOD

- **A session.** `npm run known` first: if a figure moved, nothing measured today can be put beside anything earlier until explained [known.mjs:1-5]. Then `npm run judge -- <name | grid.json | import.txt>`; several names give a table; `today` is today's link [judge.mjs:4-6].
- **The chain for a new design.** (1) three day tables, `final-table.mjs`, one per day type; (2) `assemble-table.mjs`; (3) a rest-day layout, either from a finished rota (`skeleton-from.mjs`), from the solver (`exact-skeletons.py`, `leave-layouts.py`) or from the annealer; (4) lay the times on it (`exact-rota.py SKELETON= FAMILY=1`, or `skeleton-start.mjs` then `space-polish.mjs`); (5) `judge`; (6) `factors-like.mjs` against the design it must match; (7) `EXTRA="Name=grid.json" npm run league` before anything is rendered [RM:98-132; league.mjs].
- **The minute split is a choice.** Five weekdays + Saturday = 44,100. Default 7,440 a weekday and 6,900 on a Saturday; sweep `TOTAL=`. `ANNEAL=1` estimates the best fit at each split in seconds; prove only the chosen split. ANNEAL found no Saturday at 6,900; the exhaustive search did, in 92 seconds [RM:154-156; final-table.mjs:120-123].
- **Day-table commands** (Familiar Nine's settings): `TO_EARLY_HELP=0 TO_LATE_HELP=1440 TO_LATE_SHARE=0 HI=540 TODAY=1 NEWPEN=2 AT22_STRICT=1 CLS=weekday MAX_TURNS=8 ANNEAL=1 OUT=wk.json node tools/final-table.mjs`; the same with `CLS=sat MAX_TURNS=6` and `CLS=sun MAX_TURNS=6` [RM:141-145]. When assembling, `PIN_WK/SAT/SUN` only RECORD the office pairs in the table file, they enforce nothing; RM's `PIN_SAT` still says 14:30–22:00 and the script's defaults are older still, so give 14:30–22:30 [RM:147; assemble-table.mjs:38].
- **Split the problem.** Asked for 30 days off and the times together, the solver found nothing in twenty minutes; rest days first (leave depends on them only), then the times, "goes quickly" [leave-layouts.py:3-6].
- **Start from a valid rota and let an objective climb.** From nothing CP-SAT rarely finds a first rota; a floor the hint misses leaves it to build one alone [exact-rota.py:8-11,369-372].
- **Putting closing weeks apart (used five times).** Hold the parent's rest days and early/late weeks, set every floor to the parent's own figure, `CLOSE_APART=2 OBJ=gentle GENTLE_STARTS=15:45 GENTLE_SHARED=0`; note the optimum; then run again with `NEAR=<parent> NEAR_CAP=<optimum>` for the fewest cells moved. 1 to 20 seconds a step. Leave, weekends, single rest days and each day's duties cannot move; the price is one-time weeks and the step. Full recipes for V10, Clockface and Short Working in the header; `npm run test:solvers` rebuilds the last two cell for cell [exact-rota.py:92-125,316-322,389-402; tools/test/solvers.py].
- **Finding what blocks a layout.** Loosen the floors, `REST=0 REST_TO=860 OBJ=rest` to see which short rest is forced, then `SKELETON_FREE=<lines>` for those lines only (how V8 was reached) [exact-rota.py:65-80].
- **30 days for 14, step by step**: cheapest 30 days first (`OBJ=cheap LV_BEST=0`), then allow more single rest days, then `LV_BEST=30`, then `FRIOFF=1` with `LV_WORST=19 LV_FOUR=14`, each from the last [leave-layouts.py:30-34].
- **Keep the Friday before every cover week off** (`FRIOFF=1`) to avoid a 55-hour week [leave-layouts.py:14-16].
- **Fewest changes to somebody else's rota**: `exact/fewest.py` finds it, `exact/prove.py` closes the bound, `exact/tiebreak.py` picks the best to work among ties, `exact/quality.py` prices "also no worse than today to work" [exact/*.py headers].
- **Relaxation shows what blocks**: drop one rule at a time over six or more seeds (how the cause of lone rest days was found) [skeleton.mjs:7-12].
- **Runs differ.** CP-SAT in parallel need not return the same rota twice, even in "deterministic" mode: commit the GRID and check it with `FIX=` [exact-rota.py:29-31].
- **Mutate to trust a check**: each rule must fail when its condition is broken [check.mjs:11-14].
- **Laying one table on another's weeks**: `carry-order.mjs` pairs each day's duties by start then finish, so weekends and rest days stay [carry-order.mjs:1-7].
- **Bilingual**: edit options.json, B and wildcard together; `check.mjs`; `sheet.mjs` (three pages; its figures update, its sentences do not). The search is random: run four at once, keep the lowest cost; four minutes of `B` finds a handful [BR:24-40].
- **Next link**: copy links/_example-28 (28 lines, 6 cover weeks at 1, 6, 11, 15, 20, 24); tools take `LINK=<folder>` [links/_example-28/link.json; link.mjs:1-3].

## 4. MEASURES AND TRAPS

- **"Hard=0" from candidates.mjs is not legality.** It reads only the days in a row and the days a year: it passed a rota with 6h 25m rest and one an hour short of contract, and full marks to a Sunday duty to 23:55. Only `judge` checks [judge.mjs:8-10].
- **check.mjs (`npm run selfcheck`) checks the tools, not your rota** [check.mjs:1-14].
- **The league ranks rotas that are already legal; it does not check rest, contract or hours** (its gates are the nine rules and the ceiling) [RULES:129-130; league.mjs:22-24].
- A swap that added two fatigue warnings RAISED the league score: fatigue is outside the score [MP:78; league.mjs:25].
- **Two league readings.** `npm run league` (REF_IN_RANGE=1, today's link inside the ranges) gives Level Crossing 78.7 first; plain `node tools/league.mjs` gives Clockface 78.5 first, Middle Ground 73.4, Level Crossing 73.2 third [30D:66-70; ran]. Say which.
- A score is min–max across the designs in play: adding or deleting one can move every other score. Compare only within one run [league.mjs:1-3].
- Close places are not real: weights shaken 4,000 times put Level Crossing 1st to 4th, Balanced V10 1st to 8th, in the 10–90% band [ran; league.mjs:34-36].
- The league header says leave is "a tenth of the score"; the weights make it 10 of 83, 12% [league.mjs:33 against league.mjs:105-107].
- **V6 in the old league** is 56.4, also last: no weighting used here favoured the winner [ran].
- **A cover week's figure is a range.** FF11's ceiling needs the four duties split day on, day off: 10 of the 35 ways of placing four in seven do it; worked as a block the week always gives a 48-hour break. On the same designs, 15 against 9 [cover-placement.mjs:9-24].
- **Two readings of the 55-hour row.** The app counts cover duties at 8h 45m and takes the verdict on the worst case; the pack reads the fixed duties, with an "up to" at 8-hour duties. Do not put one beside the other [report-data.mjs:390-396; REF:619-627].
- `h55Worst` refuses two cover weeks side by side; `judge` then says "cannot be worked out" [judge.mjs:95-97].
- **FF11 counts shifts between two-day breaks**, not days in a row; a single rest day never counts, so it can only overstate. Same number (13) as the hard limit, a different question [RULES:118-120; engine/limits.js:18-19].
- **CLEAR, NOT APPLICABLE, STANDING and PRESENT are four things.** The main risk is false assurance: no finding is not approval [PR:157-159; REF:573-583].
- **FF18's figures**: today's main roster typically moves 4h 00m a week, largest 8h 46m, 9 of 20 boundaries over two hours [REF:591-600].
- **The step (change of start, week to week) skips cover weeks** and must never count them as "no change", or an optimiser parks them between the harshest lines [REF:887-889].
- **"Weeks on one shift time"** means Mon–Fri one time and every duty early, or every duty late, split at 11:00. In exact-rota under `MIXED=`, `ONE_MIN` counts Mon–Fri only: V7's 15 there is the sheets' 13, V9's 19 is 18 [exact-rota.py:56-60,82].
- **anneal.mjs splits earlies at 09:00** in its own scoring; sheets at 11:00. With the old split a week could be "one time" and "mixed" at once [anneal.mjs:37-40; report-data.mjs:14-16].
- **Anneal costs are not comparable between modes**: 12,700 against 38,060 for the same rota [order-polish.mjs:18-20].
- **"Long earlies" has two definitions**: over 8h 30m Mon–Sat on the sheets; over 8h 30m Mon–Fri or 9h on a Saturday in the league, since the owner's brief allowed 9 at the weekend [closing.mjs:22-25].
- **A closing week** is three or more weekday finishes at 23:00 or later. "Its most common duty is the close" was the first reading and can tie [closing.mjs:10-13].
- **Closing weeks apart does not mean few closes together**: Middle Ground 10 in some 21 days, Level Crossing 7 [closing.mjs:14-16].
- **Middle Ground's 06:20 weeks do come together.** 30D says it is the only design where neither closing nor 06:20 weeks fall side by side; corrected 8 Nov: true only if week 20 (two 06:20s, two 07:00s) is read as a 07:00 week, and weeks 17 to 20 all have 06:20 starts. The headline now claims closing weeks only, and the builder refuses the other claim [30D:88-90 against sheets/fresh.mjs:57-60 and sheets/regenerate.mjs:233-238].
- **Train fit**: squared differences between each hour's share of trains and of cover, lower is closer, on duty MINUTES with the office taken out. It says nothing about headcount; "half the score", never "half as far off". Within 5% of today's is "about the same" [report-data.mjs:73-103; sheets/plain.mjs:113-117]. On heads, a Sunday retime read worse (88.2 → 93.2) while on minutes it was better (62.4 → 44.9) [report-data.mjs:76-80].
- Do not pad today's 20 lines to compare: it gave today 44.7 where the link scores 51.1 (now 52.0) and turned three better designs into worse ones [report-data.mjs:476-480].
- **Counts must be per year or per week**: 26 against 20 lines [RM:200-206].
- **Leave figures**: Mon–Sat working day costs 1, Sunday and rest day 0, a cover week at most 4. The best stretch can run through rostered Sundays, which the person must give up [leave.mjs:4-9; exact-rota.py:440-445]. "30 days for 14" is rare: 0.5% of start days for most designs, 1.1% for V8, V9 and V10, 0.7% today [ran].
- Every clean-looking fatigue figure may sit at its threshold: polishing found 16 one-time weeks by pushing FF11 to 13 [order-polish.mjs:7-9].
- "No factor present" is met by any clear rota; to say "matches or improves" compare each factor's own value [factors-like.mjs:1-8].
- **A tie or a rounded figure can flip a verdict**: 55h 02m is 55.0 to one decimal; the count is in minutes [report-data.mjs:378-383].
- A headcount by hour hides a quarter-hour dip; the floor minimum is by five minutes and names when [report-data.mjs:309-311].
- The first Sunday table that ignored the office rule fitted the trains "beautifully" and left ONE person on the floor 14:20–15:15 [final-table.mjs:37-44].
- Five at 22:00 counted a 22:00 finish until `AT22_STRICT=1`: three tables passed the search and failed the sheet [final-table.mjs:59-62].
- `BEST0=`: a run that returns nothing says only that nothing beats it [final-table.mjs:111-114].
- Comparing weights per unit misleads when terms accumulate at different rates: 500 was outbid, 2,000 the start of the plateau, 3,000 used [engine/adjacency.js:323-337].
- **The solver as first copied refuses Balanced V6; a new setting is being added.** exact-rota.py allowed only 4 or 5 duties a week, and at most two of the three days either side of a cover week. V6's line 2 has three and lines 9, 15 and 26 have six, so `FIX=` or `HINT=` on V6 is infeasible with every other floor loose. That is the model, not a fault in V6; its duties were relaid (V7), never V6 itself [ran; exact-rota.py:16]. The edited copy (22 Dec 2026) adds `DUTIES_MIN=3 DUTIES_MAX=6 COVER_EDGE=3` for V6; I have not run it. V6 needs `WEEKENDS=6` too.
- rest-days.py is built on Balanced V7's table; on another it answers about the wrong duties [rest-days.py:2-7].
- An `OBJ=league` run uses the 31 OCT league's slopes, not the main league's [exact-rota.py:429-431].
- Timetable files: watch for a `+` in a time and Excel serial fractions when re-measuring [DEC:34-35].
- links/cea-26/today.json is frozen at the vote and must never follow the app; today/today.json is the live copy and ages, so read its `asOf` [today/README.md].

## 5. RULES OF THUMB

- **The contract fixes the minutes, the ceiling the number of shifts**; together they fix the average length. 26 lines, 5 cover: 44,100 minutes, at most 89 duties, 8h 16m on average; with 14 on a Saturday about 15 a weekday. One duty fewer adds about 5–6 minutes to each [RULES:88-100].
- General form: days a year = (Mon–Sat duties + 4 × cover weeks) ÷ lines × 365 ÷ 7 [RULES:86].
- **A shorter shift is paid for by a longer one the same day.** A 13:45 in place of an 8h 30m early costs 65 minutes that some late must work [sheets/short-earlies.mjs:6-9]. "Shortening the closers" puts the time on the earlies [sheets/plain.mjs:65-67].
- Some sets of shift lengths can never sum to the contract; change a length or the number of cover weeks. That is the rule working [REF:710-713].
- **Order is free**: moving whole lines, or swapping two people's shifts on one day, changes no day's staffing, times or average hours; it moves weekends, runs, switches and rest [REF:880-882; order-polish.mjs:5-6].
- What leave buys, the weekends and the single rest days depend on REST DAYS only; the times cannot change them [leave-layouts.py:5-6].
- **30 days for 14 costs single rest days**: every layout found has 10, 12 or 22 a year, against 8 for Short Run and Clockface (today about 10) [30D:72-73].
- **Closing weeks apart costs about one week on one shift time** and a bigger weekly change of start. V8→V10 19→18, 1h 39m→2h 01m; Crossover→Level Crossing 19→18, 1h 31m→1h 34m. Short Working was the exception, gaining one [30D:123-134,171-177; sheets/regenerate.mjs:150-154].
- Short runs of early or late weeks pull against weeks on one time and need mixed weeks or more switches (V7, V9 against V8) [30D:151-160].
- **Smallest weekly change, taken to its limit, is months of one shift**; variety and gentleness are two ends of one dial [REF:893-899]. Unchecked it gave 11 weeks of mornings; the live roster's longest block is 3 [engine/adjacency.js:24-26].
- Capping the run at six with every other line-order aim on costs three or four full weekends [REF:909-912].
- **Lone rest days come from spacing weekends evenly beside cover weeks**, not from weeks being all early or all late. Relaxed: 4 with every rule, 1 when a cover week is left out of the run rule [skeleton.mjs:7-12].
- **Two cover weeks side by side chain into one long run** (first week's four at its end, the next Sunday, four more): keep them apart [REF:642-645,939-946].
- Around a cover week: at most two of the three days before it (Thu, Fri, Sat) and two of the three after it (Sun, Mon, Tue) worked, or a badly placed one makes a long run [exact-floor.py:3-5; rest-days.py:8].
- Worked Friday and Saturday, then a cover week worked Sunday to Thursday, is how a 55-hour week appears [leave-layouts.py:15-16].
- **A run of 06:20 starts must end in two rest days** (FF8b), so a single rest day may never follow an early weekday or Saturday; an early run needs later starts inside it; at most four 06:20s in a row [skeleton.mjs:19-24].
- Keep starts within two hours inside a run of working days (FF19): an 11:15 late cannot sit among 14:00s, and a Sunday 09:00 needs Monday off [final-table.mjs:142-144; skeleton.mjs:25].
- A rest day at every change between early and late weeks: 23:55 into 06:20 breaks the rest rule, 06:20 into 14:30 is a jump over two hours [skeleton.mjs:17-18].
- Going forward (each start later) is kinder than going back; walk a late week latest first [engine/generate.js:21-22].
- One weekday early that overlaps the closers by 15 minutes is the handover: 07:30–16:00 against 15:45 (Balanced), or two earlies to 16:00 (Level Crossing) [30D:38].
- Bilingual, or any small link: fewer people on the same Sundays means more Sundays each (1 in 4 → 1 in 3) and more pay; the same Saturdays and Sundays PAIRED turn 9 whole weekends off into 17, for 17 fully worked [BIL:24; ran].

## 6. PEOPLE AND PROCESS

- The RMT rep leads and decides; a vote chose the design; the owner builds. A designer writes facts and trade-offs, never a verdict or who decides [DEC:25-28; PR:19-22].
- Outside designs arrive as a photo, PDF or Word table; they are read cell by cell, "with nothing changed", keep the author's code (MB26-V5) or end in EXT, and the method page must not claim a search [30D:92-96; sheets/supplied.mjs:1-9].
- An outside reviewer's own weights put the same two designs first, which supported the 8 Nov league; the method was written down before the figures were published [league.mjs:17-21].
- Outside reviews found real faults: flat "no 55-hour week" (now "in any cover-week placement tested"), the 8-hour cover duty reading as a maximum, one design's 49h 10m single rest day, comparing sentences left unasserted [report-data.mjs:57-62,427-431; sheets/shortlist-sheet.mjs:139-145].
- The external advice of 8 Nov was passed on "only use this as advice" [record tooling/shortlist-decks.py header].
- Colleagues wanted "what does it mean for ME?", so a one-page sheet answers six kinds of colleague: earlies, lates, swaps, Sundays only, no overtime, leave [RM:36].
- Sentences true of one shortlist printed false for the next, so every shared claim is now asserted against the grids and stops the sheet [sheets/shortlist-sheet.mjs:7-15].
- A design's edge or cost is a figure more than 5% better, or worse, than BOTH others [RM:121].
- A design is its cells: change one and it has a new fingerprint and a printout is no longer it. Deleting a design keeps its grid if another was laid from it [sheets/regenerate.mjs:9-12; 30D:19-27].
- Do not present a limit as firmer than its source: 13 days and the staffing levels are the owner's word [engine/limits.js:25-33; RULES:8-9].
- Vote and choice followed by colleagues' pages turning into a guide to the winner, the other two folded away (22 Dec 2026) [DEC:55-57].

## 7. LOOSE ENDS

- Where the 13-day limit is written down; how FF19 treats a rest day [RULES:123].
- The staffing levels in writing [RULES:8-9].
- The start day: 17 January is provisional [RM:7].
- Why colleagues chose Balanced V6 over the two that scored far higher [MP:255-256].
- The closing-weeks target of 8 Nov is not written in RULES.md; is it now a rule for the next link? (section 1)
- V6's up-to-four warnings depend on where the clerk puts cover duties; no file says whether the roster office was told which placements to avoid.
- Balanced V10 was made for the owner to see; no answer is recorded here [30D:185-186].
- 5 single rest days on V8's floors, 4 with 30 days for 14: undecided [rest-days.py:23-25; leave-layouts.py:22-24].
- Which design's duties the generator should start from now V6 is chosen [PR:182-183].
- The bilingual 6-line draft: no decision [BR:3-5].
- Stale paths inside copied files: 30D says grids are in `../tooling/` (now links/cea-26/grids and results); script headers still name docs/links-26 and docs/links-bilingual; bilingual sheet.mjs's header names a PDF called links-bilingual-6-line-options.pdf (it is bilingual-6-line-options.pdf).

## 8. TOOLS

**Judging and comparing**
- `npm run known` · every shipped design measured against known.json · first in a session; `-- --write` after a meant change · does not say which change was right.
- `npm run judge -- <rota> [<rota>…]` · hard limits (counted from the cells, then compared with the engine), S1–S9, F1–F3, fatigue, what it is like to work · for ANY rota before you quote it; `--json`; exit 1 broken, 2 unreadable · not the closing-weeks target as a pass, no league place; side by side it does not name the staffing rule missed. `today` alone is refused.
- `npm run league` · scores and places · `EXTRA="Name=grid.json;…"`, `DROP=`, `WEIGHTS=k:v`, `LEAGUE=31oct`, `OLD_READINGS=1`, `FAM_SUNDAY=1`, `RUN_FIXED=1`, `JSON=` · not legality.
- `candidates.mjs <rotas>` · one line each to choose among search results · not rest, contract or hours.
- `factors-like.mjs <ref> <grid>…` · every fatigue factor's value, fixed and worst; exit 1 if any is worse · fatigue only.
- `closing.mjs`, `blocks.mjs`, `leave.mjs <rotas>` · closing weeks and switches; longest blocks (fixed, worst); what 14 days buys. `--check` on the first and last.
- `cover-placement.mjs` · library: the cover week split, or as a block · imported.
- `fingerprint.mjs` · TODAY'S link in numbers, not a design's code (that is judge's first line).
- `check.mjs` (`npm run selfcheck`) · the tools' own test.

**Day tables**
- `final-table.mjs` · best table for one day by fit, a proof unless `ANNEAL=1` · `CLS TOTAL MAX_TURNS HI LO N OPENERS_MIN/MAX CLOSERS_MAX FIXED FIXED_FREE WK_CLOSER WK_CLOSER_MIN TODAY NEWPEN KNOWN POOL_ONLY REQUIRE REQUIRE_N REQUIRE_MAX ONLY_REQUIRED_EARLY_FINISH EARLIES EARLY_HI OPENER_HI EARLY_START_MAX LATE_START_MIN LATE_MAX EARLY_HANDOVER AT22_STRICT SUN_PLAN SUN_MIN SUN_MAX HANDOVER TOPN TOPN_OUT BEST0 OUT` · one day at a time: not whether a rota exists, nor 18 times across the week. Use `SUN_PLAN=1` for the December Sunday (off by default).
- `half-hour-pool.mjs weekday|sat|sun` · times on the half hour, for `POOL_ONLY=`.
- `assemble-table.mjs <out> <wk> <sat> <sun>` · joins the three · its own fit still counts the office as floor; checks nothing.
- `sheets/short-earlies.mjs` · every way to keep a 13:35/13:45; `SCAN=1` about ten minutes, `MAXDISTINCT=` · its figures predate the Saturday office change (it cites 26 Oct).

**Rest days**
- `exact-floor.py [GAP] [RUN] [fam]` · proven floor on single rest days for a layout · times ignored; `FOUR=14`, `LIMIT=`.
- `exact-skeletons.py RUN SINGLES COUNT DIFF outdir` · different layouts at a given number (Short Run: 5 4 6 10).
- `leave-layouts.py <outdir> <count> [s]` · layouts with a leave figure as a rule · `LV_BEST LV_WORST LV_FOUR ISO GAP WEEKENDS FRIOFF NINE HINT FIX OBJ=cheap` · climbs, never proves; no times.
- `rest-days.py` · what rest days allow on Balanced V7's table; an "impossible" here holds in exact-rota, a "possible" may not.
- `skeleton.mjs <seed> <iter> [GAP]` · annealed layout; `MIXED_MAX CHG_W COVER_RUN`. `skeleton-from.mjs` · reads one off a finished rota. `skeleton-start.mjs` · lays a table on it; `TABLE NOON NOON_SAT SUN_EXTRA`.

**Whole rotas**
- `exact-rota.py <table> <out> [s]` · the strongest: whole rota under every rule · `OBJ=one|step|both|chg|heavy|four|best|rest|iso|gentle|league|sunmax|sunmin`, `HINT FIX SKELETON FAMILY SKELETON_FREE CLOSE_APART NEAR NEAR_CAP H55 MIXED BF BW ONE_MIN STEP REST HEAVY LIGHT H7 ISO GAP WEEKENDS DUTIES_MIN DUTIES_MAX COVER_EDGE LV_* FF11_* FF17` · does not check the December rules or, unless `H55=`, the 55-hour worst; needs a table.
- `anneal.mjs <label> <steps> <restarts> <seed>` · from random; `TABLE=` required, `MODE=rules`, `GAP_W ISO_X HEAVY_W…`; writes best-R<label>-<seed>.json where you stand. `anneal-from.mjs` · the same from a given rota.
- `carry-order.mjs <table> <out> <rota>` · a table on another rota's weeks.
- `order-polish.mjs` · never worse than its start. `rota-polish.mjs` · towards a reference, "feasible" only when nothing is worse; `REST_CAP=1 ISO_W=`. `space-polish.mjs` · small swaps under floors; `LOCK_REST=1`, `FACTORS_LIKE=`, `RUN_MAX`, `*_MAX/_MIN`; writes a `.closest.json` and what it missed when it fails; cannot remove a six-day week.

**Repairs (`tools/exact/`)**
- `fewest.py`, `prove.py`, `tiebreak.py`, `quality.py` · fewest cells to change so a rota meets the rules · `--flex --fmax N --time S --hint`; needs `repair` in link.json; cover weeks stay put; the only weekday closer it may use is 15:45 · predates the 31 Oct 55-hour ruling [RM:110]. `model.py`, `common.py` libraries; `check_model.py` with `verdict.mjs` holds the model to the judge both ways.

**Libraries**: `link.mjs`/`linkcfg.py` (settings; `LINK=`, `DAYS_CEILING=` for a what-if), `report-data.mjs` (every sheet figure; `LEGACY=1` old 09:00 split), `rota.mjs` (reading a name, grid or import), `print.mjs` (Chromium, `PLAYWRIGHT_CHROMIUM`).

**Sheets**: `regenerate.mjs` (all; `--check` writes nothing, `--only=CODE`, `--no-ship`), `supplied.mjs` (one design), `fresh.mjs` (headlines, shortlist, waivers), `plain.mjs`, `render.mjs`, `solo.mjs` (libraries; `TECH=1` the technical edition), `rules-sheet.mjs`, `summary-sheet.mjs` (all designs on a page, not for managers), `shortlist-sheet.mjs`, `rota-strip.mjs` (picture of the weeks).
**Retired, in record/links-26/tooling/**: `keep-early.mjs` (cost of putting short earlies back into a design), `today-plus.mjs` (today's 20 weeks kept, six added), `grow-from-24.mjs`, the deck builders, `deck-check.mjs` (deck figures against the grids), `pack.py` (stops on purpose).
**Bilingual**: `check.mjs`, `search.mjs <A|B|B-daytime> [s]`, `sheet.mjs`.

## 9. ENGINE

- `design.js` · reading a shift, hours a week, rest between duties, the longest run, coverage, basic checks. Constants: 12h rest, 4 duties a cover week, run target 6. No imports.
- `fatigue.js` · which of 25 ORR/MRSF factors a rota features, each clear, present, standing or not applicable. Never passes or fails.
- `limits.js` · the 13-day limit and the 219-day ceiling, at the worst case; "unknown" on an empty design, never "ok"; how firmly each may be stated.
- `adjacency.js` · what happens BETWEEN lines: weekly step, weekends, long weekends, blocks, cover spread; and a reorder with switches. Deterministic.
- `generate.js` · a whole rota from headcounts per shift time, or a refusal with its reason (hours short or over, over capacity, no rest). Repairs short rests by same-day swaps.
- `default-targets.js` · Short Run's duty table, the generator's start: 89 duties, 44,100 minutes, 15 times.
- `seed.js` · the same kind of table MEASURED from today's roster; it will not pay a longer link's contract.
- `demand.js` · December 2026 trains per hour, arrivals and departures, movements and carriages, and where nobody is on. The weekday peak ties on movements (23) but by carriages is about 10% heavier in the evening, 17:00. Never a score.
- `window.js` · the hours the station is staffed, per design, so a gap at either end of the day shows. State it whenever two designs are compared.
- `clock.js` · what counts as a time typed in a box.
- `today.js` · hands over today's rotas from today/today.json.
