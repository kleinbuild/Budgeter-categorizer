# Budgeter 2.6.1: manual test checklist

Run this before calling 2.6.1 done, and again on each machine (Windows, Mac). Each step says what to do and what you should see. Tick the box only when you saw it yourself. The earlier checklists still apply; this one covers backups across versions.

**Before you start**
- Use a browser profile or app with no real data in it, or download a backup first.
- Restore `tests/fixtures/backups/good-2.3.json`.
- For section 3 you need a 2.5.0 build: check out the `2.5.0 (part 5)` commit into another folder and open its `app/index.html` in a browser, or install it on a second computer.

## 1. Download backup

- [ ] **No charts, no question.** With no charts, **Download backup** saves straight away, as before.
- [ ] **With charts, a choice.** Add a chart on Trends, then **Download backup**. A dialog asks "Which kind of backup?" with **For 2.6 and later** (says it includes your 1 chart), **For 2.5 and older** (says it leaves your chart out), and Cancel.
- [ ] **Cancel** closes it and downloads nothing.
- [ ] **For 2.6 and later** saves `budgeter-backup-DATE.json`. Its `plan` has `charts` with your chart.
- [ ] **For 2.5 and older** saves `budgeter-backup-DATE-for-2.5-and-older.json`. The toast says it's without your chart. Its `plan` has no `charts` key. Your chart is still on Trends.

## 2. Restoring a backup from a newer version

Make a copy of a backup and edit it to look like it came from a later version. Delete its `check` section, then add:
- at the top level: `"appVersion": "2.7.0"`
- inside `"plan"`: `"filters": [{"name": "Coffee"}]`
- inside the first account: `"history": [{"bal": 100}]` and `"nickname": "Main"`
- inside the first transaction of a month: `"splits": [{"amt": -1}]`

- [ ] **The question lists what's left out.** Restore it. The question says the backup was made by Budgeter 2.7.0, newer than this one (2.6.1), and lists the plan's "filters", "history" in accounts and "splits" in transactions. It ends with "Everything else is restored as usual."
- [ ] **Cancel** changes nothing.
- [ ] **Restore** works. The toast says 3 parts were left out. The account and transaction are there without those parts, and the account's nickname is kept (a plain value).
- [ ] **Real damage is still refused.** In the same copy, change the first account's `"bal"` to `"abc"` and restore. You see "This backup was not restored" with `account 1: "bal" is not a number`, and nothing changes.
- [ ] **A newer file format is still refused.** Set `"version": 3` and restore. It's refused as made by a newer version of Budgeter.
- [ ] **Normal backups are unchanged.** Restore `good-2.3.json`. The question has no list, and you see "Backup restored".

## 3. Moving to an older version

- [ ] **2.5.0 restores the "for 2.5 and older" file.** In the 2.5.0 build, restore the file from section 1. You see "Backup restored", with everything but the chart.
- [ ] **2.5.0 refuses the full file.** In the 2.5.0 build, restore the "For 2.6 and later" file. It's refused with "the plan's "charts" is not a plain value", and nothing changes.
