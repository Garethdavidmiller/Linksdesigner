---
name: sheet
description: Make or remake a printed proposal sheet, a comparison or a deck for a link design. Use when somebody wants something to show, print, send or take to a meeting.
---
# Make a sheet

**A what-if, for the owner to look at:** `npm run draft -- <rota> --beside "<the design it changes>" --title "…" --line "…"`, then steps 4 and 5. It needs no name, code or
keeping, and its front page sets it beside that design, every figure from the judge. `--notes` adds what no figure says; `--out` puts it somewhere else. Not for colleagues.

**A proposal:**

1. The design must be kept first (`record` skill). A sheet carries its fingerprint.
2. Read `knowledge/PEOPLE.md`, "What colleagues may be told". Who is it for? Then `knowledge/SATIN.md`: how it must look.
3. Add one entry to `links/cea-26/sheets/regenerate.mjs` and its strap: what it is, naming no other design. Then `node links/cea-26/sheets/regenerate.mjs --no-ship`; it writes to
   `links/cea-26/sheets/out/`.
4. **Look at every page as a picture.** Text under the footer, a table cut off, a figure split from its unit: none of the checks see all of it.
5. **Read every sentence against the figures.** "Only", "most", "none": true of every design, today as well?
6. Put it beside another sheet made since 22 Dec 2026. Same sizes, same footer height? The printer refuses a page that is too long, too wide or too small to read, and says which.
7. `npm run sheets:check`, then show the owner the pictures before calling it done. Nothing is sent or published unless they ask. Once a kept
   design's sheet is right, `npm run sheets:store` puts it in `links/cea-26/satin/`.

**A choice between designs:** two pages, any two to four designs, one side of A4 each, from `links/cea-26/sheets/side-by-side.mjs`.

- `npm run compare -- "A" "B" ["C" "D"]`: every figure beside today's link. Where they differ first, then what each has alone, then what they share.
- `npm run means -- "A" ["B" …]`: what each means for somebody who prefers earlies, prefers lates, swaps for overtime, works their Sundays, wants no overtime, or saves leave.
- A rota that is not kept goes in as `"A working name=rota.json"`; the page then says it is a draft and goes to `private/`.
- They choose their own type size to fill the page, and stop rather than print too small. Steps 4 and 5 above still apply: look, and read.

**The look of everything made here is Satin 1.1's**, the app's design (owner, 22 Dec 2026). Every page and slide stands on `links/cea-26/sheets/styles/satin.css`; `proposal.css`, `beside.css` and
`folder.css` add what one kind of page needs. Green is better or met, orange worse or worth a look, red a rule broken, gold today, purple the design, navy structure; an early is orange, a late blue,
a cover week purple, a rest day plain. Use the tokens, never a colour of your own, and size in `em`: each page is fitted to its paper by itself. `tools/test/satin.test.mjs` holds all of it.

**A sheet already sent stays as it was sent.** Its stored PDF is never printed over; a new print goes to `links/cea-26/sheets/out/`. Only `--again` replaces one, and only when the owner asks.

**A presentation:** `npm run deck -- "<design>"` makes two, for colleagues and for managers, each a `.pptx` to edit and a `.pdf` to send, in `links/cea-26/sheets/out/`.

1. `--beside "A,B"` adds what this design gives and costs against those, for managers only. Ask which ones: colleagues are only ever shown today's link.
2. `--notes notes.json`, `{ "different": ["…"] }`, adds up to four plain lines on what makes it different. **You write these; the owner reads them before anybody else.**
   No figures, no recommendation: it refuses both.
3. Read `links/cea-26/presentations/words.json` first. It holds what no rota does: why the link changes, what is settled, what happens next. Is it all still true?
4. Then steps 4 and 5 above. Text that does not fit stops the build; text that fits and reads badly does not.
5. It goes in `links/cea-26/presentations/` only when the owner says it is finished. The seven designs' decks there were made by hand and stay as they were sent.
6. A rota that is not kept needs `--title "…"`, says DRAFT on every slide and is written to `private/`, which git ignores. **Never move it out of there.**

It needs `pip install python-pptx`, the Inter fonts (`apt install fonts-inter`) and LibreOffice for the PDF.

A new link needs its own copy of `sheets/`: the words in these are about 26 lines. The scripts that built the older decks are in `record/links-26/tooling/` and are not run.
