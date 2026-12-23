# Envelope Budget: Progress

Open this file first when you come back. It says what works, what each part of your code is, and exactly what to do next.

_Last updated: Tue Dec 22, 2026_

---

## Where you are

- **Done:** Chapters 1–3. Envelopes: add, rename, delete (protected when they have transactions). **Money in** from the page, with input checks. **Everything is saved** to `localStorage` after every change and **loaded when the page opens**. The app starts **blank** (no sample data): you're using it with your real data now.
- **Chapter 4 done** (Dec 22). Moves work Available → envelope and envelope → envelope, with 5 guards: no envelope, bad amount, not enough in Available, same envelope, not enough in that envelope.
- **Decided (Dec 22): cash + credit card.** Two lines at the top: **Available** (cash) and **Credit card** (what's owed, already taken from envelopes). Purchases pick Cash or Credit card; Pay card lowers the card line. One card in v1; the card line is always shown. Full rules in the spec.
- **Chapter 5 so far:** step 1 done: `createPurchase` builds purchase transactions (`paidWith: "cash"` or `"card"`).
- **Next:** Chapter 5, step 2: **`getCardBalance`** (details at the bottom).
- **⚠️ Real data:** don't run `localStorage.removeItem("envelope-budget")` unless you want to wipe everything. Backup (Export / Import) comes in Chapter 7.
- **roadmap.sh:** all 15 JavaScript Foundations lessons done, including Just Enough Browser JavaScript (the DOM, events).

## What works right now

Checked by running your code on Dec 22:

| You do | The page does |
|---|---|
| Open the page with nothing saved | Available **$0.00**, no envelopes. `envelopes.length` and `transactions.length` are `0` |
| Open the page with a save | Your saved envelopes and Available |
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
| Nothing saved, reload | Blank: **$0.00**, no envelopes, no errors |
| Add money `12.50`, reload | Still **$4,202.50** after the reload; `transactions.length` is `4` |
| Rename / add / delete an envelope, reload | The change is still there |
| Delete Food after a reload | Still blocked (loaded transactions are used) |
| `localStorage.removeItem("envelope-budget")`, reload | Blank again (⚠️ wipes your real data now) |
| Any of these bad amounts | The Envelopes message above the list stays empty; Available stays **$4,190.00** |
| Amount `12.50` after a bad one | Console: `Amount: 1250 …`. The old message stays under the form (step 5 replaces it) |

| Look below the envelope list | The Move money form: `From` (showing `Available`), `To` (empty), `Amount`, `Move money` |
| Console: `document.getElementById("move-from").value` / `("move-to").value` | `"available"` / `""` |
| Click `Move money` | The page reloads (no listener yet); saved data is still there |
| Open the To dropdown | One choice per envelope, same order as the list; no `Available` |
| Choose one, Console: `document.getElementById("move-to").value` | That envelope's id (`"env-…"`) |
| Add / rename / delete an envelope | The To dropdown updates right away |
| From dropdown | Still only `Available` |
| Console: `getAmountError("")` / `("abc")` / `("12.505")` / `("0")` / `("-5")` | `"Type an amount."` / `"Type the amount as a number, like 12.50."` / `"Use at most 2 decimal places, like 12.50."` / `"The amount must be more than $0."` (both) |
| Console: `getAmountError("12.50")` / `("12")` | `""` |
| Money in form after the change | Same messages and results as before |
| Console: `createMove(2500, null, "env-test")` | `{id: "t-…", type: "move", amountCents: 2500, description: "move", date: "<today>", fromEnvelopeId: null, toEnvelopeId: "env-test"}` |
| Console: `getAvailable([createMoneyIn(10000, "test"), createMove(2500, null, "env-test")])` | `7500` |
| Console: `getEnvelopeBalance("env-test", [createMoneyIn(10000, "test"), createMove(2500, null, "env-test")])` | `2500` |
| Move form with no envelopes | `Add an envelope first.` |
| From `Available`, To an envelope, Amount `1` | `Moved $1.00`: Available −$1.00, envelope +$1.00, Amount box empties. The new transaction has `type: "move"`, `fromEnvelopeId: null` |
| Move to a different envelope with Enter | Works the same |
| Move Amount empty / `abc` / `12.505` / `0` | The 4 usual messages, in `move-message` (not under Money in). Nothing changes |
| Reload after moves | All balances stay |
| Delete an envelope that received money | Blocked: `Can't delete <name>: it has transactions.` |
| Move more than Available (`99999`, `200`, or `64.51` with $64.50) | Blocked: `Not enough in Available ($64.50).` No transaction added |
| Move exactly all of Available | Allowed; Available is $0.00. Then `0.01` → `Not enough in Available ($0.00).` |
| Open From | `Available`, then every envelope (built by JavaScript) |
| Open To | Every envelope, no `Available` |
| Add / rename / delete an envelope | Both dropdowns update |
| Rent → Rent | `Choose two different envelopes.` |
| Rent → Food, more than Rent has | `Not enough in that envelope ($10.00).` |
| Rent → Food `4`, then Food → Rent `4` | Both move; **Available unchanged** |
| Console: `createPurchase(2000, "groceries", "env-test", "card")` | `{…, type: "purchase", amountCents: 2000, description: "groceries", date: "<today>", envelopeId: "env-test", paidWith: "card"}` |
| `getEnvelopeBalance` / `getAvailable` on a test list with $100 in, $50 moved, $20 card purchase | `3000` / `5000` |

The rows above that mention Rent, Food or Travel were checked with the old sample data; the same behavior applies to your real envelopes.

## Map of your code (`script.js`)

| Lines | Name | What it is | What it does |
|---|---|---|---|
| 1 | `envelopes` | `let` array of envelope objects | Starts empty (`[]`). Replaced by the save when one exists. Each envelope has `id`, `name`, `targetCents` |
| 3 | `transactions` | `let` array of transaction objects | Starts empty (`[]`). Replaced by the save when one exists |
| 5–9 | `formatCents(cents)` | function | Turns cents into dollar text: `1250` → `"$12.50"` |
| 11–13 | `dollarsToCents(dollarsText)` | function | The opposite: dollar text into whole cents, `"12.50"` → `1250`. Text that isn't a number gives `NaN`; empty text gives `0` |
| 15–31 | `getAmountError(amountText)` | function | The 4 amount checks. Gives back the error message, or `""` if the amount is fine. Used by the Money in listener (and the Move listener, step 5) |
| 16 | `amountCents` | variable (inside `getAmountError`) | `dollarsToCents(amountText)`, for the checks |
| 17–19 | empty check | `if` | `amountText === ""` → `"Type an amount."` |
| 20–22 | not-a-number check | `if` | `Number.isNaN(amountCents)` → `"Type the amount as a number, like 12.50."` |
| 23 | `amountParts` | variable (inside `getAmountError`) | `amountText` cut at the dot: `"12.505"` → `["12", "505"]` |
| 24–26 | decimals check | `if` | a part after the dot with more than 2 characters → `"Use at most 2 decimal places, like 12.50."` |
| 27–29 | zero-or-negative check | `if` | `amountCents <= 0` → `"The amount must be more than $0."` |
| 30 | `return "";` | | No problem found |
| 33–39 | `getTotalCents(transactions)` | function (practice) | Adds up every `amountCents`. The app doesn't use it |
| 41–49 | `getMoneyIn(transactions)` | function (practice) | Adds up only `"money in"`. The app doesn't use it |
| 51–61 | `getAvailable(transactions)` | function | Money in − moves **from Available** (`fromEnvelopeId === null`, line 56) |
| 63–78 | `getEnvelopeBalance(targetEnvelopeId, transactions)` | function | One envelope's balance: moved in (line 67) − moved out (line 70) − spent (line 73) |
| 80–87 | `hasTransactions(targetEnvelopeId, transactions)` | function | `true` as soon as one transaction's `envelopeId`, `toEnvelopeId` or `fromEnvelopeId` matches; `false` if none do |
| 89–92 | `saveData()` | function | Saves `{ envelopes, transactions }` as JSON text in `localStorage` under the key `"envelope-budget"` |
| 90 | `data` | variable (inside `saveData`) | The object being saved |
| 94–102 | `loadData()` | function | Reads `"envelope-budget"`; if nothing is saved, stops; otherwise `JSON.parse`s it and replaces `envelopes` and `transactions` |
| 95 | `savedText` | variable (inside `loadData`) | The saved text, or `null` if nothing is saved |
| 99 | `saved` | variable (inside `loadData`) | The parsed object: `{ envelopes: […], transactions: […] }` |
| 104–147 | `renderEnvelopes()` | function | Builds the page: shows Available, empties the list, adds one `<li>` (with Rename and Delete buttons) per envelope, then rebuilds the To dropdown |
| 106 | `list` | variable (inside `renderEnvelopes`) | The Envelope list, `<ul id="envelope-list">` |
| 108 | `envelope` | loop variable (inside `renderEnvelopes`) | The current envelope object on each pass of the loop |
| 109 | `item` | variable (inside the loop) | The new `<li>` for the current envelope |
| 110 | `balanceText` | variable (inside the loop) | The current envelope's balance as dollar text |
| 112 | `renameButton` | variable (inside the loop) | The current envelope's Rename button |
| 116–128 | the Rename click listener | arrow function | Asks for a name, stops on Cancel or blank, otherwise changes `envelope.name` (line 125), saves (126), redraws (127) |
| 117 | `typedName` | variable (inside the Rename listener) | What `prompt` returned, or `null` on Cancel |
| 121 | `cleanName` | variable (inside the Rename listener) | `typedName` without spaces at the start and end |
| 129 | `deleteButton` | variable (inside the loop) | The current envelope's Delete button |
| 133–143 | the Delete click listener | arrow function | Blocked with `Can't delete <name>: it has transactions.` (lines 134–137); otherwise removes it (line 139), shows `Deleted: <name>`, saves (141), redraws (142) |
| 138 | `index` | variable (inside the Delete listener) | This envelope's position in `envelopes` |
| 146 | `renderMoveOptions();` | call (inside `renderEnvelopes`, after the loop) | Rebuilds the To dropdown on every draw |
| 149–168 | `renderMoveOptions()` | function | Rebuilds both dropdowns: From gets `Available` (value `"available"`) then every envelope; To gets every envelope. value = `envelope.id`, text = `envelope.name` |
| 150 | `moveTo` | variable (inside `renderMoveOptions`) | The To dropdown, `<select id="move-to">` |
| 152 | `moveFrom` | variable (inside `renderMoveOptions`) | The From dropdown, `<select id="move-from">` |
| 154 | `availableOption` | variable (inside `renderMoveOptions`) | The `Available` option, made before the loop |
| 159 | `option` | variable (inside the loop) | The current envelope's option for **To** |
| 163 | `fromOption` | variable (inside the loop) | The current envelope's option for **From** (an element can only be in one place) |
| 170 | `envForm` | variable | The add-envelope form |
| 171–183 | the add-envelope submit listener | function | Empty-name check, then adds the envelope (line 168), saves (179), redraws (180), empties the box, shows `Added: <name>` |
| 173 | `inputValue` | variable (inside the add-envelope listener) | The typed name, spaces removed |
| 185 | `moneyInForm` | variable | The Money in form |
| 186–202 | the Money in submit listener | function | Stops the reload, reads both boxes, checks the amount with `getAmountError`, then adds the money-in transaction (196), saves (197), redraws (198), empties both boxes, shows `Added: $…` |
| 188 | `amountText` | variable (inside the Money in listener) | The text in the Amount box, spaces removed |
| 189 | `descriptionText` | variable (inside the Money in listener) | The text in the Description box, spaces removed |
| 190 | `amountCents` | variable (inside the Money in listener) | `dollarsToCents(amountText)`, for the transaction and the message |
| 191 | `amountError` | variable (inside the Money in listener) | `getAmountError(amountText)`: a message, or `""` |
| 192–195 | the error `if` | inside the Money in listener | `amountError !== ""` → shows it in `money-in-message` and stops |
| 204 | `moveForm` | variable | The Move money form, `<form id="move-form">` |
| 205–241 | the Move submit listener | function connected to `moveForm` | Reads From / To / Amount; guards: no envelopes, bad amount, more than Available; turns `"available"` into `null`; then adds the move (236), saves (237), redraws (238), empties the Amount box, shows `Moved $…` |
| 207 | `fromValue` | variable (inside the Move listener) | From's `.value`: `"available"` (or an envelope id, step 7) |
| 208 | `toEnvelopeId` | variable (inside the Move listener) | To's `.value`: the chosen envelope's id, or `""` with no envelopes |
| 209 | `amountText` | variable (inside the Move listener) | The move Amount text, spaces removed |
| 210 | `amountCents` | variable (inside the Move listener) | `dollarsToCents(amountText)` |
| 211–214 | no-envelope check | `if` (inside the Move listener) | `toEnvelopeId === ""` → `Add an envelope first.` |
| 215–219 | amount check | inside the Move listener | `getAmountError(amountText)`, shown in `move-message` |
| 220–223 | `fromEnvelopeId` | `let` (inside the Move listener) | Starts as `fromValue`; set to `null` when it's `"available"` |
| 224–227 | not-enough-in-Available guard | `if` (inside the Move listener) | `fromEnvelopeId === null && amountCents > getAvailable(transactions)` → `Not enough in Available ($…).` |
| 228–231 | same-envelope guard | `if` (inside the Move listener) | `fromEnvelopeId === toEnvelopeId` → `Choose two different envelopes.` |
| 232–235 | not-enough-in-envelope guard | `if` (inside the Move listener) | `fromEnvelopeId !== null && amountCents > getEnvelopeBalance(fromEnvelopeId, transactions)` → `Not enough in that envelope ($…).` |
| 243 | `loadData();` | function call | Loads the save once when the page opens, before the first draw |
| 244 | `renderEnvelopes();` | function call | Builds the page once when it first loads |
| 246–248 | `createEnvelope(name)` | function | Returns a new envelope object: `{ id: "env-…", name: name, targetCents: null }` |
| 250–255 | `createMoneyIn(amountCents, description)` | function | Returns a new transaction: `{ id: "t-…", type: "money in", amountCents, description, date: today }` |
| 251 | `today` | variable (inside `createMoneyIn`) | Today's date as `"2026-12-20"`, from `new Date().toLocaleDateString("en-CA")` (local time, not UTC) |
| 257–262 | `createMove(amountCents, fromEnvelopeId, toEnvelopeId)` | function | Returns a new transaction: `{ id: "t-…", type: "move", amountCents, description: "move", date: today, fromEnvelopeId, toEnvelopeId }`. `fromEnvelopeId` is `null` for "from Available" |
| 264–269 | `createPurchase(amountCents, description, envelopeId, paidWith)` | function | Returns a new purchase: `{ id: "t-…", type: "purchase", amountCents, description, date: today, envelopeId, paidWith }`. `paidWith` is `"cash"` or `"card"` |

### Page elements (`index.html`)

| Lines | id / class | Element | What it's for |
|---|---|---|---|
| 7 | — | `<link rel="stylesheet" href="styles.css">` | Loads `styles.css` (empty for now) |
| 12–34 | `envelopes-screen` | `<section>` | Holds everything on the Envelopes screen |
| 13–14 | `available-amount` | `<p>` | Available, in dollars. JavaScript fills it |
| 15–19 | `add-envelope-form` | `<form>` | The add-envelope form |
| 17 | `envelope-name-input` | `<input placeholder="Pets">` | The box where you type a new envelope's name |
| 20 | `envelope-message` | `<p>` | Messages like `Added: Pets`, `Deleted: Pets`, `Can't delete Food: …` |
| 21–22 | `envelope-list` | `<ul>` | The envelope list. JavaScript fills it |
| — | class `rename-button` | `<button>` | One Rename button inside each envelope's `<li>`. JavaScript creates them |
| — | class `delete-button` | `<button>` | One Delete button inside each envelope's `<li>`. JavaScript creates them |
| 23–32 | `move-form` | `<form>` | The Move money form, on the Envelopes screen |
| 25–26 | `move-from` | `<select>` | The From dropdown. Empty in the HTML; JavaScript fills it with `Available` + envelopes |
| 27–28 | `move-to` | `<select>` | The To dropdown. Empty in the HTML; JavaScript fills it with envelopes (step 2) |
| 29–30 | `move-amount` | `<input inputmode="decimal" placeholder="500.00">` | The move Amount box |
| 31 | — | `<button type="submit">` | `Move money` |
| 33 | `move-message` | `<p>` | Messages for the Move money form |
| 36–45 | `activity-screen` | `<section>` | Holds the Money in form. Later: the whole Activity screen |
| 37–43 | `money-in-form` | `<form>` | The Money in form |
| 39 | `money-in-amount` | `<input inputmode="decimal" placeholder="500.00">` | The Amount box. Phones show a number pad |
| 41 | `money-in-description` | `<input placeholder="Paycheck">` | The Description box |
| 42 | — | `<button type="submit">` | `Add money` |
| 44 | `money-in-message` | `<p>` | Messages for the Money in form, like `Type an amount.` or `Added: $12.50` |
| 46 | — | `<script src="script.js">` | Loads your JavaScript, last thing inside `<body>` |

## Small fixes

- **Optional, looks only:** line 98 is `};`. The `;` after an `if` block's `}` isn't needed (it's harmless).

(Dec 22: added the period on line 229 and the `;` on line 152.)

### Worth knowing: the guard pattern

A **guard** checks "does the data allow this?" at the start of an action and stops it with a message if not. Your listeners all follow: read → guards → change → save → draw → message.

### Worth knowing: an id must be unique

Each `id` can be used by **one** element on the page. If two elements share an id, `getElementById` gives back only the **first** one, and a label's `for` points at the first one too. (Dec 20: the Move form briefly had `id="move-from"`, the same as the From dropdown, so `.value` gave `undefined`: a `<form>` has no `.value`.)

### Worth knowing: save, then draw

Each of your 4 listeners that changes data ends the same way: change the data → `saveData();` → `renderEnvelopes();`. `saveData` stores, `renderEnvelopes` only draws. When you add a new kind of change later (moving money, purchases), it follows the same pattern.

### Worth knowing: text must match exactly

`"money in"` and `"money-in"` look alike to a person but are different text to JavaScript, so `transaction.type === "money in"` is `false` for `"money-in"`. The same goes for capitals (`"Money in"`) and extra spaces. When code compares fixed text like a `type`, copy it from an existing line (line 8) instead of retyping it.

### Worth knowing: `placeholder` vs `value`

You added `placeholder` to all 3 boxes (Dec 16). A placeholder is gray **hint** text shown only while the box is empty. It is **not** the box's `.value`: an empty box with a placeholder still gives `""`, so your empty checks still work.

### Worth knowing: code inside a listener vs. outside it

Code **outside** any function runs once, top to bottom, when the page loads. Code **inside** a listener's `{ }` runs later, each time the event happens. `amountCents` (line 190) must be inside the Money in listener, because it needs what was just typed, and `amountText` only exists in there.

### Worth knowing: why `createEnvelope` works even though it's at the bottom

Your add-envelope listener (line 178) uses `createEnvelope`, which is written below it (line 246). It still works because JavaScript reads every `function name() { }` declaration before it runs any code. That's called hoisting. It only applies to functions written with the `function` keyword, not to `const` variables.

### Worth knowing: `() => { }` vs `function () { }`

Your click listeners (lines 116 and 133) are arrow functions, `() => { }`. Your submit listeners (lines 171, 186 and 205) use `function (event) { }`. For these listeners they work the same way; arrow functions are just a shorter way to write a function.

### Worth knowing: why `envelope.name` still works after `splice` (line 140)

`splice` on line 139 takes the envelope object out of the array, but the `envelope` variable still holds that object. So line 140 can still read its name.

---

## Next step (Chapter 5, step 2): `getCardBalance(transactions)`

**Goal:** a function that calculates what's owed on the credit card: **+** every purchase paid with `"card"`, **−** every `"card payment"`. Cash purchases don't count.

### New concept: none. Same shape as `getAvailable`

`getAvailable` (lines 51–61) is the model: start at `0`, loop, add for one kind of transaction, subtract for another, return the total.

```js
51  function getAvailable(transactions) {
52    let total = 0
53    for (let transaction of transactions) {
54      if (transaction.type === "money in") {
55        total += transaction.amountCents;
56      } else if (transaction.type === "move" && transaction.fromEnvelopeId === null) {
57        total -= transaction.amountCents;
58      }
59    }
60    return total;
61  };
```

| Transaction | `getAvailable` | `getCardBalance` |
|---|---|---|
| Money in | + | — |
| Move from Available | − | — |
| Purchase, `paidWith: "card"` | — | **+** |
| Purchase, `paidWith: "cash"` | — | — |
| `type: "card payment"` (step 8) | — | **−** |

### Where

Right after `getAvailable`, between lines 61 and 63:

```js
61  };
62
    // ← new function here (empty line above and below)
63  function getEnvelopeBalance(targetEnvelopeId, transactions) {
```

### What to write

1. `function getCardBalance(transactions)`
2. `let total = 0;`
3. A `for...of` loop over `transactions` with `transaction`, the same as line 53.
4. Inside it: `if` the type is `"purchase"` **and** `transaction.paidWith === "card"` → `total += transaction.amountCents;`
5. `else if` the type is `"card payment"` → `total -= transaction.amountCents;`
6. After the loop: `return total;`

### Why there

| Rule | Reason |
|---|---|
| Next to `getAvailable` | Both calculate a top line (Available, Credit card) |
| `&& transaction.paidWith === "card"` | Without it, cash purchases would count as card debt |
| `"card payment"` now, even though nothing creates it yet | Step 8 adds Pay card; this function will already handle it |

### Design notes: calculate, don't store

**Pattern:** the card balance is **never saved**; it's recalculated from `transactions` every time. It can't drift out of sync, and deleting a transaction (Chapter 6) fixes every balance automatically.

| Tool | Calculated, not stored |
|---|---|
| Bank app | Balance = all deposits − all withdrawals |
| Spreadsheet | `=SUM(B2:B50)` updates when a row changes |
| Your app | `getAvailable`, `getEnvelopeBalance`, `getCardBalance` |

| If… | Result |
|---|---|
| ✅ Calculate from `transactions` | Always correct |
| ❌ Keep a `cardBalance` variable and `+=` it in each listener | Miss one listener (or a delete) and the number is wrong forever |

### Checks

Paste this made-up list into the Console first (your data isn't touched). It has $20 + $5 on the card, $15 in cash, and a $10 card payment:

```js
const cardList = [createPurchase(2000, "groceries", "env-test", "card"), createPurchase(1500, "lunch", "env-test", "cash"), createPurchase(500, "coffee", "env-test", "card"), { type: "card payment", amountCents: 1000 }];
```

| Console | Expected |
|---|---|
| `getCardBalance(cardList)` | `1500` ($20 + $5 − $10; the $15 cash lunch doesn't count) |
| `getCardBalance([])` | `0` |
| `getCardBalance(transactions)` | `0` (no card purchases yet) |

I tested this on a copy of your file: every row matched.

### Gotchas

| Symptom | Fix |
|---|---|
| `getCardBalance(cardList)` gives `3000` | The `paidWith === "card"` check is missing (cash is counted) |
| It gives `2500` | The card payment isn't subtracted: check `"card payment"` (with the space) and `-=` |
| It gives `undefined` | `return total;` is missing or inside the loop |

**Commit:** `Add getCardBalance`

---

## Coming up (Chapter 5)

- **Step 3:** the Credit card line on the page, under Available
- **Step 4–5:** purchase form (envelope, Paid with Cash / Credit card, amount, description) + its envelope dropdown
- **Step 6:** purchase listener (overspend: warning, still goes through)
- **Step 7:** negative balances in red
- **Step 8:** Pay card (can't pay more than is owed)
- **Step 9:** target progress bars
