# Envelope Budget: Progress

Open this file first when you come back. It says what works, what each part of your code is, and exactly what to do next.

_Last updated: Wed Dec 16, 2026 (evening)_

---

## Where you are

- **Done:** Chapter 1 (envelopes and balances show on the page) and **all of Chapter 2** (add, rename, delete envelopes; envelopes with transactions can't be deleted).
- **Chapter 3 so far:** steps 1–4 done. The **Money in form** shows, reads both boxes, turns the amount into cents, and rejects an empty amount, text, `0` and negatives with a message under the form (good amounts show in the Console only; nothing is logged yet).
- **Next:** Chapter 3, step 4b: **reject more than 2 decimal places** (details at the bottom).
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
| 136–154 | the Money in submit listener | function connected to `moneyInForm` | Runs each time the Money in form is submitted: stops the reload, reads both boxes, turns the amount into cents, rejects bad amounts, logs good ones to the Console (temporary, line 153) |
| 138 | `amountText` | variable (inside the Money in listener) | The text typed in the Amount box, spaces removed, e.g. `"12.50"` |
| 139 | `descriptionText` | variable (inside the Money in listener) | The text typed in the Description box, spaces removed |
| 140 | `amountCents` | variable (inside the Money in listener) | `dollarsToCents(amountText)`: the amount in cents, e.g. `1250` |
| 141–144 | empty check | `if` (inside the Money in listener) | `amountText === ""` → `Type an amount.` and stop |
| 145–148 | not-a-number check | `if` (inside the Money in listener) | `Number.isNaN(amountCents)` → `Type the amount as a number, like 12.50.` and stop |
| 149–152 | zero-or-negative check | `if` (inside the Money in listener) | `amountCents <= 0` → `The amount must be more than $0.` and stop |
| 153 | `console.log(…)` | temporary line | Shows good amounts in the Console. Step 5 replaces it |
| 156 | `renderEnvelopes();` | function call | Builds the page once when it first loads |
| 158–160 | `createEnvelope(name)` | function | Returns a new envelope object: `{ id: "env-…", name: name, targetCents: null }` |

### Page elements (`index.html`)

| Lines | id / class | Element | What it's for |
|---|---|---|---|
| 11–22 | `envelopes-screen` | `<section>` | Holds everything on the Envelopes screen |
| 12–13 | `available-amount` | `<p>` | Available, in dollars. JavaScript fills it |
| 14–18 | `add-envelope-form` | `<form>` | The add-envelope form |
| 16 | `envelope-name-input` | `<input>` | The box where you type a new envelope's name |
| 19 | `envelope-message` | `<p>` | Messages like `Added: Pets`, `Deleted: Pets`, `Can't delete Food: …` |
| 20–21 | `envelope-list` | `<ul>` | The envelope list. JavaScript fills it |
| — | class `rename-button` | `<button>` | One Rename button inside each envelope's `<li>`. JavaScript creates them |
| — | class `delete-button` | `<button>` | One Delete button inside each envelope's `<li>`. JavaScript creates them |
| 23–32 | `activity-screen` | `<section>` | Holds the Money in form. Later: the whole Activity screen |
| 24–30 | `money-in-form` | `<form>` | The Money in form |
| 26 | `money-in-amount` | `<input inputmode="decimal">` | The Amount box. Phones show a number pad |
| 28 | `money-in-description` | `<input>` | The Description box |
| 29 | — | `<button type="submit">` | `Add money` |
| 31 | `money-in-message` | `<p>` | Messages for the Money in form, like `Type an amount.` |
| 33 | — | `<script src="script.js">` | Loads your JavaScript, last thing inside `<body>` |

## Small fixes

None open.

(Dec 16: added the `;` on line 140; changed the 3 step-4 messages to `money-in-message`; fixed the missing `)` on line 20, and moved `amountCents` inside the Money in listener.)

### Worth knowing: code inside a listener vs. outside it

Code **outside** any function runs once, top to bottom, when the page loads. Code **inside** a listener's `{ }` runs later, each time the event happens. `amountCents` (line 140) must be inside the Money in listener, because it needs what was just typed, and `amountText` only exists in there.

### Worth knowing: why `createEnvelope` works even though it's at the bottom

Your add-envelope listener (line 129) uses `createEnvelope`, which is written below it (line 158). It still works because JavaScript reads every `function name() { }` declaration before it runs any code. That's called hoisting. It only applies to functions written with the `function` keyword, not to `const` variables.

### Worth knowing: `() => { }` vs `function () { }`

Your click listeners (lines 91 and 107) are arrow functions, `() => { }`. Your submit listeners (lines 122 and 136) use `function (event) { }`. For these listeners they work the same way; arrow functions are just a shorter way to write a function.

### Worth knowing: why `envelope.name` still works after `splice` (line 114)

`splice` on line 113 takes the envelope object out of the array, but the `envelope` variable still holds that object. So line 114 can still read its name.

---

## Next step (Chapter 3, step 4b): Reject more than 2 decimal places

An amount like `12.505` isn't a real dollar amount: cents only go to 2 decimal places. Right now `dollarsToCents("12.505")` quietly rounds it to `1251`, and `0.001` turns into `0` and gets the wrong message. This step rejects them with `Use at most 2 decimal places, like 12.50.`

### New concept: `split()`

`split` cuts a piece of text into an **array** of smaller pieces, wherever a separator appears. The separator itself is removed. `amountText.split(".")` cuts the amount at the dot: position `0` is the dollars, position `1` is everything after the dot. If there's no dot, you get an array with only one item, and there **is no** position `1`.

| Code | Result | `.length` of the array |
|---|---|---|
| `"12.505".split(".")` | `["12", "505"]` | `2` |
| `"12.50".split(".")` | `["12", "50"]` | `2` |
| `"12".split(".")` | `["12"]` | `1` (no dot, no position `1`) |
| `"12.".split(".")` | `["12", ""]` | `2` (position `1` is empty text) |
| `"12.505".split(".")[1]` | `"505"` | |
| `"12.505".split(".")[1].length` | `3` | (3 characters after the dot) |

Two different `.length`s show up here. On an **array** it counts items; on **text** it counts characters.

### Where

File `script.js`, in the Money in listener, between the not-a-number check and the zero-or-negative check:

```js
145    if (Number.isNaN(amountCents)) {
146      document.getElementById("money-in-message").textContent = "Type the amount as a number, like 12.50.";
147      return;
148    }
149    if (amountCents <= 0) {
```

### What to write

1. **Create** a `const` called `amountParts`, set to `amountText.split(".")`. That's the amount cut at the dot.
2. **Write** an `if` whose condition is `amountParts.length > 1 && amountParts[1].length > 2`. In words: "there is a part after the dot, **and** that part has more than 2 characters."
3. Inside it: **set** the text of `document.getElementById("money-in-message")` to `"Use at most 2 decimal places, like 12.50."`, then `return;`.

Use `amountText` (the typed text), not `amountCents`: by the time it's cents, the extra decimals have already been rounded away.

### Why there, and why this order

- **After the not-a-number check:** text like `abc.defg` should get the number message, not the decimals one. Check 2 catches it first.
- **Before the zero-or-negative check:** `0.001` becomes `0` cents. If the zero check came first, it would say `The amount must be more than $0.`, which is confusing for someone who typed more than zero. The decimals message is the real problem.
- **`amountParts.length > 1` comes first inside the condition:** `&&` stops as soon as its left side is `false`. With `12` (no dot), `amountParts.length > 1` is `false`, so JavaScript never looks at `amountParts[1]`, which doesn't exist. If the two sides were swapped, `12` would crash.

### Checks

Reload the page.

| Type in Amount, then click `Add money` | Message under the form | Console |
|---|---|---|
| `12.505` | `Use at most 2 decimal places, like 12.50.` | nothing new |
| `0.001` | `Use at most 2 decimal places, like 12.50.` | nothing new |
| `abc.defg` | `Type the amount as a number, like 12.50.` | nothing new |
| `12.50` | (old message stays) | `Amount: 1250 …` |
| `12.5` | (old message stays) | `Amount: 1250 …` |
| `12` | (old message stays) | `Amount: 1200 …` |
| `.5` | (old message stays) | `Amount: 50 …` |
| empty, `abc`, `0`, `-5` | Same messages as step 4 | nothing new |

**Gotcha:** if typing `12` (no dot) shows `Uncaught TypeError: Cannot read properties of undefined (reading 'length')` in the Console, the two sides of `&&` are swapped, or the `amountParts.length > 1` part is missing.

**Gotcha:** if `12.505` goes through as `Amount: 1251`, the condition uses `amountCents` instead of `amountText`, or the check is below the `console.log`.

**Commit message suggestion:** `Reject Money in amounts with more than 2 decimal places`

---

## Coming up (rest of Chapter 3)

- **Step 5, log it:** create a `"money in"` transaction (with today's date), add it to `transactions`, rebuild the page so Available goes up, and show `Added: $12.50` under the form
- **Step 6, save** everything to `localStorage` under the key `envelope-budget`
- **Step 7, load** it back when the page opens, so changes survive a reload
