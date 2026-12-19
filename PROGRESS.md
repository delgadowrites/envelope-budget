# Envelope Budget: Progress

Open this file first when you come back. It says what works, what each part of your code is, and exactly what to do next.

_Last updated: Wed Dec 16, 2026 (evening)_

---

## Where you are

- **Done:** Chapter 1 (envelopes and balances show on the page) and **all of Chapter 2** (add, rename, delete envelopes; envelopes with transactions can't be deleted).
- **Chapter 3 so far:** steps 1–7 done. The **Money in form works**: it rejects bad amounts with a message, and good ones become a `"money in"` transaction with today's date, Available goes up, the boxes empty, and the message says `Added: $12.50`. `saveData()` saves envelopes and transactions to `localStorage`, but nothing calls it on its own yet, and nothing loads it: a reload goes back to the sample data.
- **Next:** Chapter 3, step 7b: **call `saveData()` after every change** (details at the bottom).
- **roadmap.sh:** all 15 JavaScript Foundations lessons done, including Just Enough Browser JavaScript (the DOM, events).

## What works right now

Checked by running your code on Dec 18:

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
| Any of these bad amounts | The Envelopes message above the list stays empty; Available stays **$4,190.00** |
| Amount `12.50` after a bad one | Console: `Amount: 1250 …`. The old message stays under the form (step 5 replaces it) |

New envelopes, renames and deletes are undone when you reload the page. That's expected: saving comes later in Chapter 3.

## Map of your code (`script.js`)

| Lines | Name | What it is | What it does |
|---|---|---|---|
| 1–5 | `envelopes` | array of envelope objects | Your sample envelopes. Each has `id`, `name`, `targetCents` |
| 7–11 | `transactions` | array of transaction objects | Your sample money in, moves and purchases |
| 13–17 | `formatCents(cents)` | function | Turns cents into dollar text: `1250` → `"$12.50"` |
| 19–21 | `dollarsToCents(dollarsText)` | function | The opposite: dollar text into whole cents, `"12.50"` → `1250`. Text that isn't a number gives `NaN`; empty text gives `0` |
| 23–29 | `getTotalCents(transactions)` | function (practice) | Adds up every `amountCents`. The app doesn't use it |
| 31–39 | `getMoneyIn(transactions)` | function (practice) | Adds up only `"money in"`. The app doesn't use it |
| 41–51 | `getAvailable(transactions)` | function | Money in − money moved out of Available |
| 53–68 | `getEnvelopeBalance(targetEnvelopeId, transactions)` | function | One envelope's balance: moved in − moved out − spent |
| 70–77 | `hasTransactions(targetEnvelopeId, transactions)` | function | `true` as soon as one transaction's `envelopeId`, `toEnvelopeId` or `fromEnvelopeId` matches; `false` if none do |
| 79–82 | `saveData()` | function | Saves `{ envelopes, transactions }` as JSON text in `localStorage` under the key `"envelope-budget"` |
| 80 | `data` | variable (inside `saveData`) | The object being saved: `{ envelopes: envelopes, transactions: transactions }` |
| 84–124 | `renderEnvelopes()` | function | Builds the page: shows Available, empties the list, then adds one `<li>` (with working Rename and Delete buttons) per envelope |
| 86 | `list` | variable (inside `renderEnvelopes`) | The Envelope list, `<ul id="envelope-list">` |
| 88 | `envelope` | loop variable (inside `renderEnvelopes`) | The current envelope object on each pass of the loop |
| 89 | `item` | variable (inside the loop) | The new `<li>` for the current envelope |
| 90 | `balanceText` | variable (inside the loop) | The current envelope's balance as dollar text, e.g. `"$550.00"` |
| 92 | `renameButton` | variable (inside the loop) | The current envelope's Rename button, `<button class="rename-button">` |
| 96–107 | the Rename click listener | arrow function connected to `renameButton` | Asks for a name, stops on Cancel or a blank name, otherwise changes `envelope.name` (line 105) and rebuilds the page (line 106) |
| 97 | `typedName` | variable (inside the Rename listener) | What `prompt` returned: the typed text, or `null` if Cancel was clicked |
| 101 | `cleanName` | variable (inside the Rename listener) | `typedName` without spaces at the start and end |
| 108 | `deleteButton` | variable (inside the loop) | The current envelope's Delete button, `<button class="delete-button">` |
| 112–121 | the Delete click listener | arrow function connected to `deleteButton` | Stops with `Can't delete <name>: it has transactions.` if the envelope is used; otherwise removes it (line 118), shows `Deleted: <name>`, rebuilds the page (line 120) |
| 113–116 | the protection `if` | inside the Delete listener | Calls `hasTransactions(envelope.id, transactions)`; if `true`, shows the message and `return`s |
| 117 | `index` | variable (inside the Delete listener) | This envelope's position in `envelopes`, from `indexOf` |
| 126 | `envForm` | variable | The add-envelope form, `<form id="add-envelope-form">` |
| 127–138 | the add-envelope submit listener | function connected to `envForm` | Empty-name check, then adds the envelope (line 134), rebuilds the page (line 135), empties the box, shows `Added: <name>` |
| 129 | `inputValue` | variable (inside the add-envelope listener) | The text typed in the box, with spaces at the start and end removed |
| 140 | `moneyInForm` | variable | The Money in form, `<form id="money-in-form">` |
| 141–168 | the Money in submit listener | function connected to `moneyInForm` | Stops the reload, reads both boxes, turns the amount into cents, rejects bad amounts, then logs good ones as transactions |
| 143 | `amountText` | variable (inside the Money in listener) | The text typed in the Amount box, spaces removed, e.g. `"12.50"` |
| 144 | `descriptionText` | variable (inside the Money in listener) | The text typed in the Description box, spaces removed |
| 145 | `amountCents` | variable (inside the Money in listener) | `dollarsToCents(amountText)`: the amount in cents, e.g. `1250` |
| 146–149 | empty check | `if` (inside the Money in listener) | `amountText === ""` → `Type an amount.` and stop |
| 150–153 | not-a-number check | `if` (inside the Money in listener) | `Number.isNaN(amountCents)` → `Type the amount as a number, like 12.50.` and stop |
| 154 | `amountParts` | variable (inside the Money in listener) | `amountText` cut at the dot: `"12.505"` → `["12", "505"]` |
| 155–158 | decimals check | `if` (inside the Money in listener) | a part after the dot with more than 2 characters → `Use at most 2 decimal places, like 12.50.` and stop |
| 159–162 | zero-or-negative check | `if` (inside the Money in listener) | `amountCents <= 0` → `The amount must be more than $0.` and stop |
| 163 | `transactions.push(createMoneyIn(…))` | inside the Money in listener | Adds the new money-in transaction to the end of `transactions` |
| 164 | `renderEnvelopes();` | inside the Money in listener | Rebuilds the page so Available shows the new money |
| 165–166 | `.value = ""` | inside the Money in listener | Empties the Amount and Description boxes |
| 167 | the `Added:` message | inside the Money in listener | `"Added: " + formatCents(amountCents)`, e.g. `Added: $12.50` |
| 170 | `renderEnvelopes();` | function call | Builds the page once when it first loads |
| 172–174 | `createEnvelope(name)` | function | Returns a new envelope object: `{ id: "env-…", name: name, targetCents: null }` |
| 176–181 | `createMoneyIn(amountCents, description)` | function | Returns a new transaction: `{ id: "t-…", type: "money in", amountCents, description, date: today }` |
| 177 | `today` | variable (inside `createMoneyIn`) | Today's date as `"2026-12-17"`, from `new Date().toLocaleDateString("en-CA")` (local time, not UTC) |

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

None open. (Dec 17: `createMoneyIn` now uses `"money in"` with a space, matching line 8 and `getAvailable`.)

(Dec 16: added the `;` on line 140; changed the 3 step-4 messages to `money-in-message`; fixed the missing `)` on line 20, and moved `amountCents` inside the Money in listener.)

### Worth knowing: text must match exactly

`"money in"` and `"money-in"` look alike to a person but are different text to JavaScript, so `transaction.type === "money in"` is `false` for `"money-in"`. The same goes for capitals (`"Money in"`) and extra spaces. When code compares fixed text like a `type`, copy it from an existing line (line 8) instead of retyping it.

### Worth knowing: `placeholder` vs `value`

You added `placeholder` to all 3 boxes (Dec 16). A placeholder is gray **hint** text shown only while the box is empty. It is **not** the box's `.value`: an empty box with a placeholder still gives `""`, so your empty checks still work.

### Worth knowing: code inside a listener vs. outside it

Code **outside** any function runs once, top to bottom, when the page loads. Code **inside** a listener's `{ }` runs later, each time the event happens. `amountCents` (line 145) must be inside the Money in listener, because it needs what was just typed, and `amountText` only exists in there.

### Worth knowing: why `createEnvelope` works even though it's at the bottom

Your add-envelope listener (line 134) uses `createEnvelope`, which is written below it (line 172). It still works because JavaScript reads every `function name() { }` declaration before it runs any code. That's called hoisting. It only applies to functions written with the `function` keyword, not to `const` variables.

### Worth knowing: `() => { }` vs `function () { }`

Your click listeners (lines 96 and 112) are arrow functions, `() => { }`. Your submit listeners (lines 127 and 141) use `function (event) { }`. For these listeners they work the same way; arrow functions are just a shorter way to write a function.

### Worth knowing: why `envelope.name` still works after `splice` (line 119)

`splice` on line 118 takes the envelope object out of the array, but the `envelope` variable still holds that object. So line 119 can still read its name.

---

## Next step (Chapter 3, step 7b): Call `saveData()` after every change

`saveData()` works, but only when you call it from the Console. This step calls it in the 4 places where your data changes: Rename, Delete, Add envelope, and Add money. After this, every change is saved the moment it happens. (Step 8 then loads it when the page opens.)

### No new concept in this step

It's the same one-line function call, `saveData();`, added in 4 places.

### Where

File `script.js`. Each place is the `renderEnvelopes();` line inside a listener. Add `saveData();` on a new line **right above** each one:

| # | Listener | The line to add above | What changed just before it |
|---|---|---|---|
| 1 | Money in | `164    renderEnvelopes();` | line 163: `transactions.push(createMoneyIn(amountCents, descriptionText));` |
| 2 | Add envelope | `135    renderEnvelopes();` | line 134: `envelopes.push(createEnvelope(inputValue));` |
| 3 | Delete | `120        renderEnvelopes();` | line 118: `envelopes.splice(index, 1);` |
| 4 | Rename | `106        renderEnvelopes();` | line 105: `envelope.name = cleanName;` |

**Work from the bottom up, in this table's order (164, then 135, 120, 106).** Each new line pushes everything below it down by 1. Starting at the bottom means the line numbers above haven't moved yet, so this table stays right until you're done.

Don't add `renderEnvelopes();` on line 170: that's the one that runs once when the page opens, not inside a listener. Nothing changed there, so there's nothing to save.

### What to write

In each of the 4 places: **call** `saveData();` on its own line, directly above that `renderEnvelopes();`, with the same indentation.

### Why there

- **Right after the change, before rebuilding the page:** the data is saved as soon as it changes. If something in `renderEnvelopes` ever breaks, your data is already safe.
- **Only after a real change:** each place is after its `return;` checks. A blocked delete, a Cancel in Rename, or a bad amount stops the listener earlier, so nothing gets saved because nothing changed.
- **Not inside `renderEnvelopes` itself:** `renderEnvelopes` only **draws** the page. It also runs on page load (line 170), when nothing has changed. Keeping "save" and "draw" apart makes each function do one job.

### Checks

Reload the page and open the Console. First clear the old save from step 7, so you start fresh:

```js
localStorage.removeItem("envelope-budget")
```

Then, after each action, run the Console line in the last column. (Tip: press ↑ in the Console to bring back the line you ran before.)

| Do this on the page | Console line | Expected |
|---|---|---|
| Add envelope `Pets` | `JSON.parse(localStorage.getItem("envelope-budget")).envelopes.length` | `4` |
| Rename Rent to `Housing` | `JSON.parse(localStorage.getItem("envelope-budget")).envelopes[0].name` | `"Housing"` |
| Delete Pets | `JSON.parse(localStorage.getItem("envelope-budget")).envelopes.length` | `3` |
| Delete Food (blocked) | same line | still `3` |
| Add money `12.50`, `paycheck` | `JSON.parse(localStorage.getItem("envelope-budget")).transactions.length` | `4` |
| Add money `abc` (rejected) | same line | still `4` |
| Reload the page | `JSON.parse(localStorage.getItem("envelope-budget")).envelopes[0].name` | Still `"Housing"` in the save, **but the page shows `Rent` and $4,190.00 again**. Expected: step 8 makes the page use the save |

**Gotcha:** if one row still shows the old number, that listener's `saveData();` is missing, or it landed in the wrong listener. Check the row's listener in the **Where** table.

**Gotcha:** if a click shows `Uncaught ReferenceError: saveData is not defined`, the name is spelled differently (capital letters count: `saveData`, not `savedata` or `SaveData`).

**Gotcha:** if the first Console line gives `Uncaught TypeError: Cannot read properties of null`, nothing has been saved yet: the action you did didn't reach `saveData();`.

**Commit message suggestion:** `Save after every change`

---

## Coming up (rest of Chapter 3)

- **Step 8, load on open:** read `envelope-budget` with `getItem` and `JSON.parse` when the page opens, and use it instead of the sample data, so changes survive a reload. This ends Chapter 3.
