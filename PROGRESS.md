# Envelope Budget: Progress

Open this file first when you come back. It says what works, what each part of your code is, and exactly what to do next.

_Last updated: Wed Dec 16, 2026 (evening)_

---

## Where you are

- **Done:** Chapter 1 (envelopes and balances show on the page) and **all of Chapter 2** (add, rename, delete envelopes; envelopes with transactions can't be deleted).
- **Chapter 3 so far:** steps 1–6 done. The **Money in form works**: it rejects bad amounts with a message, and good ones become a `"money in"` transaction with today's date, Available goes up, the boxes empty, and the message says `Added: $12.50`. Nothing is saved yet: a reload goes back to the sample data.
- **Next:** Chapter 3, step 7: **`saveData()`**, saving to `localStorage` (details at the bottom).
- **roadmap.sh:** all 15 JavaScript Foundations lessons done, including Just Enough Browser JavaScript (the DOM, events).

## What works right now

Checked by running your code on Dec 17 (evening):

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
| Reload | Back to **$4,190.00** (saving comes in step 7) |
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
| 136–163 | the Money in submit listener | function connected to `moneyInForm` | Runs each time the Money in form is submitted: stops the reload, reads both boxes, turns the amount into cents, rejects bad amounts, then logs good ones as transactions |
| 138 | `amountText` | variable (inside the Money in listener) | The text typed in the Amount box, spaces removed, e.g. `"12.50"` |
| 139 | `descriptionText` | variable (inside the Money in listener) | The text typed in the Description box, spaces removed |
| 140 | `amountCents` | variable (inside the Money in listener) | `dollarsToCents(amountText)`: the amount in cents, e.g. `1250` |
| 141–144 | empty check | `if` (inside the Money in listener) | `amountText === ""` → `Type an amount.` and stop |
| 145–148 | not-a-number check | `if` (inside the Money in listener) | `Number.isNaN(amountCents)` → `Type the amount as a number, like 12.50.` and stop |
| 149 | `amountParts` | variable (inside the Money in listener) | `amountText` cut at the dot: `"12.505"` → `["12", "505"]` |
| 150–153 | decimals check | `if` (inside the Money in listener) | a part after the dot with more than 2 characters → `Use at most 2 decimal places, like 12.50.` and stop |
| 154–157 | zero-or-negative check | `if` (inside the Money in listener) | `amountCents <= 0` → `The amount must be more than $0.` and stop |
| 158 | `transactions.push(createMoneyIn(…))` | inside the Money in listener | Adds the new money-in transaction to the end of `transactions` |
| 159 | `renderEnvelopes();` | inside the Money in listener | Rebuilds the page so Available shows the new money |
| 160–161 | `.value = ""` | inside the Money in listener | Empties the Amount and Description boxes |
| 162 | the `Added:` message | inside the Money in listener | `"Added: " + formatCents(amountCents)`, e.g. `Added: $12.50` |
| 165 | `renderEnvelopes();` | function call | Builds the page once when it first loads |
| 167–169 | `createEnvelope(name)` | function | Returns a new envelope object: `{ id: "env-…", name: name, targetCents: null }` |
| 171–176 | `createMoneyIn(amountCents, description)` | function | Returns a new transaction: `{ id: "t-…", type: "money in", amountCents, description, date: today }` |
| 172 | `today` | variable (inside `createMoneyIn`) | Today's date as `"2026-12-17"`, from `new Date().toLocaleDateString("en-CA")` (local time, not UTC) |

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

Code **outside** any function runs once, top to bottom, when the page loads. Code **inside** a listener's `{ }` runs later, each time the event happens. `amountCents` (line 140) must be inside the Money in listener, because it needs what was just typed, and `amountText` only exists in there.

### Worth knowing: why `createEnvelope` works even though it's at the bottom

Your add-envelope listener (line 129) uses `createEnvelope`, which is written below it (line 167). It still works because JavaScript reads every `function name() { }` declaration before it runs any code. That's called hoisting. It only applies to functions written with the `function` keyword, not to `const` variables.

### Worth knowing: `() => { }` vs `function () { }`

Your click listeners (lines 91 and 107) are arrow functions, `() => { }`. Your submit listeners (lines 122 and 136) use `function (event) { }`. For these listeners they work the same way; arrow functions are just a shorter way to write a function.

### Worth knowing: why `envelope.name` still works after `splice` (line 114)

`splice` on line 113 takes the envelope object out of the array, but the `envelope` variable still holds that object. So line 114 can still read its name.

---

## Next step (Chapter 3, step 7): `saveData()`

A function that saves your envelopes and transactions into the browser's storage, under the key `envelope-budget`. This step only **writes** the function and tests it from the Console. Step 7b calls it after every change, and step 8 loads the data back when the page opens.

Why both arrays: Available and every balance are calculated from `transactions`, but envelope **names** (and renames, added envelopes) only live in `envelopes`. So one saved object holds both.

### New concept: `localStorage` and `JSON.stringify`

`localStorage` is a small storage box the browser keeps for your page. It survives reloads and closing the browser. It stores **text only**, each piece under a name you choose, called a **key**.

| Method | What it does |
|---|---|
| `localStorage.setItem(key, text)` | Saves `text` under `key`. Replaces anything already saved there |
| `localStorage.getItem(key)` | Gives back the saved text, or `null` if nothing is saved under that key |

Because it only stores text, an array or object has to be turned into text first. `JSON.stringify(value)` does that: it writes the whole thing out as text in a standard format called JSON. (Step 8 uses `JSON.parse` to turn it back.)

| Code | Result |
|---|---|
| `localStorage.setItem("x", [{ a: 1 }]); localStorage.getItem("x")` | `"[object Object]"` ❌ the data is lost |
| `JSON.stringify({ envelopes: [ … ], transactions: [ … ] })` | `'{"envelopes":[{"id":"env-rent","name":"Rent","targetCents":1000000}],"transactions":[…]}'` |
| `localStorage.getItem("nothing-here")` | `null` |

### Where

File `script.js`, between the end of `hasTransactions` and the start of `renderEnvelopes`:

```js
76    return false;
77  };
78
79  function renderEnvelopes() {
```

Write it after line 78, with an empty line above and below it.

### What to write

1. **Create** a function called `saveData`, with no parameters.
2. Inside it, **create** a `const` called `data`, set to an object with two properties: `envelopes`, set to your `envelopes` array, and `transactions`, set to your `transactions` array. (Same `name: name` look-alike as before: property name on the left, your array on the right.)
3. Next line: **call** `localStorage.setItem` with two things: the key `"envelope-budget"` (exactly this text), and `JSON.stringify(data)`.

No `return` is needed: the function's job is to save, not to give anything back.

### Why there

- **Above `renderEnvelopes`, with the other helper functions:** it's used by the listeners below it, like `hasTransactions` is.
- **When it runs:** for now, only when you call it from the Console. Writing it doesn't save anything by itself.
- **The key text must match exactly:** step 8 reads it back with `"envelope-budget"`. One letter different, and it reads a different (empty) key.

### Checks

Reload the page, open the Console.

| Do this | Expected |
|---|---|
| `saveData()` | `undefined` (normal: it gives nothing back) |
| `localStorage.getItem("envelope-budget")` | Long text that starts with `'{"envelopes":[{"id":"env-rent","name":"Rent",…'` |
| `JSON.parse(localStorage.getItem("envelope-budget")).transactions.length` | `3` |
| Add `12.50` with the Money in form, then `saveData()`, then the line above again | `4` |
| DevTools → **Application** tab → Local Storage → your page | A row with Key `envelope-budget` |
| Reload the page | Still your 3 sample envelopes and **$4,190.00**. Expected: nothing calls `saveData` on its own yet, and nothing loads the saved data until step 8 |

**Gotcha:** if `getItem` gives `"[object Object]"`, `JSON.stringify(…)` is missing around `data`.

**Gotcha:** if `getItem` gives `null`, either `saveData()` wasn't called yet, or the key in `setItem` isn't exactly `"envelope-budget"`.

**Commit message suggestion:** `Add saveData to save envelopes and transactions to localStorage`

---

## Coming up (rest of Chapter 3)

- **Step 7b, save after every change:** call `saveData();` right before `renderEnvelopes();` in the Rename listener, the Delete listener, the add-envelope listener and the Money in listener
- **Step 8, load on open:** read `envelope-budget` with `getItem` and `JSON.parse` when the page opens, and use it instead of the sample data, so changes survive a reload
