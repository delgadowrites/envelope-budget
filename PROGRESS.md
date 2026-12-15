# Envelope Budget: Progress

Open this file first when you come back. It says what works, what each part of your code is, and exactly what to do next.

_Last updated: Sun Dec 13, 2026 (evening)_

---

## Where you are

- **Done:** Chapter 1 (envelopes and balances show on the page) and Chapter 2 through renaming and the **Delete button** (it shows; clicking it doesn't do anything yet).
- **Next:** make **Delete work on click** (details at the bottom).
- **roadmap.sh:** all 15 JavaScript Foundations lessons done, including Just Enough Browser JavaScript (the DOM, events).

## What works right now

Checked by running your code on Dec 13:

| You do | The page does |
|---|---|
| Open the page | Shows Available **$4,190.00** and 3 envelopes, each with a Rename button: `Rent $0.00 [Rename]`, `Food -$640.00 [Rename]`, `Travel $550.00 [Rename]` |
| Type `Pets`, click Add envelope | Adds `Pets $0.00 [Rename]`, empties the box, message: `Added: Pets` |
| Type `  Pets  ` (spaces around it) | Adds it as `Pets`, without the spaces |
| Click Add envelope with an empty box, or only spaces | Adds nothing, message: `Type a name for the envelope.` |
| Click Rename on Rent, type `Housing`, OK | The list shows `Housing $0.00 [Rename]` |
| Click Rename, then Cancel | Nothing changes |
| Click Rename, delete the text (or type only spaces), OK | Nothing changes |
| Click Rename, type `  Housing  `, OK | Renamed to `Housing`, without the spaces |
| Look at any envelope | `Rent $0.00 [Rename] [Delete]`. Clicking Delete does nothing yet |

New envelopes disappear when you reload the page. That's expected: saving comes in Chapter 3.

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
| 66–96 | `renderEnvelopes()` | function | Builds the page: shows Available, empties the list, then adds one `<li>` (with a working Rename button) per envelope |
| 68 | `list` | variable (inside `renderEnvelopes`) | The Envelope list, `<ul id="envelope-list">` |
| 70 | `envelope` | loop variable (inside `renderEnvelopes`) | The current envelope object on each pass of the loop |
| 71 | `item` | variable (inside the loop) | The new `<li>` for the current envelope |
| 72 | `balanceText` | variable (inside the loop) | The current envelope's balance as dollar text, e.g. `"$550.00"` |
| 74 | `renameButton` | variable (inside the loop) | The current envelope's Rename button, `<button class="rename-button">` |
| 78–89 | the click listener | arrow function connected to `renameButton` | Runs when that envelope's Rename button is clicked: asks for a name, stops on Cancel or a blank name, otherwise changes `envelope.name` and rebuilds the page |
| 79 | `typedName` | variable (inside the click listener) | What `prompt` returned: the typed text, or `null` if Cancel was clicked |
| 83 | `cleanName` | variable (inside the click listener) | `typedName` without spaces at the start and end |
| 90 | `deleteButton` | variable (inside the loop) | The current envelope's Delete button, `<button class="delete-button">` |
| 98 | `envForm` | variable | The form, `<form id="add-envelope-form">` |
| 99–110 | the submit listener | function connected to `envForm` | Runs each time the form is submitted (button click or Enter) |
| 101 | `inputValue` | variable (inside the submit listener) | The text typed in the box, with spaces at the start and end removed |
| 111 | `renderEnvelopes();` | function call | Builds the page once when it first loads |
| 113–115 | `createEnvelope(name)` | function | Returns a new envelope object: `{ id: "env-…", name: name, targetCents: null }` |

### Page elements (`index.html`)

| id / class | Element | What it's for |
|---|---|---|
| `envelopes-screen` | `<section>` | Holds everything on the Envelopes screen |
| `available-amount` | `<p>` | Available, in dollars. JavaScript fills it |
| `add-envelope-form` | `<form>` | The add-envelope form |
| `envelope-name-input` | `<input>` | The box where you type a new envelope's name |
| `envelope-message` | `<p>` | Messages like `Added: Pets` |
| `envelope-list` | `<ul>` | The envelope list. JavaScript fills it |
| class `rename-button` | `<button>` | One Rename button inside each envelope's `<li>`. JavaScript creates them |
| class `delete-button` | `<button>` | One Delete button inside each envelope's `<li>`. JavaScript creates them |

## Small fixes

Both fixed on Dec 12: `getMoneyIn` now uses `transaction.amountCents`, and the `<script>` tag is inside `<body>`.

### Worth knowing: why `createEnvelope` works even though it's at the bottom

Your submit listener (line 106) uses `createEnvelope`, which is written below it (line 113). It still works because JavaScript reads every `function name() { }` declaration before it runs any code. That's called hoisting. It only applies to functions written with the `function` keyword, not to `const` variables.

---

### Worth knowing: `() => { }` vs `function () { }`

Your click listener (line 78) is written as an arrow function, `() => { }`. Your submit listener (line 99) uses `function (event) { }`. For these listeners they work the same way; arrow functions are just a shorter way to write a function.

---

## Next step: Delete on click

Clicking an envelope's Delete button removes that envelope from `envelopes` and from the page, and shows a message.

### New concepts: `indexOf` and `splice`

- `indexOf` finds an item's position in an array. Positions start at `0`: the first item is position `0`.
- `splice(position, 1)` removes `1` item at that position. It changes the array itself.

| Code | Result |
|---|---|
| `const fruits = ["apple", "pear", "fig"];` | an array of 3 items |
| `fruits.indexOf("pear")` | `1` (`"apple"` is position `0`, `"pear"` is `1`) |
| `fruits.splice(1, 1);` | `fruits` is now `["apple", "fig"]` |

`indexOf` works with objects too: `envelopes.indexOf(envelope)` finds the position of that exact envelope object in your `envelopes` array.

**Where:** in `renderEnvelopes`, inside the `for` loop, between these two lines:

```js
    item.append(deleteButton);   // line 93
    list.append(item);           // line 94
```

**What to write:**

1. Connect a `"click"` listener to `deleteButton`, the same way as your Rename listener on line 78.
2. Inside the listener: create a `const` called `index`, set to `envelopes.indexOf(envelope)`. That's this envelope's position in the array.
3. Next line: `envelopes.splice(index, 1);` removes it from the array.
4. Next line: set the text of the Envelope message, `document.getElementById("envelope-message")`, to `"Deleted: " + envelope.name`.
5. Next line: call `renderEnvelopes();`. Removing it from the array doesn't change the page by itself; this builds the list again without it.

**Why the `1` in `splice(index, 1)`:** it means remove one item. Without it, `splice` removes everything from that position to the end of the array.

**Checks:**

| Do this | Expected |
|---|---|
| Add `Pets`, then click Delete on Pets | Pets disappears, and the message says `Deleted: Pets` |
| Console: `envelopes.length` | `3` (back to your 3 envelopes) |
| Click Delete on Rent | Rent disappears, and the message says `Deleted: Rent` |
| Click Delete on Travel | Travel disappears, but Available stays **$4,190.00**: the $550 moved into Travel is gone from view. Deleting an envelope that has transactions breaks the numbers, and that's what the last two steps of Chapter 2 prevent |
| Reload the page | All 3 envelopes are back. Expected: saving comes in Chapter 3 |

**Commit message suggestion:** `Delete an envelope when its Delete button is clicked`

---

## Coming up (Chapter 2, rest)

1. **`hasTransactions(targetEnvelopeId, transactions)`:** `true` if any transaction uses that envelope
2. **Protect envelopes with transactions:** Delete shows `Can't delete <name>: it has transactions.` instead of deleting

Then **Chapter 3:** logging money in from the page, and **saving to `localStorage`**, so changes survive a reload.
