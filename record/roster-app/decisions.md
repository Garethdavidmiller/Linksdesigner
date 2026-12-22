# What the app's decisions file said about the links

*Copied whole from `docs/DECISIONS.md` in the Marylebone Roster app, 22 December 2026 (v30.56). The record: never edited.*

## The New link pack's PDFs open in the app, drawn by PDF.js (owner, 10 Nov 2026)

On an iPhone installed from the mirror an in-scope PDF opened in the app's window with no way back, so the
pack's PDFs are drawn in a panel with a ✕ (`pdf-viewer.js`, PDF.js vendored, fetched on first open, never
precached).
**The viewer moved to PDF.js 6.5.438, the roster reader's version (owner, 2 Dec 2026)**, from 5.7.284, the
newest release whose legacy build still targeted iOS 16.4. PDF.js 6's legacy build targets Safari 18, so an
iPhone on iOS 16.4–17.3 cannot draw a file here: before the library loads, `libraryCanRun` (`pdf-viewer-core.js`)
checks for what the build calls with no stand-in, and such a phone is told its software is too old and pointed to
"Open the PDF on its own", or to the phone's browser where that link is not offered — never a broken panel. The
rest of the app keeps the 16.4 floor. `useWasm: false` still keeps the CSP narrow (`pdf-viewer.js` header;
`dependency-pin-parity.test.mjs`, which holds the version on its own, not tied to the server's). **Reopen the
viewer:** the pack moving outside every install's scope, or PDF.js proving too heavy for the oldest phones. **The first has happened** (20 Dec
2026, `newlink-pack/` on `myb-roster.firebaseapp.com`): keeping the viewer is the owner's call.

## The new CEA link: what the December 2026 plan settled (owner, Aug–Nov 2026)

What is open is `ROADMAP.md` → The new CEA link; the rules are `docs/links-26/RULES.md`; the workspace is
`.claude/rules/link-designer.md`. "Dec 26" means the December 2026 TIMETABLE CHANGE, not 26 December.

**Who leads (owner, 4 Nov 2026).** The RMT rep leads the roster change and makes the final call on which
proposal goes forward; the developer built the tool and the pack. **What colleagues read is deliberately vague
about this process: do not carry it into the page or the pack** (`newlink-config.js` header;
`newlink-config.test.mjs`, `e2e/newlink.spec.js`).

**CEA headcount is driven by posts, not trains**: the measured service is EVIDENCE beside the cover, never a
target. **The staffed window** is `DEFAULT_WINDOW` (`link-designer-window.js`); **no duty runs past 23:25 on a
Sunday**, so the later Sunday movements are a neutral fact, never a finding. **The staffing requirement** comes
from the December 2026 staffing, not denser lines, which is why the generator refuses a table that misses the
contract either way. **Re-measuring a timetable file** has two traps (a `+` in a time; Excel serial fractions).
**Not built: an automatic optimiser.** The full record is in git (above).

## The Links Selector puts a proposal on dates (owner, 27 Nov 2026)

The New CEA Link page shows proposals as WEEK NUMBERS so one is never read as a roster
(`newlink-boundary.test.mjs`); the Links Selector shows dates on purpose, made unmistakable — its own name and
colour, "A proposal, not your roster" on every month and day panel, and nothing recorded drawn ("Leave out").
Audience: New CEA Link's, through `PAGE_POLICIES.selector` (`auth-policy.js`); the switch it had, `CONFIG.LINKS_SELECTOR_OPEN`, was retired on 19 Dec 2026. Built from the Calendar's cell builders and swipe, never
`buildCalendarContainer` (`links-selector-render.js`); the rotation is `links-selector-core.js`. The two pages
lead to each other; the other views (Year, Compare all, Compare with mine) open only from a tab or an address,
never remembered; "Your roster today" reads the base roster only, no Firestore.

## The vote's result: Balanced V6 is the new CEA link (8 Dec 2026)

`CHOSEN` switched both pages through one function, `chosenProposal` (owner, 6 Dec 2026): **New CEA Link —
the winner leads** (its weeks first; the other two kept as the record) and **the Links
Selector — the winner only** (no picker, no Compare all; a link naming another opens the winner, said).
**No push** (owner). The Calendar, Team Week and
Pay draw today's link until the rotation is on the roster (`ROADMAP.md`).

**The page is now the guide to it** (owner, 22 Dec 2026). Built to compare three,
it made a colleague read past two they will never work. The comparison, and the other two's weeks and
files, are kept whole in one folded card.
