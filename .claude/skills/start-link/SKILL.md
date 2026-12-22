---
name: start-link
description: Set up a new link of any length, or a new set of rules, in this repository. Use when somebody says there will be a new link, a different number of people, or a new timetable to staff.
---
# Start a link

1. **Ask only what cannot be known here**, in one message:
   - How many lines, and how many of them cover weeks?
   - The fewest on at the open, at the close and after 22:00; the fewest on a Saturday and a Sunday.
   - Station and ticket-office hours, if they have changed.
   - Is today's contract still 35 hours, and the ceiling still 219 days?
   - What must this link do better than the last? What did people dislike?
   - Who asked, and is any of it in writing?
2. Copy `links/_example-28` to `links/<name>` and fill in `link.json`. `name`, `lines`, `coverLines` (as even as the length allows), `heads`, `earlies`,
   `least`, `hours`, `office`, `starts`. `today` points at the rota being replaced: refresh `today/today.json` first (`today/README.md`), then **freeze a copy** in the link's folder,
   in its own shape: `{ "about": "…", "today": <that file's rotas.main> }`, as `links/cea-26/today.json` is.
3. Write `links/<name>/RULES.md` from `links/cea-26/RULES.md`: only what differs, and who said so.
4. The rulings for it go in `knowledge/RULINGS.md` in a section of their own. **Do not carry a ruling over without asking**: some were for one brief.
5. A new timetable means measuring the trains again: `engine/demand.js`, and `knowledge/SOURCES.md` for the traps.
6. Do the arithmetic for the new length (`knowledge/METHOD.md` section 2) and tell the owner what it already settles.
7. `npm test`, then the `search` skill. At a new length start with loose floors: `tools/test/solvers.py` has the line that works at 28.
