# Where things stand

*Checked 28 December 2026. If you change one of these facts, change it here in the same commit.*

## In one minute

- **The new CEA link is Balanced V6** (`MB-26-V6`, fingerprint `1818a1c2`). It won the vote on 8 December 2026. 26 lines, five of them cover weeks.
- **It starts in January 2027**, provisionally Sunday 17 January. Say "January 2027" until the owner says the day is agreed.
- **Nothing is being designed now.** This repository keeps the tools, the designs and the reasons ready for the next time.
- S. Silva, the RMT rep, leads the change. The owner built the tools and rules on everything here.

## What people are likely to ask next

| They ask | Start with |
|---|---|
| "Can V6 be made better before it starts?" | Colleagues voted for V6 as it is, so any change is the owner's to raise. Ask what they have been sent already (below, "What is not here"), then the `what-if` skill |
| "What would X do to it?" | the `what-if` skill |
| "Somebody has sent me a rota" | the `read-a-rota` skill. Read every cell; guess none |
| "We need a link of another length" | the `start-link` skill |
| "Which was the best design?" | There is no single answer. V6 won the vote and is last in the league; Level Crossing is first by less than counts |
| "Why did people choose V6?" | **The record does not say.** Its edges are the most breaks of three days or more and well-spread closes. Whether that is why, nobody wrote down |
| "Can you make the sheet?" | the `sheet` skill |

**One thing to tell the roster office about V6:** cover week 6 sits between two weeks with closes in them, so filling it with closes too makes
three late weeks in a row. The sheet says so.

## The three that were on the shortlist

`npm run judge -- today "Balanced V6" "Level Crossing" "Middle Ground"` prints them side by side.

| | Gives | Costs |
|---|---|---|
| **Balanced V6** | Most breaks of three days or more of the three, about 6 a year (today 13); short runs of one kind of week; no two closing weeks together; two rest days or more at every change between earlies and lates; 30 days off for 14 days' leave | Twice the single rest days; few weeks on one shift time; a big change of start each week; ten days in a row, and up to four fatigue warnings, if a cover week falls badly; six full weekends off, not seven; the weakest weekday fit |
| **Level Crossing** | No fatigue warning in any cover-week placement tested; most 06:20 starts; steady weeks; 30 for 14 | Fewest long breaks, about two a year; a weaker Saturday fit than Middle Ground |
| **Middle Ground** | No shift over 8h 30m on any day; steady weeks; 30 for 14 | Only four at every open; the biggest loss of Sunday pay; ten closes in some 21 days |

## What is where

| | |
|---|---|
| `links/cea-26/` | the new CEA link: settings, rules, 18 designs, sheets, decks |
| `links/cea-26/satin/` | **every design as it prints now**, in Satin 1.1: look here first. The papers people were handed are in `designs/`, `pdf/` and `presentations/`, in their old look |
| `links/cea-26/film/` | the two-minute film of Balanced V6 beside today's link, and its credit |
| `links/bilingual-6/` | a six-line bilingual link: nine discussion drafts, Options A to E and four Wildcards, with their sheets. **Shortlist: Option C, Option D and Wildcard 4.** Nothing decided |
| `links/_example-28/` | settings for a 28-line link, to copy |
| `today/` | the rotas worked now, copied from the app. **Check `asOf`** |
| `knowledge/` | what is known, in short pages |
| `tools/`, `engine/` | the scripts, and the maths under them |
| `record/` | the full history |

## What is not here

**This repository is public.** Ideas nobody has been shown are not written in it: the owner keeps them as files and can attach them to a session.
If a question sounds as if it has been worked on before and no page has it, ask.

## Still open

1. The start day.
2. The 13-day limit's document, and the staffing levels in writing.
3. Why people chose V6. Ask the RMT rep; write it down.
4. How early or late, and how much notice, a cover week is given.
5. The six-line bilingual link.
6. The Marylebone Roster app's Link Designer page went on 23 December 2026 (v30.61); it is archived whole in `record/roster-app/page/`. A page for
   moving shifts by hand may be built here later, when somebody needs one.
