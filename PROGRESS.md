# Envelope Budget: Progress

Open this file first when you come back. It says what works, what each part of your code is, and exactly what to do next.

_Last updated: Wed Dec 16, 2026 (evening)_

---

## Where you are

- **Done:** Chapter 1 (envelopes and balances show on the page) and **all of Chapter 2** (add, rename, delete envelopes; envelopes with transactions can't be deleted).
- **Chapter 3 so far:** steps 1–4b done. The **Money in form** shows, reads both boxes, turns the amount into cents, and rejects an empty amount, text, more than 2 decimal places, `0` and negatives with a message under the form (good amounts show in the Console only; nothing is logged yet).
- **Next:** Chapter 3, step 5: **`createMoneyIn(amountCents, description)`**, a function that builds a money-in transaction with today's date (details at the bottom).
- **roadmap.sh:** all 15 JavaScript Foundations lessons done, including Just Enough Browser JavaScript (the DOM, events).

## What works right now

Checked by running your code on Dec 16:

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
| 79–119 | `renderEnvelopes()` | function | Builds the page: shows Available, empties the list, then adds one `<li>` (with working Rename and Delete buttons) per envelope |
| 81 | `list` | variable (inside `renderEnvelopes`) | The Envelope list, `<ul id="envelope-list">` |
| 83 | `envelope` | loop variable (inside `renderEnvelopes`) | The current envelope object on each pass of the loop |
| 84 | `item` | variable (inside the loop) | The new `<li>` for the current envelope |
| 85 | `balanceText` | variable (inside the loop) | The current envelope's balance as dollar text, e.g. `"$550.00"` |
| 87 | `renameButton` | variable (inside the loop) | The current envelope's Rename button, `<button class="rename-button">` |
| 91–102 | the Rename click listener | arrow function connected to `renameButton` | Asks for a name, stops on Cancel or a blank name, otherwise changes `envelope.name` and rebuilds the page |
| 92 | `typedName` | variable (inside the Rename listener) | What `prompt` returned: the typed text, or `null` if Cancel was clicked |
| 96 | `cleanName` | variable (inside the Rename listener) | `typedName` without spaces at the start and end |
| 103 | `deleteButton` | variable (inside the loop) | The current envelope's Delete button, `<button class="delete-button">` |
| 107–116 | the Delete click listener | arrow function connected to `deleteButton` | Stops with `Can't delete <name>: it has transactions.` if the envelope is used; otherwise removes it, shows `Deleted: <name>`, rebuilds the page |
| 108–111 | the protection `if` | inside the Delete listener | Calls `hasTransactions(envelope.id, transactions)`; if `true`, shows the message and `return`s |
| 112 | `index` | variable (inside the Delete listener) | This envelope's position in `envelopes`, from `indexOf` |
| 121 | `envForm` | variable | The add-envelope form, `<form id="add-envelope-form">` |
| 122–133 | the add-envelope submit listener | function connected to `envForm` | Runs each time the add-envelope form is submitted (button click or Enter) |
| 124 | `inputValue` | variable (inside the add-envelope listener) | The text typed in the box, with spaces at the start and end removed |
| 135 | `moneyInForm` | variable | The Money in form, `<form id="money-in-form">` |
| 136–159 | the Money in submit listener | function connected to `moneyInForm` | Runs each time the Money in form is submitted: stops the reload, reads both boxes, turns the amount into cents, rejects bad amounts, logs good ones to the Console (temporary, line 158) |
| 138 | `amountText` | variable (inside the Money in listener) | The text typed in the Amount box, spaces removed, e.g. `"12.50"` |
| 139 | `descriptionText` | variable (inside the Money in listener) | The text typed in the Description box, spaces removed |
| 140 | `amountCents` | variable (inside the Money in listener) | `dollarsToCents(amountText)`: the amount in cents, e.g. `1250` |
| 141–144 | empty check | `if` (inside the Money in listener) | `amountText === ""` → `Type an amount.` and stop |
| 145–148 | not-a-number check | `if` (inside the Money in listener) | `Number.isNaN(amountCents)` → `Type the amount as a number, like 12.50.` and stop |
| 149 | `amountParts` | variable (inside the Money in listener) | `amountText` cut at the dot: `"12.505"` → `["12", "505"]` |
| 150–153 | decimals check | `if` (inside the Money in listener) | a part after the dot with more than 2 characters → `Use at most 2 decimal places, like 12.50.` and stop |
| 154–157 | zero-or-negative check | `if` (inside the Money in listener) | `amountCents <= 0` → `The amount must be more than $0.` and stop |
| 158 | `console.log(…)` | temporary line | Shows good amounts in the Console. Step 6 replaces it |
| 161 | `renderEnvelopes();` | function call | Builds the page once when it first loads |
| 163–165 | `createEnvelope(name)` | function | Returns a new envelope object: `{ id: "env-…", name: name, targetCents: null }` |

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
| 31 | `money-in-message` | `<p>` | Messages for the Money in form, like `Type an amount.` |
| 33 | — | `<script src="script.js">` | Loads your JavaScript, last thing inside `<body>` |

## Small fixes

None open.

(Dec 16: added the `;` on line 140; changed the 3 step-4 messages to `money-in-message`; fixed the missing `)` on line 20, and moved `amountCents` inside the Money in listener.)

### Worth knowing: `placeholder` vs `value`

You added `placeholder` to all 3 boxes (Dec 16). A placeholder is gray **hint** text shown only while the box is empty. It is **not** the box's `.value`: an empty box with a placeholder still gives `""`, so your empty checks still work.

### Worth knowing: code inside a listener vs. outside it

Code **outside** any function runs once, top to bottom, when the page loads. Code **inside** a listener's `{ }` runs later, each time the event happens. `amountCents` (line 140) must be inside the Money in listener, because it needs what was just typed, and `amountText` only exists in there.

### Worth knowing: why `createEnvelope` works even though it's at the bottom

Your add-envelope listener (line 129) uses `createEnvelope`, which is written below it (line 163). It still works because JavaScript reads every `function name() { }` declaration before it runs any code. That's called hoisting. It only applies to functions written with the `function` keyword, not to `const` variables.

### Worth knowing: `() => { }` vs `function () { }`

Your click listeners (lines 91 and 107) are arrow functions, `() => { }`. Your submit listeners (lines 122 and 136) use `function (event) { }`. For these listeners they work the same way; arrow functions are just a shorter way to write a function.

### Worth knowing: why `envelope.name` still works after `splice` (line 114)

`splice` on line 113 takes the envelope object out of the array, but the `envelope` variable still holds that object. So line 114 can still read its name.

---

## Next step (Chapter 3, step 5): `createMoneyIn(amountCents, description)`

A function that builds one new `"money in"` transaction object, with today's date filled in by itself. It works like your `createEnvelope`: it only **builds** the object and gives it back; it doesn't add it anywhere. Step 6 calls it from the Money in form and adds the result to `transactions`.

The object must have the same shape as your sample money-in transaction on line 8:

```js
8   { id: "t-1", type: "money in", amountCents: 474000, description: "paycheck", date: "2026-12-08" },
```

### New concept: today's date with `new Date()` and `toLocaleDateString("en-CA")`

`new Date()` gives you a **Date object** holding the current date and time, right now, on this device. To turn it into text like `"2026-12-16"`, use its method `toLocaleDateString`, which formats it the way a given country writes dates. It's a cousin of the `toLocaleString("en-US", …)` your `formatCents` uses for dollars. `"en-CA"` (English, Canada) writes dates year-month-day, the same format as your sample dates on lines 8–10.

| Code (run at 9:15 pm in Rochester, Dec 16) | Result |
|---|---|
| `new Date()` | `Wed Dec 16 2026 21:15:14 GMT-0500 (Eastern Standard Time)` |
| `new Date().toLocaleDateString("en-US")` | `"12/16/2026"` (US style, wrong format for your data) |
| `new Date().toLocaleDateString("en-CA")` | `"2026-12-16"` ✅ |
| `new Date().toISOString().slice(0, 10)` | `"2026-12-17"` ❌ tomorrow! |

That last row is a trap you'll see in lots of online examples: `toISOString` uses UTC (London time), and after 7 pm in Rochester it's already the next day in London. `toLocaleDateString` uses the phone's own time zone.

### Where

File `script.js`, at the very bottom, right after `createEnvelope`:

```js
163  function createEnvelope(name) {
164    return { id: "env-" + crypto.randomUUID(), name: name, targetCents: null };
165  };
```

Leave an empty line after line 165, then write the new function.

### What to write

1. **Create** a function called `createMoneyIn` with two parameters, `amountCents` and `description`.
2. Inside it, first line: **create** a `const` called `today`, set to `new Date().toLocaleDateString("en-CA")`.
3. Next line: **return** an object with these 5 properties, in this order:

| Property | Value | Like line 8's |
|---|---|---|
| `id` | `"t-" + crypto.randomUUID()` | `"t-1"` (same trick as `createEnvelope`, with `"t-"` instead of `"env-"`) |
| `type` | `"money in"` (always this exact text) | `"money in"` |
| `amountCents` | the `amountCents` parameter | `474000` |
| `description` | the `description` parameter | `"paycheck"` |
| `date` | `today` | `"2026-12-08"` |

**Look-alike:** in `amountCents: amountCents`, the left one is the **property name** (fixed text in the object), the right one is the **parameter** (the number passed in). Same as `name: name` in `createEnvelope`.

### Why there

- **Next to `createEnvelope`:** both build a new object for your data, so they sit together.
- **At the bottom is fine:** like `createEnvelope`, it's a `function` declaration, so JavaScript knows it before any code runs (hoisting).
- **When it runs:** for now, only when you call it from the Console. Writing it doesn't add anything to `transactions`.
- **`today` is inside the function:** so the date is read each time a transaction is created. If you created it outside, at the top of the file, every transaction would get the date the page was opened, even if the page stayed open past midnight.

### Checks

Reload the page, then in the Console:

| Do this | Expected |
|---|---|
| `createMoneyIn(1250, "paycheck")` | An object: `{id: "t-…", type: "money in", amountCents: 1250, description: "paycheck", date: "<today, e.g. 2026-12-17>"}` |
| Look at its `date` | Today's date in year-month-day form, matching your computer's calendar. Not tomorrow, not `12/…/2026` |
| `createMoneyIn(1250, "paycheck").id === createMoneyIn(1250, "paycheck").id` | `false` (every id is new) |
| `transactions.length` | Still `3`: the function only builds the object |
| Look at the page | Nothing changed. Available still **$4,190.00** |

**Gotcha:** if `date` looks like `"12/17/2026"`, the text inside `toLocaleDateString(…)` is `"en-US"`, not `"en-CA"`.

**Gotcha:** if `date` shows a whole sentence with the time in it, it's `new Date()` without `.toLocaleDateString("en-CA")`.

**Gotcha:** if `createMoneyIn(…)` gives `undefined`, the `return` is missing.

**Commit message suggestion:** `Add createMoneyIn to build money-in transactions`

---

## Coming up (rest of Chapter 3)

- **Step 6, log it:** in the Money in listener, replace the temporary `console.log` with: add `createMoneyIn(amountCents, descriptionText)` to `transactions`, rebuild the page (Available goes up), show `Added: $12.50` under the form, and empty both boxes
- **Step 7, save** everything to `localStorage` under the key `envelope-budget`
- **Step 8, load** it back when the page opens, so changes survive a reload
