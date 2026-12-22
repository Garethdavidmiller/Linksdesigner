# Today's rotas

`today.json` holds the rotas worked now, copied from the Marylebone Roster app: patterns only, never a name. It ages.
**Look at `asOf` before calling anything in it "today's".**

**To refresh it**, a session needs the app's repository attached. The rotas are `weeklyRoster`, `bilingualRoster`, `cesRoster`
and `dispatcherRoster` in the app's `roster-cycle-data.js`; the version is `APP_VERSION` in its `roster-data.js`. Copy the
patterns, set `asOf` and `appVersion`, run `npm test`, and say in the commit what changed.

**One file here must NOT follow the app**: `links/cea-26/today.json` is the 20-line link as it stood when the 26-line link was
voted on. It is what every design was compared with, and the comparison has to stay as people saw it.
