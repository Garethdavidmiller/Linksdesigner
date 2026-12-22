---
paths: ["engine/**"]
---
# The engine

Copied from the Marylebone Roster app on 22 December 2026 and kept here now. **Its answers are what every sheet and every printed figure rests on.**

- Read a file's header before changing it. Each rule there has a reason, and most have a mistake behind them.
- After any change: `npm test`, then `npm run known`. If `known` moves, the change altered a published figure. That is either a fault or the whole point; never "close enough".
- `limits.js`: the wording of the 13-day limit follows its evidence. Do not call it the law.
- `demand.js` is measured from the December 2026 timetable. Never adjust it to help a design.
- No package, no build step: plain JavaScript that Node runs as it is.
