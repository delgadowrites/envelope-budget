# Envelope Budget: Progress

Open this file first when you come back. It says what works, what each part of your code is, and exactly what to do next.

_Last updated: Tue Dec 22, 2026_

---

## Where you are

- **Done:** Chapters 1–3. Envelopes: add, rename, delete (protected when they have transactions). **Money in** from the page, with input checks. **Everything is saved** to `localStorage` after every change and **loaded when the page opens**. The app starts **blank** (no sample data): you're using it with your real data now.
- **Chapter 4 done** (Dec 22). Moves work Available → envelope and envelope → envelope, with 5 guards: no envelope, bad amount, not enough in Available, same envelope, not enough in that envelope.
- **Decided (Dec 22): cash + credit card.** Two lines at the top: **Available** (cash) and **Credit card** (what's owed, already taken from envelopes). Purchases pick Cash or Credit card; Pay card lowers the card line. One card in v1; the card line is always shown. Full rules in the spec.
- **Chapter 5 so far:** steps 1–2 done: `createPurchase` builds purchase transactions (`paidWith: "cash"` or `"card"`), and `getCardBalance` calculates what's owed on the card.
- **Next:** Chapter 5, step 3: **the Credit card line** (details at the bottom).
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
| Console: `getCardBalance(cardList)` ($20 + $5 card, $15 cash, $10 card payment) | `1500` |
| Console: `getCardBalance([])` / `getCardBalance(transactions)` | `0` / `0` |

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
| 63–73 | `getCardBalance(transactions)` | function | What's owed on the card: + purchases with `paidWith === "card"` (line 66), − `"card payment"`s (line 68) |
| 75–90 | `getEnvelopeBalance(targetEnvelopeId, transactions)` | function | One envelope's balance: moved in (line 79) − moved out (line 82) − spent (line 85) |
| 92–99 | `hasTransactions(targetEnvelopeId, transactions)` | function | `true` as soon as one transaction's `envelopeId`, `toEnvelopeId` or `fromEnvelopeId` matches; `false` if none do |
| 101–104 | `saveData()` | function | Saves `{ envelopes, transactions }` as JSON text in `localStorage` under the key `"envelope-budget"` |
| 102 | `data` | variable (inside `saveData`) | The object being saved |
| 106–114 | `loadData()` | function | Reads `"envelope-budget"`; if nothing is saved, stops; otherwise `JSON.parse`s it and replaces `envelopes` and `transactions` |
| 107 | `savedText` | variable (inside `loadData`) | The saved text, or `null` if nothing is saved |
| 111 | `saved` | variable (inside `loadData`) | The parsed object: `{ envelopes: […], transactions: […] }` |
| 116–159 | `renderEnvelopes()` | function | Builds the page: shows Available, empties the list, adds one `<li>` (with Rename and Delete buttons) per envelope, then rebuilds the To dropdown |
| 118 | `list` | variable (inside `renderEnvelopes`) | The Envelope list, `<ul id="envelope-list">` |
| 120 | `envelope` | loop variable (inside `renderEnvelopes`) | The current envelope object on each pass of the loop |
| 121 | `item` | variable (inside the loop) | The new `<li>` for the current envelope |
| 122 | `balanceText` | variable (inside the loop) | The current envelope's balance as dollar text |
| 124 | `renameButton` | variable (inside the loop) | The current envelope's Rename button |
| 128–140 | the Rename click listener | arrow function | Asks for a name, stops on Cancel or blank, otherwise changes `envelope.name` (line 137), saves (138), redraws (139) |
| 129 | `typedName` | variable (inside the Rename listener) | What `prompt` returned, or `null` on Cancel |
| 133 | `cleanName` | variable (inside the Rename listener) | `typedName` without spaces at the start and end |
| 141 | `deleteButton` | variable (inside the loop) | The current envelope's Delete button |
| 145–155 | the Delete click listener | arrow function | Blocked with `Can't delete <name>: it has transactions.` (lines 146–149); otherwise removes it (line 151), shows `Deleted: <name>`, saves (153), redraws (154) |
| 150 | `index` | variable (inside the Delete listener) | This envelope's position in `envelopes` |
| 158 | `renderMoveOptions();` | call (inside `renderEnvelopes`, after the loop) | Rebuilds the To dropdown on every draw |
| 161–180 | `renderMoveOptions()` | function | Rebuilds both dropdowns: From gets `Available` (value `"available"`) then every envelope; To gets every envelope. value = `envelope.id`, text = `envelope.name` |
| 162 | `moveTo` | variable (inside `renderMoveOptions`) | The To dropdown, `<select id="move-to">` |
| 164 | `moveFrom` | variable (inside `renderMoveOptions`) | The From dropdown, `<select id="move-from">` |
| 166 | `availableOption` | variable (inside `renderMoveOptions`) | The `Available` option, made before the loop |
| 171 | `option` | variable (inside the loop) | The current envelope's option for **To** |
| 175 | `fromOption` | variable (inside the loop) | The current envelope's option for **From** (an element can only be in one place) |
| 182 | `envForm` | variable | The add-envelope form |
| 183–195 | the add-envelope submit listener | function | Empty-name check, then adds the envelope (line 180), saves (191), redraws (192), empties the box, shows `Added: <name>` |
| 185 | `inputValue` | variable (inside the add-envelope listener) | The typed name, spaces removed |
| 197 | `moneyInForm` | variable | The Money in form |
| 198–214 | the Money in submit listener | function | Stops the reload, reads both boxes, checks the amount with `getAmountError`, then adds the money-in transaction (208), saves (209), redraws (210), empties both boxes, shows `Added: $…` |
| 200 | `amountText` | variable (inside the Money in listener) | The text in the Amount box, spaces removed |
| 201 | `descriptionText` | variable (inside the Money in listener) | The text in the Description box, spaces removed |
| 202 | `amountCents` | variable (inside the Money in listener) | `dollarsToCents(amountText)`, for the transaction and the message |
| 203 | `amountError` | variable (inside the Money in listener) | `getAmountError(amountText)`: a message, or `""` |
| 204–207 | the error `if` | inside the Money in listener | `amountError !== ""` → shows it in `money-in-message` and stops |
| 216 | `moveForm` | variable | The Move money form, `<form id="move-form">` |
| 217–253 | the Move submit listener | function connected to `moveForm` | Reads From / To / Amount; guards: no envelopes, bad amount, more than Available; turns `"available"` into `null`; then adds the move (248), saves (249), redraws (250), empties the Amount box, shows `Moved $…` |
| 219 | `fromValue` | variable (inside the Move listener) | From's `.value`: `"available"` (or an envelope id, step 7) |
| 220 | `toEnvelopeId` | variable (inside the Move listener) | To's `.value`: the chosen envelope's id, or `""` with no envelopes |
| 221 | `amountText` | variable (inside the Move listener) | The move Amount text, spaces removed |
| 222 | `amountCents` | variable (inside the Move listener) | `dollarsToCents(amountText)` |
| 223–226 | no-envelope check | `if` (inside the Move listener) | `toEnvelopeId === ""` → `Add an envelope first.` |
| 227–231 | amount check | inside the Move listener | `getAmountError(amountText)`, shown in `move-message` |
| 232–235 | `fromEnvelopeId` | `let` (inside the Move listener) | Starts as `fromValue`; set to `null` when it's `"available"` |
| 236–239 | not-enough-in-Available guard | `if` (inside the Move listener) | `fromEnvelopeId === null && amountCents > getAvailable(transactions)` → `Not enough in Available ($…).` |
| 240–243 | same-envelope guard | `if` (inside the Move listener) | `fromEnvelopeId === toEnvelopeId` → `Choose two different envelopes.` |
| 244–247 | not-enough-in-envelope guard | `if` (inside the Move listener) | `fromEnvelopeId !== null && amountCents > getEnvelopeBalance(fromEnvelopeId, transactions)` → `Not enough in that envelope ($…).` |
| 255 | `loadData();` | function call | Loads the save once when the page opens, before the first draw |
| 256 | `renderEnvelopes();` | function call | Builds the page once when it first loads |
| 258–260 | `createEnvelope(name)` | function | Returns a new envelope object: `{ id: "env-…", name: name, targetCents: null }` |
| 262–267 | `createMoneyIn(amountCents, description)` | function | Returns a new transaction: `{ id: "t-…", type: "money in", amountCents, description, date: today }` |
| 263 | `today` | variable (inside `createMoneyIn`) | Today's date as `"2026-12-20"`, from `new Date().toLocaleDateString("en-CA")` (local time, not UTC) |
| 269–274 | `createMove(amountCents, fromEnvelopeId, toEnvelopeId)` | function | Returns a new transaction: `{ id: "t-…", type: "move", amountCents, description: "move", date: today, fromEnvelopeId, toEnvelopeId }`. `fromEnvelopeId` is `null` for "from Available" |
| 276–281 | `createPurchase(amountCents, description, envelopeId, paidWith)` | function | Returns a new purchase: `{ id: "t-…", type: "purchase", amountCents, description, date: today, envelopeId, paidWith }`. `paidWith` is `"cash"` or `"card"` |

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

- **Optional, looks only:** line 110 is `};`. The `;` after an `if` block's `}` isn't needed (it's harmless).

(Dec 22: added the period on line 229 and the `;` on line 152.)

### Worth knowing: calculate, don't store

No balance is ever saved. Available, each envelope, and the Credit card line are all **recalculated from `transactions`** on every draw, so they can't drift out of sync.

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

Code **outside** any function runs once, top to bottom, when the page loads. Code **inside** a listener's `{ }` runs later, each time the event happens. `amountCents` (line 202) must be inside the Money in listener, because it needs what was just typed, and `amountText` only exists in there.

### Worth knowing: why `createEnvelope` works even though it's at the bottom

Your add-envelope listener (line 190) uses `createEnvelope`, which is written below it (line 258). It still works because JavaScript reads every `function name() { }` declaration before it runs any code. That's called hoisting. It only applies to functions written with the `function` keyword, not to `const` variables.

### Worth knowing: `() => { }` vs `function () { }`

Your click listeners (lines 128 and 145) are arrow functions, `() => { }`. Your submit listeners (lines 183, 198 and 217) use `function (event) { }`. For these listeners they work the same way; arrow functions are just a shorter way to write a function.

### Worth knowing: why `envelope.name` still works after `splice` (line 152)

`splice` on line 151 takes the envelope object out of the array, but the `envelope` variable still holds that object. So line 152 can still read its name.

---

## Next step (Chapter 5, step 3): The Credit card line

**Goal:** show two labeled lines at the top, `Available: $50.00` and `Credit card: $0.00`. Right now Available shows only the number, with no label.

### New concept: `<span>`, a labeled number

A `<span>` is a small **inline** piece of text inside a line. Give the **number** its own `<span>` with an id, and keep the **label** outside it. `textContent` then replaces only what's inside the span, so the label stays.

| HTML | JavaScript sets the id's text to `"$50.00"` | Page shows |
|---|---|---|
| `<p id="available-amount"></p>` (now) | the whole `<p>` | `$50.00` |
| `<p>Available: <span id="available-amount"></span></p>` | only the `<span>` | `Available: $50.00` |

**Look-alike:** `<p>` starts a **new line** (a block); `<span>` stays **inside** the line (inline).

### Where

**`index.html`**, lines 13–14:

```html
13    <p id="available-amount">
14    </p>
```

**`script.js`**, in `renderEnvelopes`:

```js
117    document.getElementById("available-amount").textContent = formatCents(getAvailable(transactions));
       // ← new line here
118    const list = document.getElementById("envelope-list");
```

### What to write

**`index.html`**, replacing lines 13–14:
1. `<p>` with the text `Available: `, then a `<span>` with the id `available-amount` (empty), then `</p>`. All on one line.
2. On the next line, the same shape: `Credit card: ` and a `<span>` with the id `card-amount`.

**`script.js`**, between 117 and 118:

3. Set the text of `card-amount` to `formatCents(getCardBalance(transactions))`. Same shape as line 117.

### Why there

| Rule | Reason |
|---|---|
| The id moves from `<p>` to `<span>` | Line 117 keeps working with **no change**: it still finds `available-amount` |
| Label in the HTML, number from JavaScript | The label never changes; only the number does |
| Line 118's spot in `renderEnvelopes` | Every change ends with `renderEnvelopes()`, so the card line updates with everything else |

### Design notes: separate the fixed part from the changing part

**Pattern:** the fixed text (the label) lives in HTML; only the changing part (the number) gets an id for JavaScript. Then JavaScript can never erase the label by accident.

| Tool | Fixed label + changing value |
|---|---|
| Bank app | "Balance:" + `$1,234.56` |
| Weather app | "Feels like" + `28°` |
| Your app | "Available:" + `$50.00`, "Credit card:" + `$0.00` |

| If… | Result |
|---|---|
| ✅ Label outside the span | `Available: $50.00` |
| ❌ Label inside the span: `<span id="available-amount">Available: </span>` | The label is erased on the first draw; the page shows just `$50.00` |
| ❌ The id stays on the `<p>` and the label is in the `<p>` | Same: the label is erased |

### Checks

| Do | Expected |
|---|---|
| Reload | `Available: <your amount>` and `Credit card: $0.00`, each on its own line |
| Add money `1` | Available goes up; the label stays |
| Console: `document.getElementById("card-amount").textContent` | `"$0.00"` |
| Console: `formatCents(getCardBalance(cardList))` (paste the `cardList` line from step 2 first) | `"$15.00"`, the format the line will show once real card purchases exist (step 6) |

I tested this on a copy of your files: both lines show with their labels, and the card line updates when a card purchase is added.

### Gotchas

| Symptom | Fix |
|---|---|
| Available shows `$50.00` with no label | The label is inside the span, or the id is still on the `<p>` |
| `Credit card:` shows but no amount | The JavaScript line is missing, or the id isn't exactly `card-amount` |
| The page is empty; Console: `Cannot set properties of null (setting 'textContent')` | An id typo: `available-amount` or `card-amount` doesn't match between the HTML and the JavaScript |
| Both lines run together on one line | Each needs its own `<p>` |

**Commit:** `Show the Credit card line`

---

## Coming up (Chapter 5)

- **Step 4–5:** purchase form (envelope, Paid with Cash / Credit card, amount, description) + its envelope dropdown
- **Step 6:** purchase listener (overspend: warning, still goes through)
- **Step 7:** negative balances in red
- **Step 8:** Pay card (can't pay more than is owed)
- **Step 9:** target progress bars
