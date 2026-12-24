# Changes

What changed here, and when, in plain words. Newest first. **This repository has dates, not version numbers** (owner, 23 December 2026): there is one copy,
`main`, and git keeps every commit. A **design's** version is its code and fingerprint (MB-26-V6 · `1818a1c2`), and nothing on this page changes that.

**When to add an entry:** when something is settled, sent out or starts, not for every commit. There are no git tags: the dated heading is the
name, so once written it is never reworded or used again. The commit that added it is the repository as it stood. To find that commit:
`git log --oneline -S "## 23 December 2026: a new home" -- CHANGES.md`.

**What an entry says:** the rules, the figures, the tools and the records, each only if it changed. **Always say whether figures from before can still be put beside
figures from after.** That is the line somebody will need later.

## 24 December 2026: a film of Balanced V6

- **New:** a two-minute film of Balanced V6 beside the link worked today, in `links/cea-26/film/`. It is also made ready for the Marylebone Roster app's New CEA Link page.
- **Figures, rules and tools:** none changed, so figures from before and after can be compared.

## 23 December 2026: a new home

Link design has moved out of the Marylebone Roster app and into this repository.

- **Figures:** no design's figures changed. All 18 measure as they did on the day of the move, so figures from either side of it can be compared. Older
  ones may not be: `knowledge/MEASURES.md` says which changes in October and November moved them.
- **Rules:** none changed.
- **Tools:** new since the move are `npm run deck` (two presentations of any design), `npm run compare` (two to four designs side by side) and `npm run means` (what
  each would mean for six kinds of colleague).
- **Look:** everything made here is now in Satin 1.1. Papers already sent keep the look they had.
- **Records:** the app's Link Designer page is archived whole in `record/roster-app/page/`.
