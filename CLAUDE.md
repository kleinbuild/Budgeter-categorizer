# Budgeter

Monthly budget planner. The whole app is one file, `app/index.html` (HTML, CSS and vanilla JS, no build step). It runs in two places:

- **A browser**, by opening `app/index.html`. Data is in that browser's localStorage only.
- **The desktop app** (Electron, `main.js`; built for the Mac by `install.sh`, `npm start` elsewhere).

**This fork is not hosted on claude.ai.** The original Budgeter project was published as a claude.ai artifact, so the page still has code paths for `window.claude` (account sync through `claude.use('db')`, `downloads`, `sample`, `user`). They stay dormant here because `window.claude` never exists. Don't publish this app to claude.ai, and don't plan work around it.

Desktop details: `window.claude` doesn't exist there, so the app falls back to localStorage only and saves files with an `<a download>` link. AI features (reading PDFs, screenshots and statement text; Ask about your spending) use a local model, `gemma3:4b`, through Ollama on 127.0.0.1:11434. The page reaches it through `window.budgeterDesktop` (`preload.js`); `main.js` makes the Ollama calls (JSON-schema output for transactions, streamed chat for questions) and pulls PDF text with `pdfjs-dist`. In the page, `sampleCaps()` hides the difference between Claude on the web and Ollama on desktop: `s.json()` reads transactions and `chat()` answers questions.

This folder is the source of truth. Edit `app/index.html` here; the desktop app picks it up on the next `npm start` or `bash install.sh`.

## Rules for changes
- Every `claude.use(...)` call must keep working when it resolves `null` or `window.claude` is missing. That is always the case in this fork.
- The page loads nothing from the internet: system fonts only, no CDN scripts or stylesheets. Only `main.js` talks to the network, and only to Ollama on this machine.
- Don't break saved data: the localStorage prefix is `budgeter:`, backups are `{app:'budgeter',version:2,plan,tx}`, and restore also accepts the old `monthly-planner` v1 backups. Put schema changes in `upgrade(p)`, which runs on load and on restore.
- Keep the light/dark tokens on `:root` and the phone layout (≤640px) working.
- Don't trust a small model with signs or arithmetic: the AI copies amounts as printed and the app sets the sign (`fromClaude`); for questions the app computes every total in `spendingFacts()` and the AI only explains them.

- Statement imports read the account box first (`stmtAcct`). With statement text, `stmtInfo` keeps a value only where it's printed next to its label and reads the last 4 digits itself; `findAcct` matches by last 4, then file name, then name words (issuer nicknames like BofA and Amex count). Account changes are checkboxes the user sees before import, and older statements default off. The preview lists every row found; rows that match a saved transaction (same date, description and amount, each saved one answering for one row), summary lines (`SUMMARY_ROW`) and overlapping-screenshot repeats start unticked with the reason. Duplicates are checked only against saved transactions, so deleting one makes it importable again. AI category sorting only sends the ticked rows. An account's `last4` is digits only (`fieldProblem` refuses anything else on restore).
- Categories editor (Spending → Categories, `openCats`): a rename or merge rewrites the name in transactions of every month, bills, rules, remembered merchants and charts (`finish()`), and `catUsage()` counts the same places. Anything new that stores a category name needs adding to both. Removing a category changes nothing already recorded. `plan.catsSeen` records that the one-time "Check your categories first" window (`startImport`) was shown.
- Category rules: a remembered "Uncategorized" never overrides a rule, a rule's category is matched to an existing one ignoring case (`canonCat`), and saving rules adds any category they name that doesn't exist yet.
- Your charts (`plan.charts`, `plan.chartSpan`, Trends tab): each one counts a purchase that matches any of its merchant words, tags or categories, excluding the `NOSPEND` categories (Transfer, Bill payment, Income). The app computes every number, and `spendingFacts()` passes the charts to Ask. `checkBackup` has rules for both; the chart editor keeps to the same limits (`MAX_CHARTS`, `MAX_CHART_WORDS`, `MAX_CHART_WORD`, `CH_MAX` months) so the app never writes a backup it would refuse.
- Backups for older versions: with charts, Download backup asks for a full backup or one for 2.5.0 and older (`buildBackupText(forOlder)` leaves out `charts`, the only 2.6 field older restores refuse). Without charts the full backup already leaves the list out. Any new plan field that isn't a plain value needs the same treatment, and a line in that dialog.
- Restoring a newer backup (2.6.1 on): `leaveOut()` runs before `checkBackup()`. It removes fields this version has no rule for that aren't plain values (top of the plan, fields of records, and any unknown key in merch, nw and applied entries) and lists them in the restore question; they're never kept. Known fields are still checked strictly, `__proto__` and format version > 2 are still refused. A new plan field needs adding to `PLAN_KNOWN`.
- Bills don't count against the Overview budget unless `plan.billsIn` is on (a checkbox under Spending vs budget). Logged spending comes from statements and already includes paid bills. Bill payment (paying off a card or loan from checking) and Transfer stay out of spending either way; account balances come from statements, not from logged items.

## Run
- Browser preview: the `budgeter` config in `.claude/launch.json` serves `app/` on port 8765 (localStorage-only mode, same as desktop).
- Desktop dev: `npm install` once, then `npm start`. Install or update the Mac app: `bash install.sh` (builds with electron-builder and copies to /Applications). Electron 44 and later need macOS 13 or newer.
- User guide screenshots: `npm run screenshots` retakes every image in `docs/images/user-guide/` with made-up sample data, a fixed date and a fake local AI, in a headless browser with a throwaway profile. It needs `SCREENSHOT_BROWSER` in `.env`. Retake them after any visible change, and add a shot to `scripts/capture-screenshots.cjs` when the guide gets a new section.

## Machines
This project is developed on more than one computer (Windows, macOS, Linux).
- Committed files use paths relative to the repo root. They never name a machine's folders, user, or installed tool versions.
- Each machine's own settings are in `.env` at the repo root, which is not committed. `.env.example` lists the keys. If `.env` is missing, copy `.env.example` to `.env` and fill it in for that machine.
- Don't assume an operating system or shell: read `DEV_OS` in `.env`. Find tool versions and Ollama models by running the tools (`node -v`, `rustc --version`, `ollama list`), not from notes.
- `.gitattributes` keeps line endings consistent across machines. Don't convert them by hand.

## History
Monthly planner is the v1 ancestor. The first git commit is the old desktop build of it. Budgeter 2.0 began as a claude.ai artifact in the original project; this fork (from 2.1.0) is desktop and browser only.
