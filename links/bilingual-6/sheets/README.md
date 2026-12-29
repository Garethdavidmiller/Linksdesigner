# The bilingual proposal sheets: how to make them, and what is fixed

    node links/bilingual-6/sheets/sheets.mjs                 the designs in designs.json
    node links/bilingual-6/sheets/sheets.mjs links/bilingual-6/sheets/shortlist.json out/shortlist   the shortlist's two sheets
    node links/bilingual-6/sheets/sheets.mjs my-designs.json any other list

Each design gets a six-page PDF and a plain table of its rota. Two to ten designs also get a comparison: two sides, three when there are more than five, or four when there are more than seven, so the rotas stay big enough to read. With two or three designs the comparison names them, at the top and in its file name, as the CEA side-by-side does; to recount that one, give `recount.py` the folder and then their names (`Option-C Option-D Wildcard-4`).

**The shortlist at a glance** is one side: today's rota and each design's, with its selling point and its trade-off. It is made when two or three designs each have `sell` and `cost` in the list, one short sentence each, with a figure written as `{its name}`. `sellBest` and `costWorst` name the measures the sentences rest on, and nothing prints if another design in the list beats them. Everything lands in `out/`, which git ignores, or in a folder named after the list. **Copy the PDFs and tables to `../satin/` only when the owner says a design may be public;** until then keep the list and the output in `private/`.

**To add a design,** give it an entry in the list: `key`, `name`, `created`, `strap` (one plain line), `brief` (a few words for the comparison) and `rota`
(six weeks, written as in `links/bilingual-6/tooling/options.json`). For a kept design the `key` is enough: its rota is in `options.json` and its words in `designs.json`. Write nothing else: every sentence is worked out from the rota. **No two entries may share a `key`**, even in a trial list, or both print the last one.
A rota that breaks a rule in `links/bilingual-6/RULES.md` is refused, and the message says which rule.

## What is fixed

1. **Pages, in the main CEA sheet's order:** on one page, against today, the rota, shift times, limits and fatigue checks, can I trust these numbers.
2. **The rota is the CEA grid.** Its stylesheet draws it. The count of people on duty is left out and the weekend is added.
3. **Page 2 marks what the CEA page 2 marks:** a limit, the fatigue guidance or a plain gain. Everything else is unshaded. The comparison marks every row that can be better or worse, as the CEA comparison does, except starts at 06:20 and at 07:00 or earlier.
4. **Nothing about demand:** no trains, staffing levels or count of people on duty. Every sheet does say, in one fixed sentence (`PURPOSE`), why the link is still a full one.
5. **Plain words.** Say what a thing means where it is used. "Up to" is always the worst a cover week could do.
6. **Pay** is the change from today at the CEA rate, by the CEA sheets' own sum, and is never marked as a gain.
7. **Nothing recommends.** Gains and concerns are both listed in full on page 1.

## Counted as the CEA sheets count

A weekend, or a break of three days, that ends on a cover week's Sunday is not counted as off (`links/bilingual-6/RULES.md`; owner, 25 December 2026: "Cea way").

**Before sending anything:** `python3 links/bilingual-6/sheets/recount.py links/bilingual-6/satin` counts every printed figure again from the plain
tables, with none of the sheets' code, and reads the PDFs to compare. It must end "0 differ". It needs `pdftotext`, and its list of designs is typed at `names`. (28 December 2026: it found the weekend after
Option C's cover week left out of "Weekends working one day", 17 printed where 26 was right.)
