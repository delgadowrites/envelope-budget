# Envelope Budget: Progress

Open this file first when you come back. It says what works, what each part of your code is, and exactly what to do next.

_Last updated: Mon Dec 14, 2026 (evening)_

---

## Where you are

- **Done:** Chapter 1 (envelopes and balances show on the page) and Chapter 2 through **Delete on click** (Add, empty-name check, Rename, Delete all work).
- **Next:** write **`hasTransactions(targetEnvelopeId, transactions)`** (details at the bottom).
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
| Click Delete on Rent | Rent disappears, message: `Deleted: Rent`. `envelopes.length` → `2` |
| Click Delete on Food (the middle one) | Only Food disappears; Rent and Travel stay |
| Click Delete on Travel | Travel disappears, but Available stays **$4,190.00**. Deleting an envelope that has transactions breaks the numbers; the next two steps prevent that |
| Rename after a delete | Still works |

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
| 66–102 | `renderEnvelopes()` | function | Builds the page: shows Available, empties the list, then adds one `<li>` (with working Rename and Delete buttons) per envelope |
| 68 | `list` | variable (inside `renderEnvelopes`) | The Envelope list, `<ul id="envelope-list">` |
| 70 | `envelope` | loop variable (inside `renderEnvelopes`) | The current envelope object on each pass of the loop |
| 71 | `item` | variable (inside the loop) | The new `<li>` for the current envelope |
| 72 | `balanceText` | variable (inside the loop) | The current envelope's balance as dollar text, e.g. `"$550.00"` |
| 74 | `renameButton` | variable (inside the loop) | The current envelope's Rename button, `<button class="rename-button">` |
| 78–89 | the Rename click listener | arrow function connected to `renameButton` | Asks for a name, stops on Cancel or a blank name, otherwise changes `envelope.name` and rebuilds the page |
| 79 | `typedName` | variable (inside the Rename listener) | What `prompt` returned: the typed text, or `null` if Cancel was clicked |
| 83 | `cleanName` | variable (inside the Rename listener) | `typedName` without spaces at the start and end |
| 90 | `deleteButton` | variable (inside the loop) | The current envelope's Delete button, `<button class="delete-button">` |
| 94–99 | the Delete click listener | arrow function connected to `deleteButton` | Finds this envelope's position, removes it from `envelopes`, shows `Deleted: <name>`, rebuilds the page |
| 95 | `index` | variable (inside the Delete listener) | This envelope's position in `envelopes`, from `indexOf` |
| 104 | `envForm` | variable | The form, `<form id="add-envelope-form">` |
| 105–116 | the submit listener | function connected to `envForm` | Runs each time the form is submitted (button click or Enter) |
| 107 | `inputValue` | variable (inside the submit listener) | The text typed in the box, with spaces at the start and end removed |
| 117 | `renderEnvelopes();` | function call | Builds the page once when it first loads |
| 119–121 | `createEnvelope(name)` | function | Returns a new envelope object: `{ id: "env-…", name: name, targetCents: null }` |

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

None open. (Dec 12: `getMoneyIn` now uses `transaction.amountCents`, and the `<script>` tag is inside `<body>`.)

### Worth knowing: why `createEnvelope` works even though it's at the bottom

Your submit listener (line 112) uses `createEnvelope`, which is written below it (line 119). It still works because JavaScript reads every `function name() { }` declaration before it runs any code. That's called hoisting. It only applies to functions written with the `function` keyword, not to `const` variables.

### Worth knowing: `() => { }` vs `function () { }`

Your click listeners (lines 78 and 94) are arrow functions, `() => { }`. Your submit listener (line 105) uses `function (event) { }`. For these listeners they work the same way; arrow functions are just a shorter way to write a function.

### Worth knowing: why `envelope.name` still works after `splice` (line 97)

`splice` on line 96 takes the envelope object out of the array, but the `envelope` variable still holds that object. So line 97 can still read its name.

---

## Next step: `hasTransactions(targetEnvelopeId, transactions)`

A function that answers one yes/no question: **does any transaction use this envelope?** It gives back `true` or `false`. The step after this one uses it to block deleting envelopes that have transactions.

### New concept: `return` inside a loop stops the whole function

You already use `return` at the end of a function to give back a result. A `return` **inside** a `for` loop does the same thing, but earlier: the moment it runs, the loop stops and the function ends. No more transactions get checked. That's what you want here: as soon as you find one transaction that uses the envelope, the answer is `true` and there's nothing left to check. If the loop goes through every transaction without finding one, the code after the loop runs, and that's where the answer is `false`.

| Code | Called with | Result |
|---|---|---|
| `function hasPear(fruits) {`<br>`  for (let fruit of fruits) {`<br>`    if (fruit === "pear") {`<br>`      return true;`<br>`    }`<br>`  }`<br>`  return false;`<br>`}` | `hasPear(["apple", "pear", "fig"])` | `true`: stops at `"pear"` and never looks at `"fig"` |
| (same) | `hasPear(["apple", "fig"])` | `false`: the loop finishes, then `return false;` runs |

### Which fields point to an envelope

Your transactions (lines 8–10) store envelope ids in **three** different fields, depending on the type:

```js
8   { id: "t-1", type: "money in", amountCents: 474000, ... },                                   // no envelope
9   { id: "t-2", type: "move", ..., fromEnvelopeId: null, toEnvelopeId: "env-travel" },           // toEnvelopeId, fromEnvelopeId
10  { id: "t-3", type: "purchase", ..., envelopeId: "env-food" }                                 // envelopeId
```

So a transaction uses the envelope if **any one** of these is true: its `envelopeId`, its `toEnvelopeId` or its `fromEnvelopeId` equals `targetEnvelopeId`. "Any one of these" is `||` (OR). It's the partner of the `&&` (AND) you used in `getEnvelopeBalance`: `&&` needs **both** sides true, `||` needs **at least one**.

### Where

File `script.js`, between the end of `getEnvelopeBalance` and the start of `renderEnvelopes`:

```js
63    return balance;
64  }
65
66  function renderEnvelopes() {
```

Put it on the empty line 65, with an empty line above and below it.

### What to write

1. **Create** a function called `hasTransactions` with two parameters, `targetEnvelopeId` and `transactions`, the same as `getEnvelopeBalance` on line 49.
2. Inside it, **write** a `for...of` loop over `transactions`, with `transaction` as the loop variable, the same as line 51.
3. Inside the loop, **write** an `if` whose condition checks the three fields with `||`: `transaction.envelopeId === targetEnvelopeId`, `transaction.toEnvelopeId === targetEnvelopeId`, `transaction.fromEnvelopeId === targetEnvelopeId`.
4. Inside the `if`, **write** `return true;`.
5. **After** the loop's closing `}`, still inside the function, **write** `return false;`.

No `else` is needed. If a transaction doesn't match, no code is needed: the loop moves on to the next one by itself.

### Why there

- **Next to `getEnvelopeBalance`:** it's the same kind of function (an envelope id plus the transactions list in, an answer out), so it goes with the other calculation functions, above `renderEnvelopes`.
- **When it runs:** right now, never by itself. Nothing calls it yet, so the page doesn't change. You test it from the Console. The next step calls it from the Delete listener.
- **`return false;` must be after the loop, not inside it:** if it's inside the loop, the function stops on the very first transaction, before checking the rest.

### Checks

Open the page fresh (reload), then type these in the Console:

| Do this | Expected |
|---|---|
| `hasTransactions("env-food", transactions)` | `true` (the groceries purchase, line 10) |
| `hasTransactions("env-travel", transactions)` | `true` (the move into Travel, line 9) |
| `hasTransactions("env-rent", transactions)` | `false` |
| Add `Pets` on the page, then `hasTransactions(envelopes[3].id, transactions)` | `false` |
| Look at the page | Nothing changed. Delete still deletes anything; that's the next step |

**Gotcha:** if `hasTransactions("env-food", transactions)` gives `false`, `return false;` is probably inside the loop: the function stops after the first transaction (the paycheck, which has no envelope). Move it below the loop's closing `}`.

**Commit message suggestion:** `Add hasTransactions to check whether an envelope is used`

---

## Coming up

1. **Protect envelopes with transactions (last step of Chapter 2):** Delete shows `Can't delete <name>: it has transactions.` instead of deleting
2. **Chapter 3:** logging money in from the page, and **saving to `localStorage`**, so changes survive a reload
