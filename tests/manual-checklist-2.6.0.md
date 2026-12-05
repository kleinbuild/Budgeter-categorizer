# Budgeter 2.6.0: manual test checklist

Run this before calling 2.6.0 done, and again on each machine (Windows, Mac). Each step says what to do and what you should see. Tick the box only when you saw it yourself. The 2.4.0 and 2.5.0 checklists still apply; this one covers the charts.

**Before you start**
- Use a browser profile or app with no real data in it, or download a backup first.
- Restore `tests/fixtures/backups/good-2.3.json`, and stay on December 2026 or later so October and November are in range.

## 1. Charts

- [ ] **The section is there.** Trends → **Your charts** shows an empty note, a box to type in, **Add chart**, and a months menu set to Last 12 months.
- [ ] **A chart adds up.** Type `blue bottle, groceries` → Add chart. The chart is called "Blue bottle, groceries", says it counts the merchant "blue bottle" or the Groceries category, and shows Total $259.54 and 4 purchases (October: Costco $182.36 and two Blue Bottle $6.50; November: Trader Joe's $64.18).
- [ ] **Money and Purchases.** Click **Purchases**: the bars and the average switch to counts. Reload the page: it's still on Purchases.
- [ ] **The transactions.** **Show the 4 transactions** lists them, newest first. Collapse and expand it.
- [ ] **Card payoffs aren't charted.** Add a transaction "CHASE CARD AUTOPAY", −400, Bill payment, and another "CHASE ATM FEE", −3, Other. A chart for `chase` totals $3.00, not $403.00.
- [ ] **Edit.** Edit a chart, rename it to `<b>Fees</b>`, and save. The name shows with the angle brackets as typed, not in bold.
- [ ] **Remove.** × on a chart asks first, then removes it.
- [ ] **Months to show.** Pick Last 6 months: the chart has 6 months. Pick All months: it starts at your first month with transactions.
- [ ] **Ask (AI).** In Ask about your spending, ask "How is my coffee spending going?" with a chart for coffee. The answer uses the chart's monthly numbers.
- [ ] **Phone.** Narrow the window below 640 px (or use a phone): the chart, its cards and its buttons fit without scrolling sideways.

## 2. Backups

- [ ] **Charts round-trip.** With one chart and Last 6 months, Download backup, then restore it. You see "Backup restored", and the chart and Last 6 months are back.
- [ ] **No charts, no list.** Remove every chart and Download backup. The file's `plan` has no `charts` key (it does have `chartSpan`).
- [ ] **Malformed charts are refused.** In copies of a backup with a chart, delete the `check` section and make one change each, then restore. Each time you see "This backup was not restored" with the reason, and nothing changes:
  - `"charts": {}` → the charts are not a list
  - a chart's `"id": "<x>"` → chart 1 has no valid id
  - a chart's `"words": "parking"` → chart 1: "words" is not a list of words
  - a chart's `"by": "pie"` → chart 1: "by" is not money or purchases
  - `"chartSpan": 1000000` → the months to show on charts is not a number of months
- [ ] **Older backups restore.** Restore `good-2.3.json`: "Backup restored", and Your charts is empty.
- [ ] **Going back to 2.5.0.** In a 2.5.0 build, restore a 2.6.0 backup with no charts: "Backup restored". Restore one with a chart: refused with "the plan's "charts" is not a plain value", and nothing changes.
