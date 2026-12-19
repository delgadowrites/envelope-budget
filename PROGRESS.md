# Envelope Budget: Progress

Open this file first when you come back. It says what works, what each part of your code is, and exactly what to do next.

_Last updated: Sat Dec 19, 2026_

---

## Where you are

- **Done:** Chapter 1 (envelopes and balances show on the page) and **all of Chapter 2** (add, rename, delete envelopes; envelopes with transactions can't be deleted).
- **Chapter 3 so far:** steps 1–7b done. The **Money in form works** (bad amounts get a message; good ones become a `"money in"` transaction with today's date and Available goes up). **Every change is saved** to `localStorage` the moment it happens (rename, delete, add envelope, add money). Nothing loads the save yet: a reload still shows the sample data.
- **Next:** Chapter 3, step 8: **load the saved data when the page opens** (details at the bottom).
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
| 84–126 | `renderEnvelopes()` | function | Builds the page: shows Available, empties the list, then adds one `<li>` (with working Rename and Delete buttons) per envelope |
| 86 | `list` | variable (inside `renderEnvelopes`) | The Envelope list, `<ul id="envelope-list">` |
| 88 | `envelope` | loop variable (inside `renderEnvelopes`) | The current envelope object on each pass of the loop |
| 89 | `item` | variable (inside the loop) | The new `<li>` for the current envelope |
| 90 | `balanceText` | variable (inside the loop) | The current envelope's balance as dollar text, e.g. `"$550.00"` |
| 92 | `renameButton` | variable (inside the loop) | The current envelope's Rename button, `<button class="rename-button">` |
| 96–108 | the Rename click listener | arrow function connected to `renameButton` | Asks for a name, stops on Cancel or a blank name, otherwise changes `envelope.name` (line 105), saves (line 106) and rebuilds the page (line 107) |
| 97 | `typedName` | variable (inside the Rename listener) | What `prompt` returned: the typed text, or `null` if Cancel was clicked |
| 101 | `cleanName` | variable (inside the Rename listener) | `typedName` without spaces at the start and end |
| 109 | `deleteButton` | variable (inside the loop) | The current envelope's Delete button, `<button class="delete-button">` |
| 113–123 | the Delete click listener | arrow function connected to `deleteButton` | Stops with `Can't delete <name>: it has transactions.` if the envelope is used; otherwise removes it (line 119), shows `Deleted: <name>`, saves (line 121), rebuilds the page (line 122) |
| 114–117 | the protection `if` | inside the Delete listener | Calls `hasTransactions(envelope.id, transactions)`; if `true`, shows the message and `return`s |
| 118 | `index` | variable (inside the Delete listener) | This envelope's position in `envelopes`, from `indexOf` |
| 128 | `envForm` | variable | The add-envelope form, `<form id="add-envelope-form">` |
| 129–141 | the add-envelope submit listener | function connected to `envForm` | Empty-name check, then adds the envelope (line 136), saves (line 137), rebuilds the page (line 138), empties the box, shows `Added: <name>` |
| 131 | `inputValue` | variable (inside the add-envelope listener) | The text typed in the box, with spaces at the start and end removed |
| 143 | `moneyInForm` | variable | The Money in form, `<form id="money-in-form">` |
| 144–172 | the Money in submit listener | function connected to `moneyInForm` | Stops the reload, reads both boxes, turns the amount into cents, rejects bad amounts, then logs good ones as transactions |
| 146 | `amountText` | variable (inside the Money in listener) | The text typed in the Amount box, spaces removed, e.g. `"12.50"` |
| 147 | `descriptionText` | variable (inside the Money in listener) | The text typed in the Description box, spaces removed |
| 148 | `amountCents` | variable (inside the Money in listener) | `dollarsToCents(amountText)`: the amount in cents, e.g. `1250` |
| 149–152 | empty check | `if` (inside the Money in listener) | `amountText === ""` → `Type an amount.` and stop |
| 153–156 | not-a-number check | `if` (inside the Money in listener) | `Number.isNaN(amountCents)` → `Type the amount as a number, like 12.50.` and stop |
| 157 | `amountParts` | variable (inside the Money in listener) | `amountText` cut at the dot: `"12.505"` → `["12", "505"]` |
| 158–161 | decimals check | `if` (inside the Money in listener) | a part after the dot with more than 2 characters → `Use at most 2 decimal places, like 12.50.` and stop |
| 162–165 | zero-or-negative check | `if` (inside the Money in listener) | `amountCents <= 0` → `The amount must be more than $0.` and stop |
| 166 | `transactions.push(createMoneyIn(…))` | inside the Money in listener | Adds the new money-in transaction to the end of `transactions` |
| 167 | `saveData();` | inside the Money in listener | Saves right after the new transaction is added |
| 168 | `renderEnvelopes();` | inside the Money in listener | Rebuilds the page so Available shows the new money |
| 169–170 | `.value = ""` | inside the Money in listener | Empties the Amount and Description boxes |
| 171 | the `Added:` message | inside the Money in listener | `"Added: " + formatCents(amountCents)`, e.g. `Added: $12.50` |
| 174 | `renderEnvelopes();` | function call | Builds the page once when it first loads |
| 176–178 | `createEnvelope(name)` | function | Returns a new envelope object: `{ id: "env-…", name: name, targetCents: null }` |
| 180–185 | `createMoneyIn(amountCents, description)` | function | Returns a new transaction: `{ id: "t-…", type: "money in", amountCents, description, date: today }` |
| 181 | `today` | variable (inside `createMoneyIn`) | Today's date as `"2026-12-17"`, from `new Date().toLocaleDateString("en-CA")` (local time, not UTC) |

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

### Worth knowing: save, then draw

Each of your 4 listeners that changes data ends the same way: change the data → `saveData();` → `renderEnvelopes();`. `saveData` stores, `renderEnvelopes` only draws. When you add a new kind of change later (moving money, purchases), it follows the same pattern.

### Worth knowing: text must match exactly

`"money in"` and `"money-in"` look alike to a person but are different text to JavaScript, so `transaction.type === "money in"` is `false` for `"money-in"`. The same goes for capitals (`"Money in"`) and extra spaces. When code compares fixed text like a `type`, copy it from an existing line (line 8) instead of retyping it.

### Worth knowing: `placeholder` vs `value`

You added `placeholder` to all 3 boxes (Dec 16). A placeholder is gray **hint** text shown only while the box is empty. It is **not** the box's `.value`: an empty box with a placeholder still gives `""`, so your empty checks still work.

### Worth knowing: code inside a listener vs. outside it

Code **outside** any function runs once, top to bottom, when the page loads. Code **inside** a listener's `{ }` runs later, each time the event happens. `amountCents` (line 148) must be inside the Money in listener, because it needs what was just typed, and `amountText` only exists in there.

### Worth knowing: why `createEnvelope` works even though it's at the bottom

Your add-envelope listener (line 136) uses `createEnvelope`, which is written below it (line 176). It still works because JavaScript reads every `function name() { }` declaration before it runs any code. That's called hoisting. It only applies to functions written with the `function` keyword, not to `const` variables.

### Worth knowing: `() => { }` vs `function () { }`

Your click listeners (lines 96 and 113) are arrow functions, `() => { }`. Your submit listeners (lines 129 and 144) use `function (event) { }`. For these listeners they work the same way; arrow functions are just a shorter way to write a function.

### Worth knowing: why `envelope.name` still works after `splice` (line 120)

`splice` on line 119 takes the envelope object out of the array, but the `envelope` variable still holds that object. So line 120 can still read its name.

---

## Next step (Chapter 3, step 8): Load the saved data when the page opens

Every change is now saved, but the page still starts from the sample data on lines 1–11, so a reload hides your changes. This step reads the save when the page opens and uses it instead of the sample data. After this, **changes survive a reload**. If nothing is saved yet (a first visit, or a new phone), the page keeps using the sample data.

### New concept: `JSON.parse()`, the reverse of `JSON.stringify()`

`saveData` turned your arrays into text with `JSON.stringify`. `JSON.parse(text)` turns that text back into real arrays and objects you can use, so `.envelopes`, `.length` and `[0].name` work again.

| Code | Result |
|---|---|
| `localStorage.getItem("envelope-budget")` | text: `'{"envelopes":[…],"transactions":[…]}'` (you can't use `.envelopes` on text) |
| `JSON.parse(localStorage.getItem("envelope-budget"))` | a real object: `{ envelopes: [ … ], transactions: [ … ] }` |
| `JSON.parse(localStorage.getItem("envelope-budget")).envelopes[0].name` | `"Housing"` (or whatever you renamed it to) |
| `localStorage.getItem("nothing-saved")` | `null`, so you check for `null` **before** parsing |

### Part 1: Change `const` to `let` on lines 1 and 7

```js
1   const envelopes = [
7   const transactions = [
```

`const` means the variable can **never be set to a new value**. `loadData` has to replace the whole array with the loaded one, so these two need `let` instead.

**Change** `const` to `let` on line 1 and on line 7. Nothing else on those lines changes.

`const` vs `let`: both create a variable. With `const`, writing `envelopes = …` later gives `Uncaught TypeError: Assignment to constant variable.` With `let`, it works. (`envelopes.push(…)` and `envelopes.splice(…)` already worked with `const`, because they change what's **inside** the array, not which array the variable holds.)

### Part 2: Write `loadData()`

**Where:** right below `saveData`, between these lines:

```js
79   function saveData() {
80     const data = { envelopes: envelopes, transactions: transactions };
81     localStorage.setItem("envelope-budget", JSON.stringify(data));
82   };
83
84   function renderEnvelopes() {
```

Write it after line 83, with an empty line above and below it.

**What to write:**

1. **Create** a function called `loadData`, with no parameters.
2. Inside it, **create** a `const` called `savedText`, set to `localStorage.getItem("envelope-budget")`.
3. **Write** an `if` whose condition is `savedText === null`. Inside: `return;`. Like your Cancel check in Rename (line 98): nothing saved means nothing to do, and the sample data stays.
4. **Create** a `const` called `saved`, set to `JSON.parse(savedText)`.
5. **Set** `envelopes` to `saved.envelopes`.
6. **Set** `transactions` to `saved.transactions`.

**Look-alike:** steps 5 and 6 have **no** `let` or `const` in front. `envelopes = saved.envelopes;` changes your existing variable from line 1. `let envelopes = saved.envelopes;` would create a brand-new variable that only exists inside `loadData`, and the page would never see it.

### Part 3: Call `loadData()` before the first render

**Where:**

```js
174   renderEnvelopes(); //renders all the things!
```

**What to write:** on a new line **right above** line 174, **call** `loadData();`.

### Why this order

- **`loadData()` before `renderEnvelopes()` on line 174:** the page is drawn once when it opens. If it's drawn first, it shows the sample data, and the loaded data only appears after your next change.
- **The `null` check before `JSON.parse`:** with nothing saved, `JSON.parse(null)` gives `null`, and `null.envelopes` crashes with `Uncaught TypeError: Cannot read properties of null (reading 'envelopes')`. That would happen on your sister's phone the first time she opens the app.
- **Why `saveData` doesn't need changing:** it reads `envelopes` and `transactions` each time it runs, so after loading it saves the loaded arrays.

### Checks

Start fresh: in the Console, run `localStorage.removeItem("envelope-budget")`, then reload.

| Do this | Expected |
|---|---|
| Reload with nothing saved | Sample data: `Rent $0.00`, `Food -$640.00`, `Travel $550.00`, Available **$4,190.00**. No errors |
| Add money `12.50`, `paycheck`, then reload | Available is still **$4,202.50** after the reload ✨ |
| Console after that reload: `transactions.length` | `4` |
| Rename Rent to `Housing`, reload | Still `Housing` |
| Add envelope `Pets`, reload | `Pets $0.00` is still in the list |
| Delete Pets, reload | Pets stays gone |
| Delete Food | Still blocked: `Can't delete Food: it has transactions.` (the loaded transactions are used) |
| Console: `localStorage.removeItem("envelope-budget")`, then reload | Back to the sample data. This is how you reset while testing |

I tested these three parts on a copy of your file, and every row above matched.

**Gotcha:** if the page is empty after a reload and the Console says `Uncaught TypeError: Assignment to constant variable.`, line 1 or line 7 still says `const`.

**Gotcha:** if reloading always shows the sample data but `localStorage.getItem("envelope-budget")` shows your changes, either steps 5–6 have `let` or `const` in front of them, or `loadData();` is below `renderEnvelopes();` on line 174, or it's missing.

**Gotcha:** if the page is empty after `removeItem` and the Console says `Cannot read properties of null (reading 'envelopes')`, the `null` check is missing or comes after `JSON.parse`.

**Commit message suggestion:** `Load saved data when the page opens`

---

## Coming up

- **Step 9 (ends Chapter 3), start with your own data:** replace the sample envelopes and transactions on lines 1–11 with empty arrays, so a first visit starts blank, then wipe your test save and enter your real starting balance with the Money in form
- **Chapter 4, move money:** Available → envelope, and envelope → envelope
