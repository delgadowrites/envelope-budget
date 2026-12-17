# Envelope Budget: Progress

Open this file first when you come back. It says what works, what each part of your code is, and exactly what to do next.

_Last updated: Wed Dec 16, 2026 (evening)_

---

## Where you are

- **Done:** Chapter 1 (envelopes and balances show on the page) and **all of Chapter 2** (add, rename, delete envelopes; envelopes with transactions can't be deleted).
- **Chapter 3 so far:** steps 1–3 done. The **Money in form** shows, submitting it reads both boxes, and the amount is turned into cents (shown in the Console only; nothing is logged yet).
- **Now:** Chapter 3, step 4: **reject an empty amount, text, `0` and negative numbers**. The checks work (lines 141–152), but their messages show in the wrong place: one fix open (see **Small fixes**). Step 4 is written out at the bottom.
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
| Type `abc` in Amount, submit | Console: `Amount: NaN …` (step 4 rejects this) |
| Leave Amount empty, submit | Console: `Amount: 0 …` (step 4 rejects this) |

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
| 136–142 | the Money in submit listener | function connected to `moneyInForm` | Runs each time the Money in form is submitted: stops the reload, reads both boxes, turns the amount into cents, logs them to the Console (temporary, line 141) |
| 138 | `amountText` | variable (inside the Money in listener) | The text typed in the Amount box, spaces removed, e.g. `"12.50"` |
| 139 | `descriptionText` | variable (inside the Money in listener) | The text typed in the Description box, spaces removed |
| 140 | `amountCents` | variable (inside the Money in listener) | `dollarsToCents(amountText)`: the amount in cents, e.g. `1250` |
| 144 | `renderEnvelopes();` | function call | Builds the page once when it first loads |
| 146–148 | `createEnvelope(name)` | function | Returns a new envelope object: `{ id: "env-…", name: name, targetCents: null }` |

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
| 31 | `money-in-message` | `<p>` | Messages for the Money in form. Empty for now; step 4 fills it |
| 33 | — | `<script src="script.js">` | Loads your JavaScript, last thing inside `<body>` |

## Small fixes

- **Open (Dec 16), step 4:** lines 142, 146 and 150 set the text of `document.getElementById("envelope-message")`. That's the Envelopes section's message, above the envelope list. The checks themselves are right, but their messages show up there instead of under the Money in form. **Fix:** on those 3 lines, change `"envelope-message"` to `"money-in-message"`.

(Dec 16: added the `;` on line 140; fixed the missing `)` on line 20, and moved `amountCents` inside the Money in listener.)

### Worth knowing: code inside a listener vs. outside it

Code **outside** any function runs once, top to bottom, when the page loads. Code **inside** a listener's `{ }` runs later, each time the event happens. `amountCents` (line 140) must be inside the Money in listener, because it needs what was just typed, and `amountText` only exists in there.

### Worth knowing: why `createEnvelope` works even though it's at the bottom

Your add-envelope listener (line 129) uses `createEnvelope`, which is written below it (line 146). It still works because JavaScript reads every `function name() { }` declaration before it runs any code. That's called hoisting. It only applies to functions written with the `function` keyword, not to `const` variables.

### Worth knowing: `() => { }` vs `function () { }`

Your click listeners (lines 91 and 107) are arrow functions, `() => { }`. Your submit listeners (lines 122 and 136) use `function (event) { }`. For these listeners they work the same way; arrow functions are just a shorter way to write a function.

### Worth knowing: why `envelope.name` still works after `splice` (line 114)

`splice` on line 113 takes the envelope object out of the array, but the `envelope` variable still holds that object. So line 114 can still read its name.

---

## Next step (Chapter 3, step 4): Reject an empty amount, text, `0` and negative numbers

When the Amount is empty, isn't a number, or isn't more than $0, the Money in form stops and shows a plain message under the form, in `money-in-message`. This keeps bad amounts out of your transactions before step 5 starts adding them. More than 2 decimal places gets its own step after this one.

### New concept: `Number.isNaN()`

`NaN` ("Not a Number") is what you get when text can't be read as a number: `dollarsToCents("abc")` gives `NaN`. You'd expect to check it with `amountCents === NaN`, but **that's always `false`**: `NaN` is the one value in JavaScript that isn't equal to anything, not even itself. So JavaScript has a method made for this question, `Number.isNaN(value)`. It gives back `true` if the value is `NaN`, `false` otherwise.

| Code | Result |
|---|---|
| `NaN === NaN` | `false` (the surprise) |
| `Number.isNaN(dollarsToCents("abc"))` | `true` |
| `Number.isNaN(dollarsToCents("12abc"))` | `true` |
| `Number.isNaN(dollarsToCents("12.50"))` | `false` |

Like `hasTransactions`, it gives back `true` or `false`, so the call can be the whole `if` condition.

### Where

File `script.js`, in the Money in submit listener, between these two lines:

```js
140    const amountCents = dollarsToCents(amountText)
141    console.log("Amount:", amountCents, "Description:", descriptionText); //temp line to be replaced
```

### What to write

Three `if` blocks, one after the other, in this order. Each has the same shape as your empty-name check in the add-envelope listener:

```js
125    if (inputValue === "") {
126      document.getElementById("envelope-message").textContent = "Type a name for the envelope.";
127      return;
128    }
```

1. **Empty:** an `if` whose condition is `amountText === ""`. Inside: set the text of `document.getElementById("money-in-message")` to `"Type an amount."`, then `return;`.
2. **Not a number:** an `if` whose condition is `Number.isNaN(amountCents)`. Inside: set the text of `money-in-message` to `"Type the amount as a number, like 12.50."`, then `return;`.
3. **Zero or negative:** an `if` whose condition is `amountCents <= 0`. Inside: set the text of `money-in-message` to `"The amount must be more than $0."`, then `return;`.

`<=` means "less than or equal to", so `0` and every negative number both match.

Anything that passes all three: no code needed; the listener simply goes on to the `console.log` line.

### Why this order

- **Empty first:** `dollarsToCents("")` gives `0`, not `NaN`. If the zero check came first, an empty box would get the wrong message, `The amount must be more than $0.`
- **Not-a-number before zero-or-negative:** `NaN <= 0` is `false`, so `NaN` would slip past check 3. Check 2 has to catch it first.
- **All three before the `console.log`:** each `return;` stops the listener, so a bad amount never reaches it. From step 5 on, that also means it never gets logged as a transaction.

### Checks

Reload the page and open the Console.

| Type in Amount, then click `Add money` | Message under the form | Console |
|---|---|---|
| nothing (empty) | `Type an amount.` | nothing new |
| `   ` (only spaces) | `Type an amount.` | nothing new |
| `abc` | `Type the amount as a number, like 12.50.` | nothing new |
| `12abc` | `Type the amount as a number, like 12.50.` | nothing new |
| `0` | `The amount must be more than $0.` | nothing new |
| `-5` | `The amount must be more than $0.` | nothing new |
| `12.50` (Description `paycheck`) | the **old** message stays on the page. Expected: step 5 replaces it with an `Added:` message | `Amount: 1250 Description: paycheck` |
| Look at Available | Still **$4,190.00** | |

**Gotcha:** if an empty box shows `The amount must be more than $0.`, the empty check isn't first, or it compares `amountCents` instead of `amountText`.

**Gotcha:** if `abc` gets no message and the Console shows `Amount: NaN`, the condition is probably written `amountCents === NaN`. Use `Number.isNaN(amountCents)`.

**Gotcha:** if no message shows and the Console shows `Uncaught TypeError: Cannot set properties of null (setting 'textContent')`, the id is misspelled. It must be exactly `money-in-message`.

**Commit message suggestion:** `Reject empty, non-number, zero and negative Money in amounts`

---

## Coming up (rest of Chapter 3)

- **Step 4b, decimals:** reject more than 2 decimal places (`12.505`), message: `Use at most 2 decimal places, like 12.50.`
- **Step 5, log it:** create a `"money in"` transaction (with today's date), add it to `transactions`, rebuild the page so Available goes up
- **Step 6, save** everything to `localStorage` under the key `envelope-budget`
- **Step 7, load** it back when the page opens, so changes survive a reload
