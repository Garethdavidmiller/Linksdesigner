# Links — a shorter bilingual link

**Where it stands (29 December 2026).** Nine discussion drafts: ways to work the bilingual link in 6 lines instead of
today's 8. Options A, B and the Wildcard are from 27 November; Option C and Wildcard 2 were added on 28 December, and Wildcards 3 and 4 and Options D and E on 29 December. Nothing is decided. The
bilingual contract is being phased out (`RULES.md` → Facts), which is why a shorter link is being looked at.

**The shortlist is Option C, Option D and Wildcard 4** (29 December 2026). They have two sheets of their own:
`satin/bilingual-6_at-a-glance.pdf`, one side with today's rota and the three, each with its selling point and its trade-off, and
`satin/bilingual-6_side-by-side_Option-C_Option-D_Wildcard-4.pdf`, every figure on two sides. Both are made from `sheets/shortlist.json`. The other six are kept.

**Look in `satin/` first:** a six-page proposal for each, the four-sided comparison of all nine beside today's link, and
each rota as a plain table. The comparison, Options D and E and Wildcards 3 and 4 are dated 29 December 2026, the rest 28 December.

| | Fingerprint |
|---|---|
| Option A | `199eb106` |
| Option B | `8646bcf4` |
| Option C | `26278662`. An earlier draft, `ad1f09cc`, had this name for part of a day and no 07:00 start: go by the fingerprint |
| Option D | `f662cc8f` |
| Option E | `9bf49040` |
| Wildcard | `07b5fecd` |
| Wildcard 2 | `ad738799`. An earlier draft, `73dfbc19`, had this name for part of a day and 1 Sunday in 2: go by the fingerprint |
| Wildcard 3 | `b516485e` |
| Wildcard 4 | `f54d6baf` |

**Patterns only.** Never a colleague's name beside a line or a shift. The sheets name the person to ask, as the CEA sheets do.

**The November PDF counts weekends the old way.** Since 25 December 2026 a weekend that ends on a cover week's Sunday is no longer
counted as off (`RULES.md` → Facts). The PDF was shared before that and stays as it was, so its 7 for today and 9 for
Option A are now none; Option B and the wildcard keep their 17. Do not rebuild it for this
alone: its sentences were written for the old figures.

## What is in this folder

| | What it is |
|---|---|
| `satin/` | **the sheets as they print now**, in Satin 1.1: nine proposals, the comparison of all nine, the shortlist's two sheets, and the plain tables |
| `sheets/` | the scripts that make them; `sheets/README.md` says how, and what is fixed |
| `bilingual-6-line-options.pdf` | the November sheet, before Option C: today's link and Options A, B and the wildcard as rosters, then the numbers for one person over a year and each option's gains and costs, on three A4 pages |
| `RULES.md` | the rules every option keeps, and what each option is for |
| `tooling/options.json` | all nine options' rosters, line by line — the one source every sheet is built from |
| `tooling/rules.mjs` | the rules and measures as arithmetic, shared by the three scripts below |
| `tooling/check.mjs` | checks every option against every rule, prints the numbers, and fails on a breach |
| `tooling/search.mjs` | looks for options inside the rules |
| `tooling/sheet.mjs`, `tooling/sheet.css` | build the November PDF, Options A, B and the wildcard only, from `options.json`, every figure worked out, none typed |

Today's link is read from `today/today.json`, a copy of the app's rotas with its date in it (`asOf`). Refresh it before
quoting a comparison (`today/README.md`).

## Changing an option

**All nine have been printed, so a changed rota is a new design with a new name** (`test/bilingual-sheets.test.mjs` holds their
fingerprints). To print a new one, see `sheets/README.md`. The steps below are how the November sheet was made.

1. Edit its rows in `tooling/options.json`. **Change Option B and the wildcard together**: the wildcard must stay Option B
   with every 07:00 start at 06:20 and each Sunday an hour longer, and `check.mjs` fails if it does not.
2. `node links/bilingual-6/tooling/check.mjs` — every option must meet every rule.
3. `node links/bilingual-6/tooling/sheet.mjs` — rebuilds the PDF. It must stay three pages; the script says how many it
   wrote. Its gains and costs are worded in `sheet.mjs`, so read them again after a change: the figures in them update,
   the sentences do not.
4. Commit the PDF with the change.

**The PDFs need Chromium.** `tools/print.mjs` finds the cloud image's; `PLAYWRIGHT_CHROMIUM` names another.

## Searching again

`node links/bilingual-6/tooling/search.mjs <A|B|B-daytime> [seconds]` prints the best rosters it found, each with its
JSON for `options.json`. It is random, so run it several times (four at once on four cores) and keep the lowest cost; a
four-minute run of `B` finds a handful that keep every rule. How it weighs one roster against another is its header
and `RULES.md` → The search.
