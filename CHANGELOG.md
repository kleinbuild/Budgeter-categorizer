# Changelog

Changes in this fork (Budgeter-categorizer) since the original Budgeter 2.0.0. Changes are in `app/index.html` unless an entry says otherwise. After updating it, run `bash install.sh` again, because the installed Mac app is a copy made when it's built.

## 2.7.0 — 2026-12-08

Categories get a home of their own, so you can set them up before your first import and change them later.

### Added
- **Categories** button on the Spending tab. It opens one editor for every category: add, rename, merge, remove, reorder and set budgets. It works at any time, even before the Overview shows Spending vs budget. Each row says where the category is used. Nothing changes until Save.
  - **Rename** changes the name everywhere it's used: transactions in every month, bills, category rules, remembered merchants and charts on Trends (a chart named after the category takes the new name). Before saved data changes, a summary lists what will change.
  - **Merge**: renaming a category to another one's name (ignoring case) moves everything into that one. Its budget is dropped.
  - Removing a category works as before: what's already recorded keeps the old name.
- **Check your categories first**: the first time you click Import statement with no spending saved yet, a one-time window offers to review your categories before importing.
- **Category rules lists your categories.** The rules window shows your categories and the built-in Transfer, Bill payment and Income. Click one to add a line `keyword = Category` with "keyword" selected, ready to type over.
- A user guide with screenshots, `docs/USER-GUIDE.md`, linked from the README.
- `tests/manual-checklist-2.7.0.md`.
- `npm run screenshots` (`scripts/capture-screenshots.cjs`) retakes the guide's screenshots in a headless Chrome or Edge with made-up sample data. Set `SCREENSHOT_BROWSER` in `.env`.

### Data
- The plan gains an optional `catsSeen: true` once the first-import window has been shown, or skipped because spending already exists. Restore refuses a `catsSeen` that isn't yes or no. Backups stay `version: 2`. It's a plain value, so older versions keep it and **Download backup** needs no "for older versions" choice for it.

### Fixed
- In the import window, **Read as CSV** and **Read with local AI** no longer sit inside a stray bordered box. The style for the Overview's "Logged so far" strip was also applied to that row of buttons.

### Known limits
- Tested in headless Edge with sample data, not on the Mac or Windows app yet. See `tests/manual-checklist-2.7.0.md`.
- Renames and merges have no undo. The confirmation suggests downloading a backup first.
- The first-import window doesn't appear for people who already have spending saved; they find Categories on the Spending tab.

## 2.6.1 — 2026-12-06

Backups that work across versions, in both directions.

### Added
- **A backup for 2.5 and older.** With charts, **Download backup** asks which kind, like "Save as" with an older file type: **For 2.6 and later** has everything, and **For 2.5 and older** leaves out your charts (the one thing older versions refuse) and is named `budgeter-backup-DATE-for-2.5-and-older.json`. Without charts there's nothing to choose, because the backup already restores in older versions.
- `tests/manual-checklist-2.6.1.md`.

### Changed
- **Restoring a backup from a newer version.** Until now, one field this version didn't recognise was enough to refuse a whole backup. From 2.6.1, restore keeps what it understands and leaves out the rest. The restore question lists what will be left out and which newer version made the file, so you can cancel, and the toast says how many parts were left out. Left-out parts are never kept.
  - Left out: fields this version has no rule for that aren't plain values (lists or sets), anywhere in the plan, its records or transactions, and any unknown part of a remembered merchant, a net worth month or an applied dividend.
  - Still refused: a field this version knows with the wrong kind of value (for example a balance that isn't a number), a `__proto__` name, and a newer file format (`"version"` above 2).
  - Plain unknown values (text, numbers, yes/no) are kept, as before.
  - This only helps from 2.6.1 on. 2.6.0 and older still refuse a newer backup that has something they don't know, which is what **For 2.5 and older** is for.
- A chart with an unknown field that's a list or set is now left out with a note, instead of refusing the file.

## 2.6.0 — 2026-12-05

### Added
- **Your own charts on Trends.** Type a merchant, tag or category (several with commas) under **Your charts** and click **Add chart**. Each chart follows that one thing month by month, in money spent or number of purchases, with the total, average per month and per purchase, this month, a dashed average line, the merchants it mostly is, and the matching transactions. Charts can be edited and removed, and show the last 6, 12 or 24 months or all of them. **Ask about your spending** is given each chart's monthly numbers. (Ported from upstream 5cbee61.)
- `tests/manual-checklist-2.6.0.md`.

### Changed from upstream
- Charts leave out Transfer, Bill payment and Income, the same categories left out of spending everywhere else in the app. Upstream counted Bill payment, so paying off a card from checking was charted on top of the card's purchases.

### Data
- New plan fields `charts` (a list) and `chartSpan` (months to show; 0 means all).
- **Restore checks charts.** Each chart needs a valid, unique id and a name. Its words, tags and categories must be lists of at most 100 pieces of text of at most 200 characters, and it shows `"amt"` or `"n"`. At most 200 charts. `chartSpan` must be a whole number from 0 to 600. A field a later version adds to a chart must be a plain value, as elsewhere. A backup that breaks one of these is refused with the reason, and nothing changes.
- The chart editor keeps to the same limits, so the app never writes a backup it would refuse.
- Older backups (no `charts`) and `charts: null` restore as no charts.
- **Going back to 2.5.0:** a backup with no charts leaves the list out, so 2.5.0 and 2.4.0 can still restore it. A backup that has charts needs 2.6.0 or later: older versions refuse it with "the plan's \"charts\" is not a plain value" and change nothing. To go back, remove your charts, then download a backup. 2.5.0 also opens data saved by 2.6.0 on the same computer and ignores the charts.

### Fixed
- A strange saved span, or a typo'd date decades back, can't freeze the page: charts draw at most 600 months.

### Known limits
- Tested in headless Chrome, not on the Mac or Windows app yet. See `tests/manual-checklist-2.6.0.md`.
- On a phone, the import preview's table scrolls sideways to show the amounts, as it did in 2.4.0 and 2.5.0.

## 2.5.0 — 2026-12-05

Four changes ported from the original Budgeter (ReckingBallResearch/Budgeter, commits from 2026-11-21), combined with this fork's AI sorting and its 2.4.0 safety work. Left out on purpose: renaming the Spending tab, the permanent Transport category with built-in transit words and its one-time refiling of old purchases, and the Entrepreneurial category.

### Changed
- **Bills no longer count against the budget by default.** Logged spending comes from your imported statements and already includes paid bills, so the Overview used to count rent and utilities twice: once from the Bills tab and once as logged spending. Bills due this month now show as a note. A new checkbox under Spending vs budget, **Count bills from the Bills tab too**, brings back the old behaviour if you log by hand. (Upstream db2fe22, e28cc7b.)
- **The import preview flags rows instead of hiding them.** Every row found is listed, with a tick-all box. Rows that match a saved transaction, look like a statement summary line, or repeat a row of overlapping screenshots are highlighted with the reason and start unticked; tick one to import it anyway. A flagged already-logged row shows its saved copy's category. (Upstream ab8df32.)
- AI category sorting in the import window only sends the rows that are ticked.
- The preview table keeps its scroll position when AI picks arrive or you change a category.
- Rules help: "Bill payment" or "Transfer" is for paying off a card or loan from checking.

### Added
- **A statement finds its account and can update it.** Before reading transactions from a PDF, screenshot or pasted statement, the AI reads the statement's account box. The app picks the account by its last 4 digits, then the file name (CSVs too), then words in its name (nicknames such as BofA, Amex and Citi count), then its type if it's your only one of that kind. When nothing matches, the picker turns amber and offers to add the account. The balance, statement balance and due date, minimum payment, credit limit and APR/APY are offered as checkboxes showing the current values; older statements start unticked. (Upstream 69255df, ab8df32.)
- **Last 4 digits** field on accounts (optional). It's learned the first time you import a statement for the account.
- Already-logged transactions that have no account get the statement's account when you import ("Import 3 and tag 1").
- Saving category rules adds any category they name that you don't have yet. (Upstream 5cbee61.)
- `tests/manual-checklist-2.5.0.md`.

### Fixed
- Reading statements with the AI: lines from the summary box ("New Balance", "Minimum Payment Due") are no longer imported as transactions, a minus sign the AI added that isn't printed next to that amount is removed, and a tie between plus and minus amounts is settled by the account type. (Upstream 69255df.)
- A remembered "Uncategorized" (saved by versions before 2.1.0) no longer overrides a category rule. (Upstream 5cbee61.)
- A rule's category is matched to your categories ignoring case. "autopay = transfer" used to file payments under "transfer", which isn't Transfer, so they counted as spending. Rules that name the same new category in different cases add it once.
- "1 has an AI-picked category to review" (was "1 have …").

### Data
- New plan setting `billsIn` (yes/no) and new account field `last4`. Restore refuses a `last4` that isn't 1–4 digits. Older versions ignore both and can restore a 2.5.0 backup.

### Known limits
- Tested in headless Chrome with a simulated Ollama, not with a real model or real statements. How well the account box is read depends on the model and the statement's layout. See `tests/manual-checklist-2.5.0.md`.
- The account box is read from the first screenshot only.

## 2.4.0 — 2026-11-17

### Added
- Backups include `appVersion` and a `check` block: for each month, how many transactions it holds and their total in cents. The file is still `version: 2`, so older copies of Budgeter can read it.
- Restoring a backup first downloads `budgeter-before-restore-<date>.json`, a copy of what was there before. A browser or the desktop app can't confirm that a download was written (a save dialog may have been cancelled), so you're asked to check it saved before the restore goes ahead.
- **Undo** for 8 seconds after deleting a transaction with ×.

### Changed
- Restore checks every value in the file before anything changes: ids, dates, numbers, schedules and account types. One problem refuses the whole file and lists what's wrong. A 2.4.0 backup whose spending doesn't match its own `check` block is refused. Anything older versions could have written still restores, including long notes and the impossible transaction dates the old importer let through.
- Restore says so when only part of a backup could be saved (for example when the page's storage is full), instead of "Backup restored".
- Import reads amounts strictly. "12,50", "1.234,56" and "1e3" are skipped instead of being read as 1250, 1.23 and 13, and so are amounts of a billion or more. Dates that don't exist (February 30th), years outside 1900–2199, and month-name dates without a year are skipped.
- **System fonts.** The app no longer loads Google Fonts, so it makes no network requests at all; only the desktop app talks to Ollama on your own computer.
- **Electron 45.2.3** (was 33.2.1, which no longer gets security fixes) and electron-builder 26.18.1. The Mac app now needs macOS 13 (Ventura) or newer.
- New bills, accounts, goals and transactions get UUIDs (36 characters). Existing short ids keep working.
- Size limits: 50 MB for backups, 20 MB for CSV files, 50 MB for PDFs.
- 2027 HSA limits: $4,500 self-only, $9,000 family.
- Desktop app (`main.js`): only https links open in your browser. Other links are ignored.

### Fixed
- Saved data that can't be read (damaged or cut off) no longer loads as a blank plan that the next change saves over. A note at the top explains, saving stops, and Backup is off (it would hold a blank plan). You can save a copy of the damaged data, and **Set it aside**: nothing is deleted, it's kept on the device under its own name, and the app starts that part empty so you can restore a backup.
- Old Monthly planner (v1) data on the same computer is copied over only once, and never over newer data.
- Clearing a balance box no longer saves a balance of 0 and a net worth snapshot. The old value comes back.
- "Today" moves on after midnight when the app is left open.
- A merchant, category or tag named "constructor", "toString" or "__proto__" is counted and remembered correctly.
- Values from a backup file are escaped everywhere they're shown.
- A crafted backup with extreme years can no longer freeze the app at every start.
- A broken amount saved by an older version no longer stops every later import.
- Number boxes refuse absurd values like 3e306, which used to be saved as an empty amount and make the app refuse its own backup.
- If the device is too full to set unreadable data aside, it's downloaded instead, and removed only after you've checked the file.

### Data
- New ids are UUIDs, and backups gain `appVersion` and `check`. Older versions ignore both and can restore a 2.4.0 backup, but they don't verify the `check` block.
- New localStorage keys: `budgeter:moved-v1` (the v1 copy has been dealt with) and `budgeter:unreadable:<where>:<key>:<time>` (data that was set aside).

### Known limits
- Started with Electron 45 on Windows, but not yet run against a real model or on the Mac. See `tests/manual-checklist-2.4.0.md`.
- Two deletes in quick succession stack their Undo messages: the newer one covers the older until it goes.
- Data that was set aside isn't listed anywhere in the app yet; to get it back, use the browser's developer tools (Application → Local Storage, keys starting `budgeter:unreadable:`).
- The import preview doesn't yet say how many rows it couldn't read.

## 2.3.0 — 2026-11-12

### Added
- Approve AI picks one at a time or in bulk. On the Spending tab, each transaction with an AI-picked category has a checkbox at the right end of its row. They all start ticked: untick the wrong ones and click **Approve N AI picks**.
- An **AI** select-all checkbox in the table header, at the right end. It shows a dash when only some picks are ticked.

### Changed
- **Approve** replaces **Accept all**, and it only approves the ticked picks. Approved picks lose their AI badge and go into merchant memory. Unticked picks keep their badge and stay unticked, so they're easy to find and fix.
- Select-all and Approve only cover the rows you can see. A search, or the "AI picks to review" filter, narrows what gets approved.
- The Approve button is a regular button instead of a ghost button, since it's the main action while reviewing.

## 2.2.0 — 2026-11-12

### Changed
- AI category sorting should be about 2.5× faster. This is estimated from the shorter answers and not yet measured on a real model. The model now answers `{"1":"Groceries","2":"Shopping",…}` instead of `{"picks":[{"n":1,"category":"Groceries"},…]}`. The output used to take about 600 tokens per batch of 30 merchants (about 31 s with qwen3-vl:8b on an M1 Pro), and writing the answer was nearly all of that time. The numbered keys still tie each answer to its merchant. Answers in the old format are still read.
- Sorting results are applied batch by batch instead of all at once at the end:
  - **Import window:** picks appear in the preview as each batch finishes. Clicking Import part way keeps the finished picks.
  - **Spending tab:** each batch is saved as soon as it's back, so stopping, quitting the app or an error keeps what's done.

### Added
- A **Stop sorting** link in the import window.
- On the Spending tab, the Sort button becomes **Stop sorting (30 of 51 done)** while it runs. A stop takes effect after the batch in progress. Pressing **Sort N uncategorized** again carries on with the transactions that are still uncategorized.
- A message when the AI can't place any of the merchants it was sent. Before, nothing was shown at all.

### Fixed
- Closing the import window or clicking Import no longer leaves the AI sorting the remaining batches in the background.

## 2.1.0 — 2026-11-12

### Added
- **AI category sorting.** Your local model sorts the money-out transactions that your merchant memory and rules don't cover. Order of sorting:
  1. Merchants you've sorted before (exact text).
  2. Your keyword rules.
  3. Merchants that match one you've sorted before once cleaned up (see "Merchant memory" below).
  4. The AI.

  The AI:
  - can only answer with your own categories, Transfer or Uncategorized (enforced by the schema on Ollama, and checked again in the app);
  - is shown up to 40 of your past choices and rules as examples;
  - is told to answer Uncategorized rather than guess;
  - gets descriptions in batches of 30.

  It runs automatically on import, and from a **Sort N uncategorized** button on the Spending tab for the month you're viewing.
- **Review AI picks.** AI-picked categories get an "AI" badge, there's an "AI picks to review" filter, and an **Accept all** button. Accepted picks go into merchant memory, so the AI is needed less over time. Changing a category by hand clears its badge.
- **Model picker.** A Model menu in the import window lists the models installed in Ollama. Your choice is saved, and the app falls back to gemma3:4b if the chosen model is removed. Screenshots need a model that reads images, such as gemma3, gemma4 or qwen3-vl.

### Changed
- **Merchant memory** also matches on a cleaned-up name: letters only, filler words such as "SQ", "POS" and "LLC" dropped, first two words kept. So "SQ *BLUE BOTTLE 0977 BERKELEY CA" matches an earlier "SQ *BLUE BOTTLE 0412 OAKLAND CA".
- Setting a category also applies it to the other charges that month from the same merchant that are still uncategorized or AI picks.
- The import preview shows every row instead of the first six. Each row has a checkbox to skip it and a category menu. Categories you change there go into merchant memory when you import.
- "Uncategorized" is no longer saved to merchant memory.

### Fixed
- Two identical charges on the same day (for example two $5 coffees) both import. Before, the second was skipped as a duplicate. Re-importing an overlapping statement still skips what's already logged, and rows repeated across overlapping screenshot pieces are still merged.

### Data
- Transactions can have a new optional `ai: true` field, and the chosen model is saved under the `budgeter:model` key. No migration is needed: older versions ignore both, and backups restore in either direction.

### Known limits
- Tested in a browser with a simulated Ollama, not with a real model. How accurately it sorts depends on the model.
- **Sort N uncategorized** works on one month at a time.
- Ollama keeps recent prompts in memory as a cache (about 4 GB was seen after 20 sorting batches, with a limit of 8 GB). It's freed when the model unloads, or right away with `ollama stop <model>`.
