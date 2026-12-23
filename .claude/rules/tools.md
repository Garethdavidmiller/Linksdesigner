---
paths: ["tools/**", "links/*/sheets/**", "links/*/tooling/**"]
---
# The tools

- **No link's shape is typed into a script.** Lines, cover weeks, hours, staffing: from `link.json`, through `link.mjs` or `linkcfg.py`. `tools/test/other-lengths.test.mjs` runs them at 28.
- A new switch is **off unless set**, so an old command still means what it did. Say what it does in the script's header, with the date.
- `judge.mjs` counts the hard limits from the cells and then checks the engine agrees. Keep both: one alone cannot catch its own mistake.
- A rule added to `judge` needs a rota that breaks it, in `tools/test/judge.test.mjs`.
- Everything printed or shown is Satin 1.1: `links/*/sheets/styles/satin.css` first, its tokens and no other colour (`tools/test/satin.test.mjs`); the rules are `knowledge/SATIN.md`. After a change to a page's look or words: `npm run sheets`, then `npm run sheets:store`. A sheet already sent is its stored PDF and is never printed over (`keepSent`, `print.mjs`).
- Give a solver four workers at most on this machine, and one long run at a time.
