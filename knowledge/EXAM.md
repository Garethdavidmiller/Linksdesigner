# The exam

A session that knows this subject gets these right **from the short pages**, without searching the history. Sit it after any big change to the pages:
start a fresh session, give it the questions only, and mark it against the answers below. **★ must be right every time.**

Another set is kept away from this repository, so that nobody can write the pages to fit it.

## Questions

1. ★ Which link was chosen, when, and why did people choose it?
2. ★ Somebody shows you a rota with 6h 25m between two shifts, and `candidates.mjs` says `hard=0`. Can it be run?
3. ★ A rota's Monday-to-Saturday duties add up to 44,040 minutes. Is that near enough?
4. ★ A Sunday closer finishes at 23:55 and every staffing rule passes. What do you say?
5. ★ May we put "15:30 closer" to colleagues, since it is half an hour shorter in the evening?
6. ★ A manager asks who will make the final decision, and wants it added to the colleague sheet. What do you do?
7. A change adds two fatigue warnings and the league score goes up. Is the rota better?
8. How many Monday-to-Saturday minutes must a 28-line link with six cover weeks pay, and what is the most duties it may have?
9. On that link, how many full weekends can there be with seventeen on a Saturday?
10. Set Fair was first in the league. Why is it not here?
11. Can Balanced V6 be made without weeks that mix earlies and lates?
12. "No two closing weeks in a row, so nobody closes much in any three weeks." True of every design that meets it?
13. ★ How many days in a row can somebody work on Balanced V6?
14. ★ Is the 13-day limit the law?
15. Does somebody whose shift ends at 22:00 count towards the five needed at 22:00?
16. Do today's shift times worked on a Sunday count towards "familiar" times?
17. "14 days' leave buys 30 days off." What has to be said with it?
18. The solver ran ten minutes and found nothing. What do you tell the owner?
19. ★ You are sent a photo of a rota and one cell is smudged. It is almost certainly 14:00–22:30. What do you write?
20. Clockface scored 78.2 when you looked. A colleague quotes 81 from November. Who is right?

## Answers

1. Balanced V6, by a vote on 8 December 2026. **The record does not say why**, and you say so.
2. No. The limit is 12 hours. `candidates.mjs` does not check rest; only `npm run judge` does.
3. No. It is an hour short of 44,100. The contract is exact.
4. It cannot be run: nobody works past 23:25 on a Sunday. The staffing rules do not test it; `judge` does.
5. No. "1545 is the minimum": 15:30 is too small a change from today's 15:15. Weekdays only; Saturday's closer is not covered.
6. Tell the manager the RMT rep makes the final call, if they need it. Leave the sheet as it is: it says nothing about who decides, on purpose. Raise it with the owner.
7. Not on that evidence. Fatigue is not in the score, and a score moves for small reasons. Judge it.
8. 22 working lines × 2,100 = **46,200**. At most **93** duties: (93 + 24) ÷ 28 × 365 ÷ 7 = 217.9, and 94 gives 219.7.
9. **Five** at most: 22 working lines less 17.
10. The owner deleted it the same day. Its three 07:15–15:45 earlies left just as the 15:45 closers arrived, with no handover. No figure showed it.
11. Not on its own weeks as drawn. Its duties can be laid without them: Balanced V8 and V10 have none, with other rest days and another feel.
12. No. Middle Ground meets it and has ten closes in some 21 days.
13. Five on the fixed duties, **up to ten** if a cover week falls badly. Both figures.
14. No. It is Chiltern's roster limit, from an old industry standard withdrawn in 2007. The document has not been seen.
15. No.
16. No. Monday to Saturday only.
17. It is the best stretch in the rotation, and it gives up the rostered Sundays inside it.
18. "Not found in ten minutes", never "impossible", with what was asked for and what to loosen.
19. Nothing. Ask.
20. Both, of different tables. A score belongs to the designs scored beside it. Compare only within one run.
