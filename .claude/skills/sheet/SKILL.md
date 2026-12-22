---
name: sheet
description: Make or remake a printed proposal sheet, a comparison or a deck for a link design. Use when somebody wants something to show, print, send or take to a meeting.
---
# Make a sheet

**A what-if, for the owner to look at:** `npm run draft -- <rota> --beside "<the design it changes>" --title "…" --line "…"`, then steps 4 and 5. It needs no name, code or
keeping, and its front page sets it beside that design, every figure from the judge. `--notes` adds what no figure says; `--out` puts it somewhere else. Not for colleagues.

**A proposal:**

1. The design must be kept first (`record` skill). A sheet carries its fingerprint.
2. Read `knowledge/PEOPLE.md`, "What colleagues may be told". Who is it for?
3. Add one entry to `links/cea-26/sheets/regenerate.mjs` and its strap: what it is, naming no other design. Then `node links/cea-26/sheets/regenerate.mjs --no-ship`; it writes to
   `links/cea-26/sheets/out/`.
4. **Look at every page as a picture.** Text under the footer, a table cut off, a figure split from its unit: none of the checks see all of it.
5. **Read every sentence against the figures.** "Only", "most", "none": true of every design, today as well?
6. Print one page of an old sheet beside it. Same sizes, same footer height? If one element is too wide, the browser shrinks the whole sheet without a word.
7. `npm run sheets:check`, then show the owner the pictures before calling it done. Nothing is sent or published unless they ask.

A new link needs its own copy of `sheets/`: the words in these are about 26 lines. Decks are in `links/cea-26/presentations/`, with the ones they were made from in `templates/`; the
scripts that built them are in `record/links-26/tooling/` and are not run here.
