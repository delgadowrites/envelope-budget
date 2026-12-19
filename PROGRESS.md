# Envelope Budget: Progress

Open this file first when you come back. It says what works, what each part of your code is, and exactly what to do next.

_Last updated: Sat Dec 19, 2026_

---

## Where you are

- **Done:** Chapter 1 (envelopes and balances show on the page) and **all of Chapter 2** (add, rename, delete envelopes; envelopes with transactions can't be deleted).
- **Chapter 3 so far:** steps 1–8 done. The **Money in form works**, **every change is saved** to `localStorage`, and the save is **loaded when the page opens**, so changes survive a reload. The page still starts from sample data when nothing is saved.
- **Next:** Chapter 3, step 9 (the last one): **start with your own data** (details at the bottom).
- **roadmap.sh:** all 15 JavaScript Foundations lessons done, including Just Enough Browser JavaScript (the DOM, events).

## What works right now

Checked by running your code on Dec 19:

| You do | The page does |
|---|---|
| Open the page | Shows Available **$4,190.00** and 3 envelopes, each with Rename and Delete buttons: `Rent $0.00 [Rename] [Delete]`, `Food -$640.00 …`, `Travel $550.00 …` |
| Type `Pets`, click Add envelope | Adds `Pets $0.00 [Rename] [Delete]`, empties the box, message: `Added: Pets` |
| Type `  Pets  ` (spaces around it) | Adds it as `Pets`, without the spaces |
| Click Add envelope with an empty box, or only spaces | Adds nothing, message: `Type a name for the envelope.` |
| Click Rename on Rent, type `Housing`, OK | The list shows `Housing $0.00 [Rename] [Delete]` |
| Click Rename, then Cancel, or leave it blank | Nothing changes |
| Click Rename, type `  Housing  `, OK | Renamed to `Housing`, without the spaces |
| Click Delete on Food | Food stays. Message: `Can't delete Food: it has transactions.` |
| Click Delete on Travel | Travel stays. Message: `Can't delete Travel: it has transactions.` |
| Click Delete on Rent | Rent disappears. Message: `Deleted: Rent` |
| Add Pets, click Delete on Pets | Pets disappears. Message: `Deleted: Pets` |
| Rename Food to `Groceries`, click Delete on it | It stays. Message: `Can't delete Groceries: it has transactions.` |
| After any of these | Available stays **$4,190.00** |
| Look below the envelope list | `Amount` box, `Description` box, `Add money` button |
| Click the word `Amount` / `Description` | The cursor jumps into that box |
| Console: `document.getElementById("money-in-amount").inputMode` | `"decimal"` (number pad on a phone) |
| Console: `dollarsToCents("12.50")` / `("19.99")` / `("0.29")` / `("100")` | `1250` / `1999` / `29` / `10000` |
| Console: `formatCents(dollarsToCents("19.99"))` | `"$19.99"` |
| Type `12.50` and `paycheck`, click `Add money` (or press Enter) | No reload. Console: `Amount: 1250 Description: paycheck` |
| Amount empty, or only spaces, submit | Message under the form: `Type an amount.` Nothing in the Console |
| Amount `abc` or `12abc`, submit | `Type the amount as a number, like 12.50.` |
| Amount `0` or `-5`, submit | `The amount must be more than $0.` |
| Amount `12.505` or `0.001`, submit | `Use at most 2 decimal places, like 12.50.` |
| Amount `abc.defg`, submit | `Type the amount as a number, like 12.50.` |
| Amount `12.5`, `12`, `.5`, submit | Console: `Amount: 1250` / `1200` / `50` |
| Look at the empty boxes | Gray hint text: `Pets`, `500.00`, `Paycheck` (your placeholders) |
| Console: `createMoneyIn(1250, "paycheck")` | `{id: "t-…", type: "money in", amountCents: 1250, description: "paycheck", date: "2026-12-17"}` (today, local time) |
| Console: `getAvailable([createMoneyIn(1250, "test")])` | `1250` |
| Console: `transactions.length` after calling `createMoneyIn` | Still `3`: it only builds the object |
| Amount `12.50`, Description `paycheck`, click `Add money` | Available **$4,202.50**, message `Added: $12.50`, both boxes empty. `transactions[3]` is the new money-in transaction |
| Amount `500`, `gift`, press Enter | Available **$4,702.50**, `Added: $500.00` |
| Amount `12.5`, empty Description | Available **$4,715.00**, `Added: $12.50` |
| A bad amount after that (`abc`) | The error message; Available and `transactions.length` don't change |
| Envelopes after money in | Balances unchanged (money in goes to Available); Rent still deletes |
| Reload | Back to **$4,190.00** (loading comes in step 8) |
| Console: `saveData()` | `undefined` (it gives nothing back) |
| Console: `localStorage.getItem("envelope-budget")` after `saveData()` | Text starting `'{"envelopes":[{"id":"env-rent","name":"Rent",…'` |
| Add money, `saveData()` again, `JSON.parse(localStorage.getItem("envelope-budget")).transactions.length` | Goes from `3` to `4` |
| Reload after saving | The page shows the sample data again, but the saved text is still there (`4`) |
| Add envelope `Pets` | The save has 4 envelopes right away (no Console call needed) |
| Rename Rent to `Housing` / Cancel a rename | Saved as `Housing` / nothing changes |
| Delete Pets / Delete Food (blocked) | Save has 3 envelopes / still 3 |
| Add money `12.50` / `abc` (rejected) | Save has 4 transactions / still 4 |
| Nothing saved, reload | Sample data, **$4,190.00**, no errors |
| Add money `12.50`, reload | Still **$4,202.50** after the reload; `transactions.length` is `4` |
| Rename / add / delete an envelope, reload | The change is still there |
| Delete Food after a reload | Still blocked (loaded transactions are used) |
| `localStorage.removeItem("envelope-budget")`, reload | Back to the sample data |
| Any of these bad amounts | The Envelopes message above the list stays empty; Available stays **$4,190.00** |
| Amount `12.50` after a bad one | Console: `Amount: 1250 …`. The old message stays under the form (step 5 replaces it) |

New envelopes, renames and deletes are undone when you reload the page. That's expected: saving comes later in Chapter 3.

## Map of your code (`script.js`)

| Lines | Name | What it is | What it does |
|---|---|---|---|
| 1–5 | `envelopes` | `let` array of envelope objects | Your sample envelopes. Each has `id`, `name`, `targetCents`. Replaced by the save when one exists |
| 7–11 | `transactions` | `let` array of transaction objects | Your sample money in, moves and purchases. Replaced by the save when one exists |
| 13–17 | `formatCents(cents)` | function | Turns cents into dollar text: `1250` → `"$12.50"` |
| 19–21 | `dollarsToCents(dollarsText)` | function | The opposite: dollar text into whole cents, `"12.50"` → `1250`. Text that isn't a number gives `NaN`; empty text gives `0` |
| 23–29 | `getTotalCents(transactions)` | function (practice) | Adds up every `amountCents`. The app doesn't use it |
| 31–39 | `getMoneyIn(transactions)` | function (practice) | Adds up only `"money in"`. The app doesn't use it |
| 41–51 | `getAvailable(transactions)` | function | Money in − money moved out of Available |
| 53–68 | `getEnvelopeBalance(targetEnvelopeId, transactions)` | function | One envelope's balance: moved in − moved out − spent |
| 70–77 | `hasTransactions(targetEnvelopeId, transactions)` | function | `true` as soon as one transaction's `envelopeId`, `toEnvelopeId` or `fromEnvelopeId` matches; `false` if none do |
| 79–82 | `saveData()` | function | Saves `{ envelopes, transactions }` as JSON text in `localStorage` under the key `"envelope-budget"` |
| 80 | `data` | variable (inside `saveData`) | The object being saved: `{ envelopes: envelopes, transactions: transactions }` |
| 84–92 | `loadData()` | function | Reads `"envelope-budget"`; if nothing is saved, stops; otherwise turns the text back into data with `JSON.parse` and replaces `envelopes` and `transactions` |
| 85 | `savedText` | variable (inside `loadData`) | The saved text, or `null` if nothing is saved |
| 89 | `saved` | variable (inside `loadData`) | The parsed object: `{ envelopes: […], transactions: […] }` |
| 94–136 | `renderEnvelopes()` | function | Builds the page: shows Available, empties the list, then adds one `<li>` (with working Rename and Delete buttons) per envelope |
| 96 | `list` | variable (inside `renderEnvelopes`) | The Envelope list, `<ul id="envelope-list">` |
| 98 | `envelope` | loop variable (inside `renderEnvelopes`) | The current envelope object on each pass of the loop |
| 99 | `item` | variable (inside the loop) | The new `<li>` for the current envelope |
| 100 | `balanceText` | variable (inside the loop) | The current envelope's balance as dollar text, e.g. `"$550.00"` |
| 102 | `renameButton` | variable (inside the loop) | The current envelope's Rename button, `<button class="rename-button">` |
| 106–118 | the Rename click listener | arrow function connected to `renameButton` | Asks for a name, stops on Cancel or a blank name, otherwise changes `envelope.name` (line 115), saves (line 116) and rebuilds the page (line 117) |
| 107 | `typedName` | variable (inside the Rename listener) | What `prompt` returned: the typed text, or `null` if Cancel was clicked |
| 111 | `cleanName` | variable (inside the Rename listener) | `typedName` without spaces at the start and end |
| 119 | `deleteButton` | variable (inside the loop) | The current envelope's Delete button, `<button class="delete-button">` |
| 123–133 | the Delete click listener | arrow function connected to `deleteButton` | Stops with `Can't delete <name>: it has transactions.` if the envelope is used; otherwise removes it (line 129), shows `Deleted: <name>`, saves (line 131), rebuilds the page (line 132) |
| 124–127 | the protection `if` | inside the Delete listener | Calls `hasTransactions(envelope.id, transactions)`; if `true`, shows the message and `return`s |
| 128 | `index` | variable (inside the Delete listener) | This envelope's position in `envelopes`, from `indexOf` |
| 138 | `envForm` | variable | The add-envelope form, `<form id="add-envelope-form">` |
| 139–151 | the add-envelope submit listener | function connected to `envForm` | Empty-name check, then adds the envelope (line 146), saves (line 147), rebuilds the page (line 148), empties the box, shows `Added: <name>` |
| 141 | `inputValue` | variable (inside the add-envelope listener) | The text typed in the box, with spaces at the start and end removed |
| 153 | `moneyInForm` | variable | The Money in form, `<form id="money-in-form">` |
| 154–182 | the Money in submit listener | function connected to `moneyInForm` | Stops the reload, reads both boxes, turns the amount into cents, rejects bad amounts, then logs good ones as transactions |
| 156 | `amountText` | variable (inside the Money in listener) | The text typed in the Amount box, spaces removed, e.g. `"12.50"` |
| 157 | `descriptionText` | variable (inside the Money in listener) | The text typed in the Description box, spaces removed |
| 158 | `amountCents` | variable (inside the Money in listener) | `dollarsToCents(amountText)`: the amount in cents, e.g. `1250` |
| 159–162 | empty check | `if` (inside the Money in listener) | `amountText === ""` → `Type an amount.` and stop |
| 163–166 | not-a-number check | `if` (inside the Money in listener) | `Number.isNaN(amountCents)` → `Type the amount as a number, like 12.50.` and stop |
| 167 | `amountParts` | variable (inside the Money in listener) | `amountText` cut at the dot: `"12.505"` → `["12", "505"]` |
| 168–171 | decimals check | `if` (inside the Money in listener) | a part after the dot with more than 2 characters → `Use at most 2 decimal places, like 12.50.` and stop |
| 172–175 | zero-or-negative check | `if` (inside the Money in listener) | `amountCents <= 0` → `The amount must be more than $0.` and stop |
| 176 | `transactions.push(createMoneyIn(…))` | inside the Money in listener | Adds the new money-in transaction to the end of `transactions` |
| 177 | `saveData();` | inside the Money in listener | Saves right after the new transaction is added |
| 178 | `renderEnvelopes();` | inside the Money in listener | Rebuilds the page so Available shows the new money |
| 179–180 | `.value = ""` | inside the Money in listener | Empties the Amount and Description boxes |
| 181 | the `Added:` message | inside the Money in listener | `"Added: " + formatCents(amountCents)`, e.g. `Added: $12.50` |
| 184 | `loadData();` | function call | Loads the save once when the page opens, before the first draw |
| 185 | `renderEnvelopes();` | function call | Builds the page once when it first loads |
| 187–189 | `createEnvelope(name)` | function | Returns a new envelope object: `{ id: "env-…", name: name, targetCents: null }` |
| 191–196 | `createMoneyIn(amountCents, description)` | function | Returns a new transaction: `{ id: "t-…", type: "money in", amountCents, description, date: today }` |
| 192 | `today` | variable (inside `createMoneyIn`) | Today's date as `"2026-12-17"`, from `new Date().toLocaleDateString("en-CA")` (local time, not UTC) |

### Page elements (`index.html`)

| Lines | id / class | Element | What it's for |
|---|---|---|---|
| 11–22 | `envelopes-screen` | `<section>` | Holds everything on the Envelopes screen |
| 12–13 | `available-amount` | `<p>` | Available, in dollars. JavaScript fills it |
| 14–18 | `add-envelope-form` | `<form>` | The add-envelope form |
| 16 | `envelope-name-input` | `<input placeholder="Pets">` | The box where you type a new envelope's name |
| 19 | `envelope-message` | `<p>` | Messages like `Added: Pets`, `Deleted: Pets`, `Can't delete Food: …` |
| 20–21 | `envelope-list` | `<ul>` | The envelope list. JavaScript fills it |
| — | class `rename-button` | `<button>` | One Rename button inside each envelope's `<li>`. JavaScript creates them |
| — | class `delete-button` | `<button>` | One Delete button inside each envelope's `<li>`. JavaScript creates them |
| 23–32 | `activity-screen` | `<section>` | Holds the Money in form. Later: the whole Activity screen |
| 24–30 | `money-in-form` | `<form>` | The Money in form |
| 26 | `money-in-amount` | `<input inputmode="decimal" placeholder="500.00">` | The Amount box. Phones show a number pad |
| 28 | `money-in-description` | `<input placeholder="Paycheck">` | The Description box |
| 29 | — | `<button type="submit">` | `Add money` |
| 31 | `money-in-message` | `<p>` | Messages for the Money in form, like `Type an amount.` or `Added: $12.50` |
| 33 | — | `<script src="script.js">` | Loads your JavaScript, last thing inside `<body>` |

## Small fixes

- **Optional, looks only:** line 88 is `};`. The `;` after an `if` block's `}` isn't needed (it's harmless). Your other `if` blocks end with just `}`.

(Dec 16: added the `;` on line 140; changed the 3 step-4 messages to `money-in-message`; fixed the missing `)` on line 20, and moved `amountCents` inside the Money in listener.)

### Worth knowing: save, then draw

Each of your 4 listeners that changes data ends the same way: change the data → `saveData();` → `renderEnvelopes();`. `saveData` stores, `renderEnvelopes` only draws. When you add a new kind of change later (moving money, purchases), it follows the same pattern.

### Worth knowing: text must match exactly

`"money in"` and `"money-in"` look alike to a person but are different text to JavaScript, so `transaction.type === "money in"` is `false` for `"money-in"`. The same goes for capitals (`"Money in"`) and extra spaces. When code compares fixed text like a `type`, copy it from an existing line (line 8) instead of retyping it.

### Worth knowing: `placeholder` vs `value`

You added `placeholder` to all 3 boxes (Dec 16). A placeholder is gray **hint** text shown only while the box is empty. It is **not** the box's `.value`: an empty box with a placeholder still gives `""`, so your empty checks still work.

### Worth knowing: code inside a listener vs. outside it

Code **outside** any function runs once, top to bottom, when the page loads. Code **inside** a listener's `{ }` runs later, each time the event happens. `amountCents` (line 158) must be inside the Money in listener, because it needs what was just typed, and `amountText` only exists in there.

### Worth knowing: why `createEnvelope` works even though it's at the bottom

Your add-envelope listener (line 146) uses `createEnvelope`, which is written below it (line 187). It still works because JavaScript reads every `function name() { }` declaration before it runs any code. That's called hoisting. It only applies to functions written with the `function` keyword, not to `const` variables.

### Worth knowing: `() => { }` vs `function () { }`

Your click listeners (lines 106 and 123) are arrow functions, `() => { }`. Your submit listeners (lines 139 and 154) use `function (event) { }`. For these listeners they work the same way; arrow functions are just a shorter way to write a function.

### Worth knowing: why `envelope.name` still works after `splice` (line 130)

`splice` on line 129 takes the envelope object out of the array, but the `envelope` variable still holds that object. So line 130 can still read its name.

---

## Next step (Chapter 3, step 9, the last one): Start with your own data

Your app now saves and loads, so it's ready for real money. This step removes the sample envelopes and transactions, so a first visit (yours, or your sister's phone) starts **blank**: Available $0.00 and no envelopes. Then you wipe your test save and enter your real starting point. This finishes Chapter 3.

### No new concept in this step

An empty array is `[]`, the same brackets as your sample data with nothing inside.

### Where

File `script.js`, lines 1–11, your sample data:

```js
1   let envelopes = [
2     { id: "env-rent", name: "Rent", targetCents: 1000000 },
3     { id: "env-food", name: "Food", targetCents: 120000 },
4     { id: "env-travel", name: "Travel", targetCents: 40000 },
5   ];
6
7   let transactions = [
8     { id: "t-1", type: "money in", amountCents: 474000, description: "paycheck", date: "2026-12-08" },
9     { id: "t-2", type: "move", amountCents: 55000, description: "transfer", date: "2026-12-06", fromEnvelopeId: null, toEnvelopeId: "env-travel" },
10    { id: "t-3", type: "purchase", amountCents: 64000, description: "groceries", date: "2026-12-06", envelopeId: "env-food" }
11  ];
```

### What to write

1. **Replace** lines 1–5 with one line: `envelopes` created with `let`, set to an empty array, `[]`.
2. **Replace** lines 7–11 with one line: `transactions` created the same way, set to `[]`.
3. Keep the empty line between them (old line 6). Everything else in the file stays the same; it just moves up 8 lines.

The sample data isn't lost: it's in your Git history (your earlier commits), and lines 8–10 show the shape each transaction type will have when Chapters 4 and 5 create them.

### Then: wipe the test save

Save the file, then in the Console run (one last time):

```js
localStorage.removeItem("envelope-budget")
```

and reload. Your test save still has `Housing`, `Food`, `Travel`, and `loadData` uses a save before the empty arrays, so without this you'd keep seeing your test data.

**⚠️ From now on, `removeItem` deletes your real data.** Don't run it again unless you mean to wipe everything. (Chapter 7 adds Export / Import, so you'll have a backup file.)

### Why this order

- **Empty arrays still matter even though the save wins:** `loadData` only replaces them when a save exists. On a first visit there's no save, so the empty arrays are what the page shows. Before this step, a first visit would have started with fake money.
- **`let`, not `const`:** `loadData` still needs to replace them (step 8).

### Checks

| Do this | Expected |
|---|---|
| Wipe the save (above) and reload | Available **$0.00**, no envelopes, no errors in the Console |
| Console: `envelopes.length` and `transactions.length` | `0` and `0` |
| Add envelope `Rent`, reload | `Rent $0.00` is still there |
| Money in: your real starting amount (e.g. what's in your checking account), Description `starting balance` | Available shows that amount. Reload: still there |
| Add a few real envelopes (Rent, Groceries, …) | They show at `$0.00`. Filling them is Chapter 4 (move money) |
| Delete an envelope you just added | It deletes: new envelopes have no transactions |

**Gotcha:** if you still see `Housing`, `Food` or `Travel` after the change, the old test save is still there: run the `removeItem` line once and reload.

**Gotcha:** if the page is empty and the Console shows `Uncaught SyntaxError: Unexpected token ']'` (or `'}'`), a piece of the old sample data was left behind. Lines 1–3 should be only the two `let … = [];` lines with an empty line between.

**Commit message suggestion:** `Start with empty data instead of samples`

---

## Coming up: Chapter 4, move money

- Available → envelope (filling an envelope), then envelope → envelope
- Saved as `"move"` transactions, like old sample line 9: `{ type: "move", amountCents, fromEnvelopeId, toEnvelopeId, … }`, with `fromEnvelopeId: null` meaning "from Available"
