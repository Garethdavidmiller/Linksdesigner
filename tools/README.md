# The tools

Commands first, scripts second. Anything not here explains itself in its first lines.

**Setting up.** Node 22 or later runs everything but the solvers: nothing to install. Solvers: `pip install ortools pulp` (tested on ortools 9.15.6755 with pulp 3.3.2 and with pulp 4.3.1; on pulp 4 `exact-skeletons.py` has been run only as far as a layout that cannot be made). Printing: Chromium with
Playwright, both on the cloud image; `npm i -g playwright` elsewhere, or name a browser in `PLAYWRIGHT_CHROMIUM`.
**Another link:** put `LINK=<folder under links/>` before any command.

## Commands

| Command | Does |
|---|---|
| `npm run known` | Are the figures still the figures? First thing in every session |
| `npm run judge -- <rota> [<rota> …]` | Every rule on one rota, or several side by side. A design's name, a grid or an import file; `today` is today's link |
| `npm run keep -- <rota> "<Name>" <CODE> [folder]` | Judge it, name it, store it |
| `npm run league` | Rank every design. `EXTRA="Name=grid.json"` adds one |
| `npm run sheets:check` | Every shipped sheet still matches its grid |
| `npm run draft -- <rota> --beside "<design>" --title "…" --line "…"` | A what-if as a sheet for the owner, set beside the design it changes |
| `npm run deck -- "<design or rota>" [--beside "A,B"]` | Two presentations, one for colleagues and one for managers, each to edit and to send. Any rota that is not a kept design is marked as a draft |
| `npm run compare -- "A" "B" ["C" "D"]` | Two to four designs side by side with today's link, one page |
| `npm run means -- "A" ["B" …]` | What each would mean for six kinds of colleague, one page |
| `npm run sheet` | One sheet for a supplied rota: read the script's first lines |
| `npm run handover -- "<Name>" [Sunday]` | The agreed rota as one small file, for whoever puts it into the app (nothing in the app reads it by itself) |
| `npm test` | Engine, judge, other lengths, keep, pages. A minute or two |
| `npm run test:solvers` | The solvers rebuild two shipped designs cell for cell. 15 seconds |
| `npm run selfcheck` | The tools agree with themselves. **It does not check a rota** |

## Making a rota

| Script | Use it to |
|---|---|
| `final-table.mjs` | find the shift times for one kind of day |
| `half-hour-pool.mjs` | list times on the hour and half hour for it |
| `assemble-table.mjs` | join a weekday, a Saturday and a Sunday into one duty table |
| `table-of.mjs` | count the duty table of a finished rota. **Prefer it to the saved tables**, some of which still have the Saturday office at 22:00 |
| `exact-rota.py` | lay a table on weeks, improve a rota, or check one against floors. **The one to reach for** |
| `leave-layouts.py` | find rest days that give a leave figure |
| `rest-days.py` | ask what the rest days allow, for Balanced V7's duties only |
| `exact-skeletons.py`, `exact-floor.py` | find rest-day layouts, or prove the fewest single rest days |
| `exact/fewest.py`, `prove.py`, `tiebreak.py`, `quality.py` | repair somebody's rota in the fewest changes. **Older than the 31 October rule on cover Sundays** |
| `anneal.mjs`, `anneal-from.mjs` | search at random, when there is nothing to start from |
| `skeleton.mjs`, `skeleton-start.mjs`, `skeleton-from.mjs`, `space-polish.mjs` | the rest-day method before the solver, and its polish |
| `carry-order.mjs`, `rota-polish.mjs`, `order-polish.mjs` | put one design's weeks under another's duties, and improve them |

## Measuring one

Each takes a design's name, a grid or an import file, as `judge` does.

| Script | Gives |
|---|---|
| `factors-like.mjs <a> <b>` | every fatigue figure, side by side |
| `closing.mjs <rota>` | closing weeks, closes in 14 and 21 days, switches |
| `leave.mjs <rota>` | what leave buys |
| `blocks.mjs <rota>` | runs of early and late weeks |
| `candidates.mjs <rota> …` | a quick line each. **`hard=0` does not mean legal** |

`report-data.mjs` is what every sheet and tool reads its figures from; `link.mjs` and `linkcfg.py` read the settings; `rota.mjs` reads a rota;
`cover-placement.mjs` places the cover weeks every way; `random.mjs` is the seven searches' random numbers. **A seed is a new run only with
`FULL_CYCLE=1`** (25 December 2026): unset, the numbers fall into a short loop (10,466 numbers for most seeds), as every recorded run did.
