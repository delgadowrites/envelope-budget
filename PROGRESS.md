# Envelope Budget: Progress

Open this file first when you come back. It says what works, what each part of your code is, and exactly what to do next.

_Last updated: Wed Dec 16, 2026 (evening)_

---

## Where you are

- **Done:** Chapter 1 (envelopes and balances show on the page) and **all of Chapter 2** (add, rename, delete envelopes; envelopes with transactions can't be deleted).
- **Chapter 3 so far:** steps 1–2 done. The **Money in form** shows, and submitting it reads both boxes (shown in the Console only; nothing is logged yet).
- **Now:** Chapter 3, step 3: **dollars → cents**, half done. `dollarsToCents` is written (lines 19–21) but has two fixes to make first (see **Small fixes**).
- **roadmap.sh:** all 15 JavaScript Foundations lessons done, including Just Enough Browser JavaScript (the DOM, events).

## What works right now

Checked by running your code on Dec 15:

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
| Type `12.50` and `paycheck`, click `Add money` (or press Enter) | No reload. Console: `Amount: 12.50 Description: paycheck` |
| Type `  12.50  ` with spaces around it, submit | Console shows `12.50` without the spaces |
| Submit with both boxes empty | Console: `Amount:  Description: `. Available stays **$4,190.00** |

New envelopes, renames and deletes are undone when you reload the page. That's expected: saving comes later in Chapter 3.

## Map of your code (`script.js`)

| Lines | Name | What it is | What it does |
|---|---|---|---|
| 1–5 | `envelopes` | array of envelope objects | Your sample envelopes. Each has `id`, `name`, `targetCents` |
| 7–11 | `transactions` | array of transaction objects | Your sample money in, moves and purchases |
| 13–17 | `formatCents(cents)` | function | Turns cents into dollar text: `1250` → `"$12.50"` |
| 19–25 | `getTotalCents(transactions)` | function (practice) | Adds up every `amountCents`. The app doesn't use it |
| 27–35 | `getMoneyIn(transactions)` | function (practice) | Adds up only `"money in"`. The app doesn't use it |
| 37–47 | `getAvailable(transactions)` | function | Money in − money moved out of Available |
| 49–64 | `getEnvelopeBalance(targetEnvelopeId, transactions)` | function | One envelope's balance: moved in − moved out − spent |
| 66–73 | `hasTransactions(targetEnvelopeId, transactions)` | function | `true` as soon as one transaction's `envelopeId`, `toEnvelopeId` or `fromEnvelopeId` matches; `false` if none do |
| 75–115 | `renderEnvelopes()` | function | Builds the page: shows Available, empties the list, then adds one `<li>` (with working Rename and Delete buttons) per envelope |
| 77 | `list` | variable (inside `renderEnvelopes`) | The Envelope list, `<ul id="envelope-list">` |
| 79 | `envelope` | loop variable (inside `renderEnvelopes`) | The current envelope object on each pass of the loop |
| 80 | `item` | variable (inside the loop) | The new `<li>` for the current envelope |
| 81 | `balanceText` | variable (inside the loop) | The current envelope's balance as dollar text, e.g. `"$550.00"` |
| 83 | `renameButton` | variable (inside the loop) | The current envelope's Rename button, `<button class="rename-button">` |
| 87–98 | the Rename click listener | arrow function connected to `renameButton` | Asks for a name, stops on Cancel or a blank name, otherwise changes `envelope.name` and rebuilds the page |
| 88 | `typedName` | variable (inside the Rename listener) | What `prompt` returned: the typed text, or `null` if Cancel was clicked |
| 92 | `cleanName` | variable (inside the Rename listener) | `typedName` without spaces at the start and end |
| 99 | `deleteButton` | variable (inside the loop) | The current envelope's Delete button, `<button class="delete-button">` |
| 103–112 | the Delete click listener | arrow function connected to `deleteButton` | Stops with `Can't delete <name>: it has transactions.` if the envelope is used; otherwise removes it, shows `Deleted: <name>`, rebuilds the page |
| 104–107 | the protection `if` | inside the Delete listener | Calls `hasTransactions(envelope.id, transactions)`; if `true`, shows the message and `return`s |
| 108 | `index` | variable (inside the Delete listener) | This envelope's position in `envelopes`, from `indexOf` |
| 117 | `envForm` | variable | The form, `<form id="add-envelope-form">` |
| 118–129 | the submit listener | function connected to `envForm` | Runs each time the form is submitted (button click or Enter) |
| 120 | `inputValue` | variable (inside the submit listener) | The text typed in the box, with spaces at the start and end removed |
| 130 | `moneyInForm` | variable | The Money in form, `<form id="money-in-form">` |
| 131–136 | the Money in submit listener | function connected to `moneyInForm` | Runs each time the Money in form is submitted: stops the reload, reads both boxes, logs them to the Console (temporary, line 135) |
| 133 | `amountText` | variable (inside the Money in listener) | The text typed in the Amount box, spaces at the start and end removed, e.g. `"12.50"` |
| 134 | `descriptionText` | variable (inside the Money in listener) | The text typed in the Description box, spaces removed |
| 137 | `renderEnvelopes();` | function call | Builds the page once when it first loads |
| 139–141 | `createEnvelope(name)` | function | Returns a new envelope object: `{ id: "env-…", name: name, targetCents: null }` |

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
| 31 | `money-in-message` | `<p>` | Messages for the Money in form. Empty for now |
| 33 | — | `<script src="script.js">` | Loads your JavaScript, last thing inside `<body>` |

## Small fixes

**Two fixes open (Dec 16), both in step 3.** Right now the page shows no envelopes, because the script stops at the first error.

| # | Line | What's wrong | Symptom | Fix |
|---|---|---|---|---|
| 1 | 20 | `Math.round(` is never closed. `Math.round(Number(dollarsText) * 100;` has 2 `(` but 1 `)` | Console on page load: `Uncaught SyntaxError: missing ) after argument list`. Nothing runs, the envelope list is empty | Add `)` right after `100`, before the `;` |
| 2 | 135 | `const amountCents = dollarsToCents(amountText)` is **outside** the listener, above line 136. It runs once when the page loads, before anyone typed anything, and `amountText` doesn't exist there: it's only created inside the listener (line 139) | After fix 1: `Uncaught ReferenceError: amountText is not defined` on page load. The envelope list is still empty | Move the line **inside** the listener, between line 140 (`const descriptionText …`) and line 141 (`console.log(…)`) |

(Dec 14: empty lines added around `hasTransactions`.)

### Worth knowing: why `createEnvelope` works even though it's at the bottom

Your submit listener (line 125) uses `createEnvelope`, which is written below it (line 139). It still works because JavaScript reads every `function name() { }` declaration before it runs any code. That's called hoisting. It only applies to functions written with the `function` keyword, not to `const` variables.

### Worth knowing: `() => { }` vs `function () { }`

Your click listeners (lines 87 and 103) are arrow functions, `() => { }`. Your submit listeners (lines 118 and 131) use `function (event) { }`. For these listeners they work the same way; arrow functions are just a shorter way to write a function.

### Worth knowing: why `envelope.name` still works after `splice` (line 110)

`splice` on line 109 takes the envelope object out of the array, but the `envelope` variable still holds that object. So line 110 can still read its name.

---


## Next step (Chapter 3, step 3): Dollars → cents

Write a function that turns the dollar text from the Amount box into whole cents: `"12.50"` → `1250`. Your app stores every amount as cents (whole numbers), because adding dollar decimals in JavaScript gives answers like `0.30000000000000004`. This new function is the opposite of your `formatCents` (cents → dollar text).

### New concept: text → number → cents, with `Number()` and `Math.round()`

`.value` always gives back **text**, even when it looks like a number. `"12.50"` is text. Some math signs turn text into a number by themselves, but `+` doesn't: `"12.50" + 1` gives `"12.501"` (it glues the text together). So you convert first, on purpose. `Number(text)` turns text into a real number. Then `* 100` turns dollars into cents. But multiplying decimals has the same tiny-error problem your spec mentions, so the last piece, `Math.round()`, rounds to the nearest whole number and removes the error.

| Code | Result | Why |
|---|---|---|
| `Number("12.50")` | `12.5` | text → number |
| `Number("19.99") * 100` | `1998.9999999999998` | the tiny decimal error |
| `Math.round(Number("19.99") * 100)` | `1999` | rounded to whole cents |
| `Math.round(Number("0.29") * 100)` | `29` | without `Math.round` it's `28.999999999999996` |
| `Number("abc")` | `NaN` | "Not a Number": the text can't be read as a number |
| `Number("")` | `0` | surprising: empty text becomes `0` |

`NaN` and the empty-text `0` are why step 4 adds input checks. This step only converts.

### Where

File `script.js`, right below your `formatCents` function, between these lines:

```js
17  };
18
19  function getTotalCents(transactions) {
```

Put the new function after line 18, with an empty line above and below it.

Then, a second change in your Money in submit listener. **Line numbers after change 1** (the new function adds 4 lines, so the listener moves down from 131–136 to 137–142):

```js
139    const amountText = document.getElementById("money-in-amount").value.trim();
140    const descriptionText = document.getElementById("money-in-description").value.trim();
141    console.log("Amount:", amountText, "Description:", descriptionText); //temp line to be replaced
```

### What to write

1. **Create** a function called `dollarsToCents` with one parameter, `dollarsText`.
2. Inside it, **return** `Math.round(Number(dollarsText) * 100)`. That one line is the whole function, like `createEnvelope` is one `return` line.
3. In the Money in listener, between lines 140 and 141, **inside** the listener's `{ }`, **create** a `const` called `amountCents`, set to `dollarsToCents(amountText)`. You pass it the text from line 139, and get back cents. It must be inside the listener, because `amountText` only exists in there, and only after someone submits.
4. **Change** line 141 so it logs `amountCents` instead of `amountText`: `console.log("Amount:", amountCents, "Description:", descriptionText);`

### Why there

- **Next to `formatCents`:** they're a pair (dollars → cents, cents → dollars), so they sit together near the top.
- **When `dollarsToCents` runs:** never by itself. It runs each time your Money in listener (line 131) calls it on the new line, which is each time you submit the Money in form. Writing the function only teaches JavaScript what it does.
- **Inside `Math.round(...)`, the order is inside-out:** `Number(dollarsText)` runs first, then `* 100`, then `Math.round` rounds the result.

### Checks

Reload the page and open the Console.

| Do this | Expected |
|---|---|
| Console: `dollarsToCents("12.50")` | `1250` |
| Console: `dollarsToCents("19.99")` | `1999` |
| Console: `dollarsToCents("0.29")` | `29` |
| Console: `dollarsToCents("100")` | `10000` |
| Console: `formatCents(dollarsToCents("19.99"))` | `"$19.99"` (there and back) |
| Type `12.50` and `paycheck` in the form, click `Add money` | Console: `Amount: 1250 Description: paycheck` |
| Type `abc` in Amount, submit | Console: `Amount: NaN Description: …`. Expected: step 4 rejects this |
| Leave Amount empty, submit | Console: `Amount: 0 Description: …`. Expected: step 4 rejects this too |
| Look at Available | Still **$4,190.00** |

**Gotcha:** if `dollarsToCents("19.99")` gives `1998.9999999999998`, `Math.round` is missing or only wraps `Number(dollarsText)` instead of the whole `Number(dollarsText) * 100`.

**Gotcha:** if the Console shows `Uncaught ReferenceError: amountCents is not defined` when you submit, step 3's line is missing or placed below the `console.log` line. A `const` has to be created before a line uses it.

**Commit message suggestion:** `Convert the Money in amount to cents`

---

## Coming up (rest of Chapter 3)

- **Step 4, input checks:** reject an empty amount, `0`, a negative number, text, or more than 2 decimal places, with a plain message in `money-in-message`
- **Step 5, log it:** create a `"money in"` transaction (with today's date), add it to `transactions`, rebuild the page so Available goes up
- **Step 6, save** everything to `localStorage` under the key `envelope-budget`
- **Step 7, load** it back when the page opens, so changes survive a reload
