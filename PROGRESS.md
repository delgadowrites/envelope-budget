# Envelope Budget: Progress

Open this file first when you come back. It says what works, what each part of your code is, and exactly what to do next.

_Last updated: Mon Dec 14, 2026 (evening)_

---

## Where you are

- **Done:** Chapter 1 (envelopes and balances show on the page) and Chapter 2 through **`hasTransactions`** (Add, empty-name check, Rename, Delete, and the yes/no check for transactions all work).
- **Next:** the last step of Chapter 2, **protect envelopes with transactions** (details at the bottom).
- **roadmap.sh:** all 15 JavaScript Foundations lessons done, including Just Enough Browser JavaScript (the DOM, events).

## What works right now

Checked by running your code on Dec 14:

| You do | The page does |
|---|---|
| Open the page | Shows Available **$4,190.00** and 3 envelopes, each with Rename and Delete buttons: `Rent $0.00 [Rename] [Delete]`, `Food -$640.00 …`, `Travel $550.00 …` |
| Type `Pets`, click Add envelope | Adds `Pets $0.00 [Rename] [Delete]`, empties the box, message: `Added: Pets` |
| Type `  Pets  ` (spaces around it) | Adds it as `Pets`, without the spaces |
| Click Add envelope with an empty box, or only spaces | Adds nothing, message: `Type a name for the envelope.` |
| Click Rename on Rent, type `Housing`, OK | The list shows `Housing $0.00 [Rename] [Delete]` |
| Click Rename, then Cancel, or leave it blank | Nothing changes |
| Click Rename, type `  Housing  `, OK | Renamed to `Housing`, without the spaces |
| Add Pets, click Delete on Pets | Pets disappears, message: `Deleted: Pets`. Console `envelopes.length` → `3` |
| Click Delete on Rent | Rent disappears, message: `Deleted: Rent` |
| Click Delete on Food (the middle one) | Only Food disappears; Rent and Travel stay |
| Click Delete on Travel | Travel disappears, but Available stays **$4,190.00**. Deleting an envelope that has transactions breaks the numbers; the next step prevents that |
| Console: `hasTransactions("env-food", transactions)` | `true` |
| Console: `hasTransactions("env-travel", transactions)` | `true` |
| Console: `hasTransactions("env-rent", transactions)` | `false` |
| Add Pets, Console: `hasTransactions(envelopes[3].id, transactions)` | `false` |

New envelopes and deletes are undone when you reload the page. That's expected: saving comes in Chapter 3.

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
| 65–72 | `hasTransactions(targetEnvelopeId, transactions)` | function | `true` as soon as one transaction's `envelopeId`, `toEnvelopeId` or `fromEnvelopeId` matches; `false` if none do |
| 73–109 | `renderEnvelopes()` | function | Builds the page: shows Available, empties the list, then adds one `<li>` (with working Rename and Delete buttons) per envelope |
| 75 | `list` | variable (inside `renderEnvelopes`) | The Envelope list, `<ul id="envelope-list">` |
| 77 | `envelope` | loop variable (inside `renderEnvelopes`) | The current envelope object on each pass of the loop |
| 78 | `item` | variable (inside the loop) | The new `<li>` for the current envelope |
| 79 | `balanceText` | variable (inside the loop) | The current envelope's balance as dollar text, e.g. `"$550.00"` |
| 81 | `renameButton` | variable (inside the loop) | The current envelope's Rename button, `<button class="rename-button">` |
| 85–96 | the Rename click listener | arrow function connected to `renameButton` | Asks for a name, stops on Cancel or a blank name, otherwise changes `envelope.name` and rebuilds the page |
| 86 | `typedName` | variable (inside the Rename listener) | What `prompt` returned: the typed text, or `null` if Cancel was clicked |
| 90 | `cleanName` | variable (inside the Rename listener) | `typedName` without spaces at the start and end |
| 97 | `deleteButton` | variable (inside the loop) | The current envelope's Delete button, `<button class="delete-button">` |
| 101–106 | the Delete click listener | arrow function connected to `deleteButton` | Finds this envelope's position, removes it from `envelopes`, shows `Deleted: <name>`, rebuilds the page |
| 102 | `index` | variable (inside the Delete listener) | This envelope's position in `envelopes`, from `indexOf` |
| 111 | `envForm` | variable | The form, `<form id="add-envelope-form">` |
| 112–123 | the submit listener | function connected to `envForm` | Runs each time the form is submitted (button click or Enter) |
| 114 | `inputValue` | variable (inside the submit listener) | The text typed in the box, with spaces at the start and end removed |
| 124 | `renderEnvelopes();` | function call | Builds the page once when it first loads |
| 126–128 | `createEnvelope(name)` | function | Returns a new envelope object: `{ id: "env-…", name: name, targetCents: null }` |

### Page elements (`index.html`)

| id / class | Element | What it's for |
|---|---|---|
| `envelopes-screen` | `<section>` | Holds everything on the Envelopes screen |
| `available-amount` | `<p>` | Available, in dollars. JavaScript fills it |
| `add-envelope-form` | `<form>` | The add-envelope form |
| `envelope-name-input` | `<input>` | The box where you type a new envelope's name |
| `envelope-message` | `<p>` | Messages like `Added: Pets`, `Deleted: Pets` |
| `envelope-list` | `<ul>` | The envelope list. JavaScript fills it |
| class `rename-button` | `<button>` | One Rename button inside each envelope's `<li>`. JavaScript creates them |
| class `delete-button` | `<button>` | One Delete button inside each envelope's `<li>`. JavaScript creates them |

## Small fixes

- **Optional, looks only:** `hasTransactions` (lines 65–72) has no empty line above or below it, so it runs straight into `getEnvelopeBalance` and `renderEnvelopes`. Adding an empty line on each side makes the functions easier to tell apart. If you add them, every line number below 64 in this map moves down by 1 or 2; the steps quote the code, so you can still find your place.

### Worth knowing: why `createEnvelope` works even though it's at the bottom

Your submit listener (line 119) uses `createEnvelope`, which is written below it (line 126). It still works because JavaScript reads every `function name() { }` declaration before it runs any code. That's called hoisting. It only applies to functions written with the `function` keyword, not to `const` variables.

### Worth knowing: `() => { }` vs `function () { }`

Your click listeners (lines 85 and 101) are arrow functions, `() => { }`. Your submit listener (line 112) uses `function (event) { }`. For these listeners they work the same way; arrow functions are just a shorter way to write a function.

### Worth knowing: why `envelope.name` still works after `splice` (line 104)

`splice` on line 103 takes the envelope object out of the array, but the `envelope` variable still holds that object. So line 104 can still read its name.

---

## Next step: Protect envelopes with transactions

Clicking Delete on an envelope that has transactions doesn't delete it. Instead the message says `Can't delete Food: it has transactions.` (with that envelope's name). Envelopes with no transactions still delete as before. This keeps Available and the balances correct.

### New concept: a function that gives back `true` / `false` can be the `if` condition by itself

An `if` runs its code when its condition is `true`. Your conditions so far compare things, like `typedName === null`. But `hasTransactions(...)` already gives back `true` or `false`, so you can put the call itself between the parentheses, with no `=== true` needed. The function runs first, and its answer decides whether the `if` code runs.

| Code | `hasTransactions` gives back | The `if` code |
|---|---|---|
| `if (hasTransactions("env-food", transactions)) { … }` | `true` | runs |
| `if (hasTransactions("env-rent", transactions)) { … }` | `false` | is skipped |

### Where

File `script.js`, the Delete click listener, at its very top: between these two lines.

```js
101    deleteButton.addEventListener("click", () => {
102      const index = envelopes.indexOf(envelope);
```

### What to write

1. **Write** an `if` whose condition is a call to `hasTransactions`. Pass it `envelope.id` (this envelope's id) and `transactions`.
2. Inside the `if`, **set** the text of `document.getElementById("envelope-message")` to `"Can't delete " + envelope.name + ": it has transactions."`
3. On the next line, still inside the `if`, **write** `return;`. It stops the listener there, so lines 102–105 (find, remove, `Deleted:` message, rebuild) never run for this click.

No `else` is needed: if the envelope has no transactions, the `if` is skipped and your existing lines 102–105 delete it as before. No `renderEnvelopes();` is needed inside the `if` either: nothing in `envelopes` changed, so the list is already right.

### Why there

- **Before line 102, not after:** the check has to happen before `splice` on line 103. If it comes after, the envelope is already gone from the array by the time you check.
- **`envelope.id`, not `envelope.name`:** transactions point to envelopes by id (`"env-food"`), and an id never changes when you rename. So a renamed Food is still protected.
- **When it runs:** only when that envelope's Delete button is clicked, every time it's clicked.

### Checks

Reload the page first.

| Do this | Expected |
|---|---|
| Click Delete on Food | Food stays. Message: `Can't delete Food: it has transactions.` |
| Console: `envelopes.length` | `3` |
| Click Delete on Travel | Travel stays. Message: `Can't delete Travel: it has transactions.` |
| Click Delete on Rent | Rent disappears. Message: `Deleted: Rent` |
| Add `Pets`, click Delete on Pets | Pets disappears. Message: `Deleted: Pets` |
| Reload, Rename Food to `Groceries`, click Delete on it | It stays. Message: `Can't delete Groceries: it has transactions.` |
| Look at Available after all of this | Still **$4,190.00** |

**Gotcha:** if the page goes blank, or nothing works, and the Console shows `SyntaxError`, check the message text. `Can't` has an apostrophe. Inside double quotes `"Can't delete "` it's fine; inside single quotes `'Can't delete '` the apostrophe ends the text early.

**Gotcha:** if Food still disappears but the message says `Can't delete Food…`, the `return;` is missing or sits outside the `if`'s `}`.

**Commit message suggestion:** `Block deleting envelopes that have transactions`

This finishes **Chapter 2**.

---

## Coming up: Chapter 3

Logging money in from the page, calculating Available from it, and **saving to `localStorage`**, so changes survive a reload.
