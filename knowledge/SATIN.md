# Satin 1.1, on a page or a slide

Everything made here is Satin 1.1, the design of the Marylebone Roster app (owner, 22 Dec 2026). The app's **whole guide** is
[`record/roster-app/satin/SATIN_DESIGN_LANGUAGE.md`](../record/roster-app/satin/SATIN_DESIGN_LANGUAGE.md), a copy taken from
app version 30.61 on 23 Dec 2026. Most of it is about screens: menus, pop-ups, buttons. This page is the part a sheet, a comparison
or a presentation has to keep, and where each rule is in the guide. The styles are `links/cea-26/sheets/styles/satin.css`.

## The idea

**A colour always means something, a shape says what a thing is, no space is spent on nothing, and one thing on each page is the
loudest: what the reader came for** (§1). When two rules disagree, the cleaner and more compact page wins (its introduction).

## Colour: one meaning each (§3.1, §3.4)

| Colour | Means here | Never |
|---|---|---|
| **Navy** | structure: titles, a rule, column heads | a filled band across a page |
| **Green** | better than today, or a rule met | decoration |
| **Orange** | worse than today, or worth a look; also an early | a rule broken |
| **Red** | a rule or a hard limit broken | "worse" |
| **Purple** | the design being shown; also a cover week | another design beside it |
| **Gold** | today's link | a highlight |
| **Blue** | a late | |

- **Colour is never the only sign.** Every coloured thing also says it in words or a mark (✓ ▲), so a black and white copy means the same.
- **No design is given a colour of its own** in a comparison. The columns carry names.
- **Use a token, never a typed colour.** Mix in `oklab` (§3.3).

## The kinds of day (§3.2, §6.12)

Early orange, late blue, night grey, cover week purple, each a 14% tint with a 58% edge and its own darker ink. A rest day is plain
paper, outlined. The shift time is always written in it.

## Shape, type and space (§4, §5, §7.3)

- **A tile is a verdict or a kind of day.** Anything else is plain type over a hairline. No box inside a box, no coloured bar down a side.
- **Inter, in three weights only: 400, 600 and 700.** No capitals for emphasis. Figures that line up are tabular.
- **No gradients.** A key for a scale shows its steps.
- **A sheet is full and whole**: nothing half empty, nothing cut from its heading, and never more pages than it needs.

## On paper (§6.12)

White paper with no navy band: the masthead is a small line saying what it is and when, an 18pt navy title, a line of context, then a 2pt navy
rule. A section is 11pt over a hairline. Table rows are ruled in 86% grey, because anything paler vanishes on a laser printer. Every edge is a real
border and every fill is forced, so it prints the same with "Background graphics" off.

## Before a page is finished (§0.4)

1. Look at every page as a picture, beside the last one made. It has to be better, not only different (§2, standard 8).
2. Look at it in grey.
3. `npm test`: `tools/test/satin.test.mjs` holds the colours, weights, tints and fit.

## Keeping it true

The app's Satin will move on. When the owner says it has, copy the guide again, copy the colours from the app's `shared.css` into
`record/roster-app/satin/colours.json`, and run the tests: they name every colour here that no longer matches. Then print, look, and
store the new copies (`npm run sheets`, then `npm run sheets:store`).
