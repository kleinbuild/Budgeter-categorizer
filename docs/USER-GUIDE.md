# Budgeter user guide

For Budgeter 2.7.0.

Budgeter is a monthly budget planner. It shows how much you can spend this month after bills and savings goals, tracks what you've spent by category, and warns you before a bill would overdraw an account. Your data stays on your computer.

The screenshots in this guide use made-up sample data.

## Contents

1. [Before you start](#before-you-start)
2. [Set up your budget](#set-up-your-budget)
3. [Read the Overview](#read-the-overview)
4. [Set up categories before you import](#set-up-categories-before-you-import)
5. [Log and import spending](#log-and-import-spending)
6. [Review the AI's category picks](#review-the-ais-category-picks)
7. [Revise your categories](#revise-your-categories)
8. [The other tabs](#the-other-tabs)
9. [Back up and restore](#back-up-and-restore)
10. [Troubleshooting](#troubleshooting)
11. [Quick reference: how a category is chosen](#quick-reference-how-a-category-is-chosen)

---

## Before you start

### Two ways to run Budgeter

| | Browser version | Desktop app |
|---|---|---|
| How to open it | Open `app/index.html` in Chrome, Edge, Safari or Firefox | Install it (see the [README](../README.md)) |
| Budget, bills, spending, CSV import | Yes | Yes |
| Read PDFs and screenshots, AI category sorting, Ask about your spending | No | Yes, with the optional local AI |
| Where your data is kept | In that browser, on that computer | In the app's own folder on your computer |

Both versions use the same backup files, so you can move between them. See [Back up and restore](#back-up-and-restore).

### Saving

Budgeter saves every change as you make it. The top-right corner says **Saved on this device**. There is no Save button to press.

> [!WARNING]
> In the browser version, clearing your browser's site data or history for the page deletes your budget. Download a backup regularly.

### Moving around

- **Tabs** along the top: Overview, Spending, Bills, Income, Accounts, Debt, Trends, Goals.
- **Month bar** at the top: **‹** and **›** move a month back or forward. **Today** jumps to the current month. Most tabs show the month you pick here.

### Turn on the local AI (desktop app only, optional)

The AI features run on your own computer through a free program called Ollama. Nothing is sent over the internet.

1. Install [Ollama](https://ollama.com) and open it.
2. In a terminal, download the model (about 3.4 GB):
   ```
   ollama pull gemma3:4b
   ```
3. In Budgeter, go to **Spending** and click **Import statement**. When the AI is ready, the window says which model will read your statements, and shows a **Model** menu.

If you have more than one model in Ollama, pick it from the **Model** menu. Reading screenshots needs a model that understands images, such as gemma3.

---

## Set up your budget

Do these in order the first time. Each takes a few minutes.

### 1. Add your accounts

1. Click the **Accounts** tab, then **Add account**.
2. Enter a name, pick the **Type** (checking, savings, credit card, loan and so on) and the **Current balance**.
3. Fill in any extra boxes that appear for that type. For a credit card, the **Due day of the month** is required.
   **Last 4 digits** is optional. It helps Budgeter match a statement to this account, and it's filled in the first time you import one.
4. Click **Save**. Repeat for each account.

### 2. Add your income

1. Click the **Income** tab, then **Add income source**.
2. Enter the **Source** (for example, Paycheck), the **Amount per deposit**, **How often** it arrives, a deposit date, and the account it goes into.
3. If the amount changes each time (tips, commission), tick **The amount varies** and enter your best estimate.

### 3. Add your bills

1. Click the **Bills** tab, then **Add bill**.
2. Enter the bill's name, amount, how often it's due and a due date.
3. Choose **Pay from**. If the bill is charged to a credit card, pick the card.
4. Choose a **Category**. This groups the bill on the Bills tab. Bills don't count against your category budgets unless you turn that on; see [Budgets on the Overview](#budgets-on-the-overview).
5. Optional boxes:
   - **The amount varies**: for utilities. Budgeter reminds you to enter the real amount when the bill should be out.
   - **Pays down a loan**: each payment lowers that loan's balance.
   - **Autopay is on**: a label for your own reference.
   - **Planned (what-if)**: keeps the bill out of your totals until you tick **Include planned bills** on the Overview.

![The Bills tab, listing rent, utilities, insurance and a car loan payment with their schedules and categories](images/user-guide/bills.png)

### 4. Set your starting point (kickoff) — recommended

The kickoff tells Budgeter which day your budget starts, and what each account held that morning. Anything earlier is treated as history, so a half-finished month doesn't skew your numbers.

1. At the bottom of the page, click **Redo kickoff**. (Use it for your first kickoff too.)
2. Pick the **Kickoff day**. The first of the month is a good choice.
3. In **Starting balance**, type each account's balance at the start of that day. **Use all estimates** fills in Budgeter's guesses, but the real number from your bank is better.
4. For credit cards, enter the **Next statement** amount and the **Due day**.
5. Under **Scheduled on**, tick anything that already came out of the balances you entered, so it isn't subtracted twice.
6. Click **Start budgeting from** _(date)_.

![The Kickoff screen with a kickoff day, starting balances for checking, savings, a car loan and a credit card](images/user-guide/kickoff.png)

---

## Read the Overview

The **Overview** tab answers "how much can I spend this month?"

![The Overview: income minus goals equals spending money, then what's logged and left to spend, notes about bills and card payments, a bill reminder, the quick log form and the month's calendar](images/user-guide/overview.png)

From top to bottom:

- **Income − Goals = Spending money.** Goals are the monthly amounts your savings goals need.
- **Logged so far** and **Left to spend**, with about how much you can spend per day for the rest of the month.
- **Notes** about bills and card payments. Bills due this month aren't subtracted here: your statements already include the bills you've paid, so they count once, when they're logged. Card payments only pay off earlier charges, so they aren't counted either.
- **Alerts**, when there's something to do:
  - **A bill to enter**: a variable bill should have arrived. Type the amount due and click **Save**.
  - **New statement?**: a credit card's due date has passed. Click **New statement** to enter the next one.
  - **Transfer needed**: a bill would overdraw an account. It says how much to move, by when, and from which account. **Add reminder to calendar** saves a calendar file.
- **Log spending**: a quick form for purchases. See [Log a purchase](#log-a-purchase).
- **Calendar**: money in (green), money out (red) and card due dates.
- **Money in and out**: every scheduled item this month with the balance after it. Tick **Done** once an item shows in your bank balance. For card and loan payments, you can change the pay date.
- **Spending vs budget**: your categories. See the next section.

---

## Set up categories before you import

Categories are the groups your spending is sorted into, such as Groceries or Pets. It pays to set them up **before** your first import. The AI can only sort spending into categories that already exist, and it sorts into Uncategorized anything that doesn't fit.

Budgeter starts with 14 categories: Housing, Utilities, Groceries, Take Out, Dining & Bars, Transport, Insurance, Subscriptions, Health, Shopping, Entertainment, Travel, Savings and Other.

Four more are built in and always available: **Uncategorized**, **Transfer**, **Bill payment** and **Income**. You can't rename or remove these. Transfer, Bill payment and Income don't count as spending.

### Before your first import

The first time you click **Import statement**, Budgeter asks you to check your categories first. This happens once, and only if you haven't logged or imported any spending yet.

![The Check your categories first window, with Import anyway and Review categories buttons](images/user-guide/first-import.png)

- **Review categories** opens the categories editor. When you click **Save and import**, the import window opens.
- **Import anyway** skips straight to the import window.

### Open the categories editor

Go to **Spending** and click **Categories**. This works at any time, even before you've added any accounts.

![The top of the Categories window: each category has a name box, a budget box, up and down buttons and a remove button, with a note of where it's used; Take Out is being renamed to Eating out](images/user-guide/categories-editor.png)

Each row has:

- **The name.** Type over it to rename the category. See [Rename a category](#rename-a-category).
- **The monthly budget.** It applies to every month. Leave it empty for no budget.
- **↑ and ↓** to move it. Category menus everywhere follow this order, so put the ones you use most at the top.
- **×** to remove it. Click **Undo** on the row if you change your mind before saving.
- **A note below it** saying where it's used, for example "27 transactions, 2 rules and 2 remembered merchants", or "Not used yet".

Nothing changes until you click **Save**. **Cancel** throws away everything you changed in the window.

### Add a category

1. In the categories editor, type the name in **New category** at the bottom of the list.
2. Type a monthly budget if you want one.
3. Click **Add**, or press Enter. Add as many as you like.
4. Click **Save**.

![The bottom of the Categories window: a new category, Kids' activities, has been added, with the New category box, Add button and Save button below](images/user-guide/categories-add.png)

The AI can use new categories from the next sort.

> [!NOTE]
> Each name must be different from the others, ignoring upper and lower case, and can't be one of the four built-in names.

### Remove categories you won't use

Click **×** on the row, then **Save**. The AI won't use a removed category. Before removing one that already has spending in it, read [Remove a category](#remove-a-category).

### Budgets on the Overview

The **Overview** tab shows your categories again in the **Spending vs budget** table, with how much of each budget is used this month.

![The Spending vs budget table: each category with a drag handle, a monthly budget box, logged spending, what's left, a progress bar and a remove button; below it the Add category button and the Count bills from the Bills tab too checkbox](images/user-guide/categories-budget.png)

- **Monthly budget**: type an amount. It's the same budget as in the editor.
- **Logged**: purchases you've logged or imported this month.
- **Left**: budget minus logged. It turns red when you're over.

You can also add a category here with **Add category**, remove one with **×**, or drag a row by its handle (the six dots) to reorder.

**Count bills from the Bills tab too**, below the table, adds this month's bills to their categories. Leave it off if you import statements, because your statements already include the bills you paid. Turn it on only if you log spending by hand and don't log bills.

> [!NOTE]
> This table only appears once your budget has an account, income source or bill in it. Until then, the Overview says **Nothing here yet**. For months before your kickoff, it's read-only. The categories editor on the Spending tab always works.

### Help the AI sort well

The AI sees only a few things when it sorts:

- **The names of your categories.** The name is all it knows about a category.
- **Up to 40 merchants you've already sorted**, as examples.
- **Your first 40 category rules.**

So:

1. **Use plain, descriptive names.** "Pets" or "Kids' activities" works. "Misc 2" or "Fun money" gives the AI nothing to go on.
2. **Avoid categories that overlap.** If you keep both Take Out and Dining & Bars, the AI will sometimes mix them up. [Merge them](#merge-two-categories), or add rules for the places you go most.
3. **Keep the list short.** 10 to 20 categories is plenty. Fewer choices mean fewer wrong picks.
4. **Add rules for merchants you already know** (next section). Rules are always followed, and the AI also learns from them.
5. **Teach by example.** Sort a few purchases by hand first. Budgeter remembers each merchant's category and shows those choices to the AI.

> [!TIP]
> The AI would rather say Uncategorized than guess. A handful of Uncategorized rows after an import is normal. Sort them by hand and Budgeter remembers them next time.

### Write category rules

A rule says "if the description contains this word, use this category."

1. Go to **Spending** and click **Category rules**.
2. Type one rule per line in the form `keyword = Category`. Or click a category under **Your categories**: Budgeter adds a line `keyword = `_(that category)_ with "keyword" selected, so you can type the word straight away. For example:
   ```
   trader joe = Groceries
   shell = Transport
   petco = Pets
   zelle to savings = Transfer
   online pmt thank you = Bill payment
   ```
3. Leave **Also re-categorize uncategorized transactions in this month** ticked to sort the Uncategorized transactions in the month you're viewing with your new rules straight away.
4. Click **Save**.

![The Category rules window: eight keyword = Category rules, then Your categories as buttons, the built-in Transfer, Bill payment and Income, and the re-categorize checkbox](images/user-guide/category-rules.png)

How rules work:

- Matching ignores upper and lower case. The keyword can be anywhere in the description.
- The first rule that matches wins, so put specific rules above general ones.
- The category after `=` is matched to your list ignoring upper and lower case. If you name a category you don't have yet, Budgeter adds it when you save.
- A merchant you've sorted before uses its last category first, before any rule.
- Use **Bill payment** for payments already tracked on the Bills tab (such as a credit card payment), so they aren't counted twice. Use **Transfer** for money moved between your own accounts.

---

## Log and import spending

### Log a purchase

The quick form is on both the **Overview** and **Spending** tabs.

1. Check the **Date**.
2. Enter the **Amount** and the **Merchant**. Start typing a merchant you've used before to pick it from the list. Its usual category, tag and account fill in for you.
3. Check the **Category**, and pick the account under **Paid with**.
4. Optional: add a **Tag**, a label that cuts across categories, such as "date night" or "work".
5. Click **Log it**.

To record money coming in, or to add more detail, go to **Spending** and click **Add with more detail**.

### Import a statement

1. Go to **Spending** and click **Import statement**.
2. Check the **Account these transactions belong to**. For PDFs, screenshots and statement text, the AI reads the statement's account box first and Budgeter picks the matching account by its last 4 digits, the file name or its name. If nothing matches, the menu turns amber and offers to add the account.
3. Give Budgeter the transactions in one of these ways:
   - **CSV file from your bank or card**: works in both versions.
   - **Paste rows**: paste CSV rows into the box, then click **Read as CSV**.
   - Desktop app with the local AI only:
     - **Screenshots** of a statement or banking app (up to 10 at a time).
     - **A PDF statement.**
     - **Pasted statement text**, then **Read with local AI**.

![The top of the Import a statement window: account menu, CSV file, screenshots, PDF, the model menu and a box for pasted rows](images/user-guide/import-dialog.png)

4. **For a CSV**, check the column choices. Budgeter guesses which column is the date, the description and the amount. If your bank shows money out as positive numbers, change **In the amount column** to **Positive amounts are money out**.
5. **Check the preview.** Every row found is listed with the category it will get.

![The import preview: eight transactions, each with a checkbox and a category menu; four categories are marked AI](images/user-guide/import-preview.png)

   - Categories marked **AI** were picked by the local AI. The rest come from your rules and the merchants you've sorted before.
   - To fix a category, pick another from its menu. Budgeter remembers your choice for that merchant.
   - Untick any row you don't want to import.
   - Rows that look already logged, look like a statement summary line ("New Balance"), or repeat a row of overlapping screenshots are highlighted with the reason and start unticked. Tick one to import it anyway.
   - For a statement, the account's balance, due date and other details it shows are offered as checkboxes. Older statements start unticked.
   - If the AI read money in and money out backwards, click **Flip them**.
   - While the AI is sorting, you can click **Stop sorting**, or **Import** straight away. Picks that are already done are kept.
6. Click **Import** _(number)_.

Budgeter opens the Spending tab on the imported month, showing the AI picks so you can review them.

> [!NOTE]
> Budgeter reads amounts strictly. Amounts like "12,50" or "1.234,56" (comma as the decimal point) are skipped, not guessed at. Pending transactions are left out of screenshot imports; import them once they post.

### Find and fix transactions

On the **Spending** tab:

![The Spending tab: the quick log form, buttons for Import statement, Categories, Category rules, Sort uncategorized and Approve AI picks, search and filters, and the month's transactions](images/user-guide/spending.png)

- **Search merchant**, **All categories** and **All tags** filter the list.
- To change a category, pick a new one from the row's menu. Other charges from the same merchant this month that are Uncategorized or AI picks change with it.
- **Edit** changes the date, amount, account or tag.
- **×** deletes a transaction. Click **Undo** within 8 seconds to bring it back.
- **Sort** _(number)_ **uncategorized** sorts this month's Uncategorized purchases: your merchants and rules first, then the local AI. It works on one month at a time. Press it again to carry on after a stop.

---

## Review the AI's category picks

AI picks count toward their categories straight away. Reviewing them confirms the right ones and teaches Budgeter, so the AI is needed less over time.

1. On the **Spending** tab, choose **AI picks to review** from the category filter.
2. Check each row. Every AI pick starts ticked in the **AI** column on the right.
3. For a wrong pick, either choose the right category from its menu, or untick it to deal with later.
4. Click **Approve** _(number)_ **AI picks**.

![Reviewing AI picks: five transactions with AI badges, four ticked and one unticked, and the Approve 4 AI picks button](images/user-guide/ai-review.png)

What happens:

- Approved picks lose their **AI** badge, and each merchant is remembered. Next time, that merchant is sorted without the AI.
- Unticked picks keep their badge, so they're easy to find again.
- **Approve** only covers the rows you can see. A search or filter narrows what's approved.
- The tick box in the **AI** column header ticks or unticks every pick shown.

---

## Revise your categories

You can change your categories at any time, in the categories editor (**Spending** → **Categories**). Budgets and the order apply to every month.

### Change a budget

Type the new amount in the category's budget box in the editor and click **Save**. Or type it in the **Monthly budget** box on the Overview, where it saves when you leave the box.

### Rename a category

1. Open the categories editor.
2. Type the new name over the old one. The note below it says what will be renamed.
3. Click **Save**.
4. If the category is already in use, Budgeter lists what will change. Click **Save** again to confirm, or **Back** to keep editing.

![The Save these changes window: Rename Take Out to Eating out, 27 transactions, 1 remembered merchant and 1 chart will use the new name](images/user-guide/categories-confirm.png)

Renaming changes the name everywhere it's used:

- transactions in every month
- bills
- category rules (the part after `=`)
- remembered merchants, so future imports use the new name
- charts on the Trends tab (a chart named after the category takes the new name too)

### Merge two categories

To merge one category into another, rename it to the other one's name. For example, rename **Dining & Bars** to **Take Out**. Upper and lower case don't matter.

Everything in the first category moves to the second, as with a rename. The second category keeps its own budget, and the first one's budget is dropped. The confirmation tells you so before anything changes.

> [!WARNING]
> Renames and merges change saved transactions in every month, and there's no undo. A rename can be reversed by renaming back, but a merge can't be split apart again. If you're unsure, click **Download backup** at the bottom of the page first.

### Remove a category

Click **×** on its row in the editor, then **Save**. Removing a category doesn't change anything you've already recorded:

- Transactions keep the old category. The Overview table still shows it, in a row with no budget, while it has spending that month.
- Rules and remembered merchants that point to it keep using it for new imports.
- Bills in that category keep it until you edit them. When you edit such a bill, choose a category before you save, because the menu can't show the removed one.
- The AI stops using it straight away.

To move that spending somewhere else instead, [merge](#merge-two-categories) the category into another one rather than removing it.

> [!TIP]
> Removed one by mistake? Add it again with exactly the same name. Its transactions are still there and join it again.

---

## The other tabs

### Bills and Income

Each lists your scheduled items with their amount, schedule and account. Click **Edit** or **Delete** on a row. For variable bills, type the amount due in the bill's row when it arrives. **Recorded amounts** at the bottom compares your estimates with what was actually billed or paid.

Credit card payments appear on the Bills tab automatically. Change them on the Accounts tab.

### Accounts

![The Accounts tab: assets minus debts equals net worth, then cash, credit card and loan tables with editable balances](images/user-guide/accounts.png)

- Type a new balance straight into the **Balance** box. Each change records your net worth for that month.
- **End of** _(month)_ shows each account's projected balance after this month's scheduled items.
- For credit cards, click **New statement** when a statement posts.
- HSA accounts track contributions against the yearly IRS limit. Purchases logged with the HSA under **Paid with** come out of the HSA, not your spending money.

### Debt

Shows what you owe and plans your payoff. Enter **Extra each month** and choose a **Strategy**:

- **Avalanche**: highest interest rate first. Saves the most interest.
- **Snowball**: smallest balance first. Clears small debts quickly, which some people find motivating.

Budgeter shows when you'll be debt-free and how much interest you'll save compared with paying only the minimums.

### Trends

![The Trends tab: the Ask about your spending panel, summary cards and a stacked bar chart of spending by category over six months](images/user-guide/trends.png)

- **Logged spending by month** covers the month you're viewing and the 5 before it, by category. Bills aren't included.
- **Your charts** follow one thing month by month. Type a merchant, a tag or a category (several with commas) and click **Add chart**. Each chart shows the total, the average per month and per purchase, and which merchants it mostly is. **Money** and **Purchases** switch between amounts and counts. Transfer, Bill payment and Income are left out.
- **Net worth** draws a point for each month you updated a balance.
- **Ask about your spending** (desktop app with the local AI): click a suggested question or type your own. Budgeter works out every total itself, including your charts, and the AI only explains them, but double-check anything important.

![Your charts on the Trends tab: a chart for the Take Out category with its total, purchases, average per month and per purchase, and a bar for each month with a dashed average line](images/user-guide/trends-charts.png)

### Goals

Click **Add goal** and enter a target amount and, optionally, a target date. Goals with a date need a set amount each month, which comes out of your spending money on the Overview. Click **Add funds** when you put money aside.

---

## Back up and restore

The buttons are at the bottom of every page.

- **Download backup** saves your whole budget, every month of spending, to a file named `budgeter-backup-`_(date)_`.json`. Keep it somewhere safe.
  If you have charts, it asks which kind: **For 2.6 and later** has everything, and **For 2.5 and older** leaves out your charts so an older copy of Budgeter can restore it.
- **Restore from backup** loads a backup file. It replaces what's in Budgeter now.

When you restore:

1. Budgeter checks the whole file first. If anything in it is wrong, nothing changes and it lists the problems.
2. It asks you to confirm. Click **Restore**.
3. It downloads a copy of your current data, `budgeter-before-restore-`_(date)_`.json`, in case you change your mind.
4. Check that the copy saved, then click **Restore now**.

Backups work in both directions between the browser version and the desktop app. Backups from the older Monthly planner app restore too.

A backup from a newer version of Budgeter restores as well. If it has parts this version doesn't know, the restore question lists them, and they're left out.

---

## Troubleshooting

**"AI sorting needs the Mac app with Ollama."**
You're using the browser version. AI features only work in the desktop app. CSV import, rules and sorting by hand all work in the browser.

**"The local AI isn't ready" or "Ollama isn't running."**
Open the Ollama app. If the model is missing, run `ollama pull gemma3:4b`. Then click **Check again** in the Import statement window.

**"That PDF has no text in it."**
It's a scanned PDF, which is a picture. Take screenshots of its pages and import those instead.

**Money in and money out are the wrong way round.**
For a CSV, change **In the amount column**. For screenshots, PDFs or pasted text, click **Flip them** in the preview.

**Some rows weren't imported.**
Rows that look already logged start unticked in the preview, so re-importing an overlapping statement is safe. Rows with an unreadable date or amount are skipped.

**The AI put a merchant in the wrong category.**
Pick the right one from the row's menu. Budgeter remembers it. For a merchant that keeps coming back, add a [category rule](#write-category-rules).

**A category I removed keeps coming back.**
A rule or a remembered merchant still points to it. Add the category again with the same name, then [merge it](#merge-two-categories) into the one you want. Merging moves its rules and remembered merchants too.

**I can't find Spending vs budget or Add category on the Overview.**
That table only appears once you've added an account, income source or bill. Use **Spending** → **Categories** instead. It works at any time.

**"Some saved data can't be read."**
Part of your saved data is damaged. Budgeter stops saving so nothing is overwritten. Click **Save a copy of the unreadable data**, then **Set it aside**. Nothing is deleted. Then use **Restore from backup**.

---

## Quick reference: how a category is chosen

When you import or click **Sort uncategorized**, Budgeter tries these in order and stops at the first that gives an answer:

| Order | Source | Example |
|---|---|---|
| 1 | A merchant you've sorted before, exact description | `TRADER JOE'S #552` → Groceries |
| 2 | Your category rules, first match wins | `shell = Transport` |
| 3 | A merchant you've sorted before, cleaned-up name (store numbers and words like "SQ" or "POS" ignored) | `SQ *BLUE BOTTLE 0977` matches `SQ *BLUE BOTTLE 0412` |
| 4 | Money in with no match: **Income** | |
| 5 | The local AI, for money out only, from your own categories plus Transfer | `CHEWY.COM` → Pets |
| 6 | Nothing fits: **Uncategorized** | |

Budgeter learns when you choose a category by hand, change one in the import preview, or approve an AI pick.
