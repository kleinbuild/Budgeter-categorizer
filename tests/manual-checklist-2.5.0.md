# Budgeter 2.5.0: manual test checklist

Run this before calling 2.5.0 done, and again on each machine (Windows, Mac). Each step says what to do and what you should see. Tick the box only when you saw it yourself. The 2.4.0 checklist still applies; this one covers what 2.5.0 changed.

**Before you start**
- Use a browser profile or app with no real data in it, or download a backup first.
- Restore `tests/fixtures/backups/good-2.3.json`. It has Checking, Visa (credit card) and other accounts, monthly bills (Rent $1,850 and others), and transactions in October and November 2026.
- Steps marked **(AI)** need the desktop app with Ollama running and a model installed. Use a real statement of your own for those, and don't commit it.

## 1. Bills and the budget

- [ ] **Bills aren't subtracted by default.** Overview → go to November 2026. The equation reads Income − Goals = Spending money, with no Bills box. A note says how much in bills is due this month and that they count once they're logged.
- [ ] **No double count.** Add a transaction on Nov 1: "RENT PAYMENT", −1850, Housing. Under Spending vs budget, Housing shows $1,850 logged, and there's no Bills column.
- [ ] **The old behaviour comes back.** Tick **Count bills from the Bills tab too**. The equation gains a Bills box (about $2,375), the table gains a Bills column, and Housing shows $1,850 in both Bills and Logged. Untick it again.
- [ ] **The setting is saved.** Tick it, reload the page: it's still ticked. Untick it before going on.

## 2. Import preview

Make a CSV with these rows and import it on the Spending tab with Account set to Visa:

```
Date,Description,Amount
11/02/2026,TRADER JOE'S #552,-64.18
11/12/2026,TOTALLY NEW SHOP,-20.00
11/13/2026,New Balance Total,-1234.56
```

- [ ] **Every row is listed.** Three rows, with a tick-all box in the header.
- [ ] **A duplicate is flagged, not hidden.** TRADER JOE'S is highlighted, unticked, says "Already logged on Visa, in Groceries", and its category shows Groceries.
- [ ] **A summary line is flagged.** "New Balance Total" is highlighted, unticked, and says it looks like a summary line.
- [ ] **Ticking works.** Tick all: the button says Import 3. Untick all: the button is disabled (or says Tag N if a logged row has no account). Leave only TOTALLY NEW SHOP ticked: Import 1.
- [ ] **Two identical charges.** Import a CSV with two rows of "11/20/2026,TEST COFFEE,-5.00". Both import. Import the same file again: both rows are flagged as already logged.
- [ ] **Tagging.** Add a transaction with no account, then import a CSV containing the same date, description and amount with Account set to Checking. The row is flagged, the note says 1 already logged with no account will get Checking, and the button says Tag 1. After import, the saved transaction shows Checking.

## 3. Statement account (AI)

- [ ] **A PDF finds its card.** Import a real credit card PDF statement. Under the Account picker you see "This statement is for …" and how it was matched (account number, name, or only card of its kind).
- [ ] **Updates are offered.** A box lists the statement balance and due date, the amount owed, and any changed minimum, limit or APR, each with the current value and a checkbox. The button says "Import N and update account".
- [ ] **The account is updated.** Import. The Accounts tab shows the new balances and due date, and editing the account shows its Last 4 digits.
- [ ] **No summary lines or wrong signs.** No "New Balance" or "Minimum Payment Due" rows were imported, purchases are negative, and the payment to the card is positive.
- [ ] **No match.** Rename the card to something unrelated (for example "Zzz") and clear its Last 4 digits, then import the PDF again. The picker turns amber, the note says none of your accounts matched, and the picker offers "New account: …". Cancel, and rename the card back.
- [ ] **AI turned off.** Quit Ollama and import a CSV. The import works as before, with no account note.

## 4. Category rules

- [ ] **Rules add categories.** Category rules → add "petco = Pets" and "chewy = pets" → Save. One toast says the category Pets was added, and it appears once under Spending vs budget.
- [ ] **Case doesn't matter.** Add the rule "parking = transfer" with "Also re-categorize" ticked. CITY PARKING METER in November becomes Transfer (capital T) and drops out of spending.

## 5. Backups

- [ ] **New fields round-trip.** With Count bills ticked and a Last 4 on Visa, Download backup, then restore it. You see "Backup restored", the box is still ticked and Visa keeps its Last 4.
- [ ] **A bad last 4 is refused.** In a copy of that backup, set Visa's `"last4"` to `"12ab"`, delete the `check` section, and restore it. You see "This backup was not restored" with `account 3: "last4" is not the last digits of an account number`. Nothing changes.
- [ ] **Older backups still restore.** Restore `good-2.3.json` again. You see "Backup restored".
