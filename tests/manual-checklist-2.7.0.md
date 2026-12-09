# Budgeter 2.7.0: manual test checklist

Run this before calling 2.7.0 done, and again on each machine (Windows, Mac). Each step says what to do and what you should see. Tick the box only when you saw it yourself. The earlier checklists still apply; this one covers the categories editor, the first-import window and the category list in Category rules.

**Before you start**
- Use a browser profile or app with no real data in it, or download a backup first.
- Restore `tests/fixtures/backups/good-2.3.json`, except in section 1, which needs no data at all.

## 1. First import (start with no data)

In a fresh browser profile, open `app/index.html`. The Overview says **Nothing here yet**.

- [ ] **Categories works with no data.** Go to **Spending** and click **Categories**. The editor opens with the 14 starting categories, each saying "Not used yet". Click **Cancel**.
- [ ] **The window appears.** Click **Import statement**. You see "Check your categories first" with **Import anyway** and **Review categories**.
- [ ] **Review categories** opens the editor. Its button says **Save and import**. Add a category, click **Save and import**: the import window opens, and the new category is in its category menus.
- [ ] **Only once.** Close the import window and click **Import statement** again. The import window opens straight away.
- [ ] **Not for existing users.** Restore `good-2.3.json` (it has spending). Click **Import statement**. The import window opens straight away.

## 2. The editor

- [ ] **Usage notes.** Each row says where it's used, for example "27 transactions, 2 rules and 1 remembered merchant", or "Not used yet".
- [ ] **Budget.** Change a budget, click **Save**. The Overview's Spending vs budget shows the new amount. No confirmation appears, because no saved data changed.
- [ ] **Order.** Move a category with ↑ or ↓ and save. Category menus (for example a transaction's category) follow the new order.
- [ ] **Add.** Type a name and budget under **New category**, press Enter, then **Save**. It's in the Overview table and in the menus.
- [ ] **Remove, then Undo.** Click × on a row: it's crossed out with **Undo**. Click **Undo**: it's back. Click **Cancel**: nothing changed.
- [ ] **Errors.** Each of these shows a message and saves nothing: a name left empty; a name of "transfer"; a new category with the name of an existing one in different case ("groceries").

## 3. Rename and merge

Add a category rule `coffee = <a category with spending>` and a chart on Trends for that category first.

- [ ] **Rename.** Type a new name over that category. The note below says `Renames “Old”` and what it's used by. Click **Save**: "Save these changes?" lists the rename with its counts. Click **Back**: you're back in the editor with your edit. Click **Save** and then **Save**.
- [ ] Transactions in this month and an earlier month show the new name. The rule reads `coffee = New`. The chart on Trends is named and filtered by the new name. A bill in that category shows the new name.
- [ ] **Remembered merchants follow.** Import or add a purchase from a merchant you had sorted into the old category. It gets the new name.
- [ ] **Merge.** Rename a second category to the first one's name in different case. The confirmation says "Merge … into …", and that its budget is dropped if it had one. After saving, its transactions are in the first category and it's gone from the list.
- [ ] **Remove with spending.** Remove a category that has spending and save. The confirmation says its transactions keep the old name. The Overview still shows that name for this month, without a budget.
- [ ] **Backup.** Download a backup and restore it. Everything above is as you left it.

## 4. Category rules

- [ ] **The list.** Click **Category rules**. Under the rules box, **Your categories** lists your categories, then **Built in:** Transfer, Bill payment and Income. Uncategorized isn't listed.
- [ ] **Click to start a rule.** Click a category. A new last line `keyword = That category` appears with "keyword" selected. Type a word: it replaces "keyword". Save, and the rule works on the next import.
- [ ] **Renames show.** After a rename in the editor, the rules window lists the new name.

## 5. Phone and dark mode

- [ ] At phone width (640px or less), the categories editor and the rules window fit without scrolling sideways, and the buttons are easy to tap.
- [ ] In dark mode, the editor, the confirmation, the first-import window and the category buttons in Category rules are readable.

## 6. Older versions

- [ ] **2.6.1 restores a 2.7.0 backup.** Download a backup in 2.7.0 and restore it in a 2.6.1 build. You see "Backup restored", with nothing listed as left out.
