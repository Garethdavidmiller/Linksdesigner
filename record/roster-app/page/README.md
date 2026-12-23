# The Link Designer page, as it was

The page the roster app had for building and comparing links by hand, kept whole on 23 December 2026 before the app removed it: its 53 files, its tests, its
rules, its reference and six pictures of it (`e2e/visual-baselines/`). It had been switched off for everybody since 27 November.

**It is a record. Nothing here runs, and nothing here is kept up to date.** What it did is done by this repository's own commands: build
(the `search` skill), check (`judge`), rank (`league`), compare (`compare`, `means`) and print (`draft`, `sheet`, `deck`). What it had that they do not is
moving a duty with a finger, and saving a design for another designer to open.

- **To see it working again:** take the roster app's repository at commit `45c27b4d3`, set `LINK_DESIGNER_ENABLED` to `true` in `roster-data.js`, serve the
  folder and open `link-designer.html`. That commit is a complete app with the page in it.
- **Its maths is not lost:** `engine/` is where it lives now. It was copied from these files, and it is the copy to change.
- **What was changed in the copy:** colleagues' names used as labels in the tests, for made-up ones, and the two dotted folders are named without the dot so
  no session loads their rules.
- **What is not here:** the designs people saved in it. They were never files. They stay in the app's database until the owner says otherwise.
