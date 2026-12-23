# Sources: where each fact comes from, and how sure we are

**Do not make a fact sound firmer than it is.** A colleague or a manager may ask "says who?", and this page is the answer.

| Fact | Says who | How sure |
|---|---|---|
| 12 hours between shifts | The owner, as Chiltern's limit | Firm |
| **13 days worked in a row at most** | The owner, as Chiltern's limit | **Company policy, and the document has never been seen.** Its origin is the post-Clapham Hidden standard, which was withdrawn in 2007, so never call it the law or today's industry limit: say "Chiltern's roster limit" (`engine/limits.js`) |
| 35 hours a week, the contract | The CEA contract | Firm |
| 219 contracted days a year | Today's own roster, counted | Firm as a count. It is the owner's ceiling, not the company's |
| **Four at the open, three at the close, five after 22:00, ten on a Sunday** | The owner, 29 September | **Confirmed out loud only.** Worth getting in writing before the next link |
| **26 lines** | The owner | Confirmed out loud |
| Station hours, 06:20 to 23:55, Sunday 07:15 to 23:25 | The owner. The Sunday close is agreed practice | Firm |
| Ticket office 06:30 to 22:10, Sunday 07:30 to 21:40 | National Rail's station page, 6 November 2026 | Firm on that day. Check it again for a new link |
| 20 minutes to cash up | The owner, 6 November | Firm |
| Today's Saturday office lates finish at 22:00, ten minutes before it shuts | Today's roster | A known oddity. "Leave for now" |
| Trains and carriages by hour | The December 2026 timetable files, measured. In `engine/demand.js` | Firm for that timetable. **A new timetable means measuring again.** Watch for a `+` on a time, and for times Excel saved as numbers |
| Fatigue thresholds | The ORR's *Fatigue Factors* and rail-industry (MRSF) guidance | The guidance is public. That a rest day resets FF19 is the owner's reading, kinder than the ORR's own words ("consecutive duties"). On the strict reading every link with earlies and lates has the warning. An assessor should be told |
| A cover week is four duties, Monday to Saturday | The owner, 31 October | Firm. **Whether the office ever splits them day on, day off is not known** |
| Cover duties are 8 hours, for the 55-hour figure | Our assumption | An assumption. The sheets give 8h 45m beside it |
| Hourly rate, and time and a quarter on a swap | The CEA rate in November; the swap rate is assumed | Check before quoting pay |
| Starts Sunday 17 January 2027 | The owner, 27 November | **Provisional.** Say "January 2027" |
| Today's rotas | The app, copied to `today/today.json` | As old as its `asOf` |
| How the vote went | `record/roster-app/decisions.md` | The winner only. No numbers and no reasons |

## Where to look things up

| For | Go to |
|---|---|
| A ruling | `RULINGS.md`, then the line it cites |
| Why a design is as it is | `TRIED.md`, then `record/digest/`, then the history |
| The whole story, 1 October to 9 November | `record/links-26/HISTORY.md`. 164,000 tokens: search it, never read it through |
| The notes kept beside the 30-day designs | `record/links-26/30-days-off.md` |
| The 24-line work before that | `record/links-24/README.md`, and eleven of its grids beside it |
| The page the app had for building links, which has gone | `record/roster-app/page/README.md`: the page whole. How it worked: `record/roster-app/page-reference.md` |
| How this repository came about | `record/roster-app/move-plan.md` |

`record/` is the past, kept as it was. Its paths are the old repository's. **When it and a page here disagree, the page here is later:** but
if you think the page is wrong, say so and check the source.

**Not kept anywhere:** the conversations in which most of this was designed, before 25 November. What they decided is here only where the
history wrote it down.
