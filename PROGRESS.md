# Envelope Budget: Progress

Open this file first when you come back. It says what works, what each part of your code is, and exactly what to do next.

_Last updated: Sun Dec 20, 2026_

---

## Where you are

- **Done:** Chapters 1–3. Envelopes: add, rename, delete (protected when they have transactions). **Money in** from the page, with input checks. **Everything is saved** to `localStorage` after every change and **loaded when the page opens**. The app starts **blank** (no sample data): you're using it with your real data now.
- **Chapter 4 so far:** steps 1–5 done. **Moving money from Available into an envelope works**: the **Move money form** shows, the **To** dropdown lists your envelopes, Available goes down, the envelope goes up, both are saved. Amount checks are shared through **`getAmountError`**.
- **Next:** Chapter 4, step 6: **block moving more than Available** (details at the bottom).
- **⚠️ Real data:** don't run `localStorage.removeItem("envelope-budget")` unless you want to wipe everything. Backup (Export / Import) comes in Chapter 7.
- **roadmap.sh:** all 15 JavaScript Foundations lessons done, including Just Enough Browser JavaScript (the DOM, events).

## What works right now

Checked by running your code on Dec 20:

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
| Move more than Available (e.g. $200 with $64.50) | **Goes through for now**, Available goes negative. Step 6 blocks it |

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
| 149–158 | `renderMoveOptions()` | function | Empties the To dropdown (`move-to`), then adds one `<option>` per envelope: value = `envelope.id`, text = `envelope.name` |
| 150 | `moveTo` | variable (inside `renderMoveOptions`) | The To dropdown, `<select id="move-to">` |
| 153 | `option` | variable (inside the loop) | The new `<option>` for the current envelope |
| 160 | `envForm` | variable | The add-envelope form |
| 161–173 | the add-envelope submit listener | function | Empty-name check, then adds the envelope (line 168), saves (169), redraws (170), empties the box, shows `Added: <name>` |
| 163 | `inputValue` | variable (inside the add-envelope listener) | The typed name, spaces removed |
| 175 | `moneyInForm` | variable | The Money in form |
| 176–192 | the Money in submit listener | function | Stops the reload, reads both boxes, checks the amount with `getAmountError`, then adds the money-in transaction (186), saves (187), redraws (188), empties both boxes, shows `Added: $…` |
| 178 | `amountText` | variable (inside the Money in listener) | The text in the Amount box, spaces removed |
| 179 | `descriptionText` | variable (inside the Money in listener) | The text in the Description box, spaces removed |
| 180 | `amountCents` | variable (inside the Money in listener) | `dollarsToCents(amountText)`, for the transaction and the message |
| 181 | `amountError` | variable (inside the Money in listener) | `getAmountError(amountText)`: a message, or `""` |
| 182–185 | the error `if` | inside the Money in listener | `amountError !== ""` → shows it in `money-in-message` and stops |
| 194 | `moveFrom` | variable | The Move money form, `<form id="move-form">` |
| 195–219 | the Move submit listener | function connected to `moveFrom` | Reads From / To / Amount, checks for no envelopes and a bad amount, turns `"available"` into `null`, then adds the move (214), saves (215), redraws (216), empties the Amount box, shows `Moved $…` |
| 197 | `fromValue` | variable (inside the Move listener) | From's `.value`: `"available"` (or an envelope id, step 7) |
| 198 | `toEnvelopeId` | variable (inside the Move listener) | To's `.value`: the chosen envelope's id, or `""` with no envelopes |
| 199 | `amountText` | variable (inside the Move listener) | The move Amount text, spaces removed |
| 200 | `amountCents` | variable (inside the Move listener) | `dollarsToCents(amountText)` |
| 201–204 | no-envelope check | `if` (inside the Move listener) | `toEnvelopeId === ""` → `Add an envelope first.` |
| 205–209 | amount check | inside the Move listener | `getAmountError(amountText)`, shown in `move-message` |
| 210–213 | `fromEnvelopeId` | `let` (inside the Move listener) | Starts as `fromValue`; set to `null` when it's `"available"` |
| 221 | `loadData();` | function call | Loads the save once when the page opens, before the first draw |
| 222 | `renderEnvelopes();` | function call | Builds the page once when it first loads |
| 224–226 | `createEnvelope(name)` | function | Returns a new envelope object: `{ id: "env-…", name: name, targetCents: null }` |
| 228–233 | `createMoneyIn(amountCents, description)` | function | Returns a new transaction: `{ id: "t-…", type: "money in", amountCents, description, date: today }` |
| 229 | `today` | variable (inside `createMoneyIn`) | Today's date as `"2026-12-20"`, from `new Date().toLocaleDateString("en-CA")` (local time, not UTC) |
| 235–240 | `createMove(amountCents, fromEnvelopeId, toEnvelopeId)` | function | Returns a new transaction: `{ id: "t-…", type: "move", amountCents, description: "move", date: today, fromEnvelopeId, toEnvelopeId }`. `fromEnvelopeId` is `null` for "from Available" |

### Page elements (`index.html`)

| Lines | id / class | Element | What it's for |
|---|---|---|---|
| 7 | — | `<link rel="stylesheet" href="styles.css">` | Loads `styles.css` (empty for now) |
| 12–35 | `envelopes-screen` | `<section>` | Holds everything on the Envelopes screen |
| 13–14 | `available-amount` | `<p>` | Available, in dollars. JavaScript fills it |
| 15–19 | `add-envelope-form` | `<form>` | The add-envelope form |
| 17 | `envelope-name-input` | `<input placeholder="Pets">` | The box where you type a new envelope's name |
| 20 | `envelope-message` | `<p>` | Messages like `Added: Pets`, `Deleted: Pets`, `Can't delete Food: …` |
| 21–22 | `envelope-list` | `<ul>` | The envelope list. JavaScript fills it |
| — | class `rename-button` | `<button>` | One Rename button inside each envelope's `<li>`. JavaScript creates them |
| — | class `delete-button` | `<button>` | One Delete button inside each envelope's `<li>`. JavaScript creates them |
| 24–33 | `move-form` | `<form>` | The Move money form, on the Envelopes screen |
| 25–27 | `move-from` | `<select>` | The From dropdown. One fixed option: `<option value="available">Available</option>` |
| 28–29 | `move-to` | `<select>` | The To dropdown. Empty in the HTML; JavaScript fills it with envelopes (step 2) |
| 30–31 | `move-amount` | `<input inputmode="decimal" placeholder="500.00">` | The move Amount box |
| 32 | — | `<button type="submit">` | `Move money` |
| 34 | `move-message` | `<p>` | Messages for the Move money form |
| 36–45 | `activity-screen` | `<section>` | Holds the Money in form. Later: the whole Activity screen |
| 37–43 | `money-in-form` | `<form>` | The Money in form |
| 39 | `money-in-amount` | `<input inputmode="decimal" placeholder="500.00">` | The Amount box. Phones show a number pad |
| 41 | `money-in-description` | `<input placeholder="Paycheck">` | The Description box |
| 42 | — | `<button type="submit">` | `Add money` |
| 44 | `money-in-message` | `<p>` | Messages for the Money in form, like `Type an amount.` or `Added: $12.50` |
| 46 | — | `<script src="script.js">` | Loads your JavaScript, last thing inside `<body>` |

## Small fixes

- **Optional:** line 194 names the Move form `moveFrom`. It holds the **form** (`move-form`), so `moveForm` would match `moneyInForm` and `envForm`, and won't be confused with the From dropdown (`move-from`) later. If you rename it, change line 195 too.
- **Optional:** line 202 has no `;` at the end. It works without it.
- **Optional:** `index.html` line 8 is `<title>Document</title>`. That's the text on the browser tab, and later the name under the Home Screen icon. Change `Document` to something like `Envelope Budget`.
- **Optional, looks only:** line 98 is `};`. The `;` after an `if` block's `}` isn't needed (it's harmless). Your other `if` blocks end with just `}`.

(Dec 16: added the `;` on line 140; changed the 3 step-4 messages to `money-in-message`; fixed the missing `)` on line 20, and moved `amountCents` inside the Money in listener.)

### Worth knowing: an id must be unique

Each `id` can be used by **one** element on the page. If two elements share an id, `getElementById` gives back only the **first** one, and a label's `for` points at the first one too. (Dec 20: the Move form briefly had `id="move-from"`, the same as the From dropdown, so `.value` gave `undefined`: a `<form>` has no `.value`.)

### Worth knowing: save, then draw

Each of your 4 listeners that changes data ends the same way: change the data → `saveData();` → `renderEnvelopes();`. `saveData` stores, `renderEnvelopes` only draws. When you add a new kind of change later (moving money, purchases), it follows the same pattern.

### Worth knowing: text must match exactly

`"money in"` and `"money-in"` look alike to a person but are different text to JavaScript, so `transaction.type === "money in"` is `false` for `"money-in"`. The same goes for capitals (`"Money in"`) and extra spaces. When code compares fixed text like a `type`, copy it from an existing line (line 8) instead of retyping it.

### Worth knowing: `placeholder` vs `value`

You added `placeholder` to all 3 boxes (Dec 16). A placeholder is gray **hint** text shown only while the box is empty. It is **not** the box's `.value`: an empty box with a placeholder still gives `""`, so your empty checks still work.

### Worth knowing: code inside a listener vs. outside it

Code **outside** any function runs once, top to bottom, when the page loads. Code **inside** a listener's `{ }` runs later, each time the event happens. `amountCents` (line 180) must be inside the Money in listener, because it needs what was just typed, and `amountText` only exists in there.

### Worth knowing: why `createEnvelope` works even though it's at the bottom

Your add-envelope listener (line 168) uses `createEnvelope`, which is written below it (line 224). It still works because JavaScript reads every `function name() { }` declaration before it runs any code. That's called hoisting. It only applies to functions written with the `function` keyword, not to `const` variables.

### Worth knowing: `() => { }` vs `function () { }`

Your click listeners (lines 116 and 133) are arrow functions, `() => { }`. Your submit listeners (lines 161, 176 and 195) use `function (event) { }`. For these listeners they work the same way; arrow functions are just a shorter way to write a function.

### Worth knowing: why `envelope.name` still works after `splice` (line 140)

`splice` on line 139 takes the envelope object out of the array, but the `envelope` variable still holds that object. So line 140 can still read its name.

---

## Next step (Chapter 4, step 6): Block moving more than Available

You can't move more than you have. If From is Available and the amount is **more than** what's in Available, the move is blocked with a message like `Not enough in Available ($64.50).` Moving **exactly** everything that's there is allowed.

### New concept: asking for the current balance inside a check

You already have the function that knows how much is in Available: `getAvailable(transactions)` (line 51). Until now only `renderEnvelopes` called it, to **show** the number. A check can call it too, to **compare** against it. The call runs first and gives back a number in cents, then `>` compares:

| Available (cents) | `amountCents` | `amountCents > getAvailable(transactions)` | Result |
|---|---|---|---|
| `6450` | `20000` ($200) | `true` | blocked |
| `6450` | `6451` ($64.51) | `true` | blocked |
| `6450` | `6450` ($64.50) | `false` | allowed: moves everything |
| `6450` | `100` ($1) | `false` | allowed |

`>` (more than), not `>=` (more than or equal), so moving the exact balance goes through.

### Where

File `script.js`, in your Move listener, between the Available → `null` `if` and the `push`:

```js
210    let fromEnvelopeId = fromValue;
211    if (fromValue === "available") {
212      fromEnvelopeId = null;
213    }
214    transactions.push(createMove(amountCents, fromEnvelopeId, toEnvelopeId));
```

The new check goes between line 213 and line 214.

### What to write

1. **Write** an `if` with **two** conditions joined by `&&`: `fromEnvelopeId === null` (the money comes from Available) **and** `amountCents > getAvailable(transactions)` (it's more than what's there).
2. Inside it: **set** the text of `move-message` to `"Not enough in Available (" + formatCents(getAvailable(transactions)) + ")."`, then `return;`.

Watch the punctuation in the message: the text before ends with `(`, and the text after is `).` (closing parenthesis, then period).

### Why there

- **After line 213, not before:** the check uses `fromEnvelopeId`, which only becomes `null` on line 212.
- **`fromEnvelopeId === null &&` in front:** in step 7, From can also be an envelope. Then Available's balance doesn't matter, so this check must only apply to moves **from Available**.
- **Before the `push`:** `return;` stops it before anything is logged or saved.
- **`getAvailable(transactions)` at the moment of the click:** it adds up `transactions` as they are right now, including the money in and moves you just did.

### Design notes: the "guard" pattern

**What you're building:** a **guard**. A guard is a check at the start of an action that asks "does the data allow this?" and stops the action with a message if the answer is no. Your listeners already have several: the empty-name check, `getAmountError`, `Add an envelope first.` This one is the first guard that asks about your **money**, not just about what was typed.

**Why it fits this project:** the whole point of an envelope budget is that you can only give out money you actually have. Your Available number is calculated from `transactions` every time, so the guard can ask for the true current number at the moment of the click, with `getAvailable(transactions)`, instead of trusting a number that was shown on the page earlier.

**The same pattern in other tools:**

| Tool | The guard | Its message |
|---|---|---|
| A bank app | Transfer amount > account balance | "Insufficient funds" |
| An online store | Quantity in cart > items in stock | "Only 3 left" |
| A game shop | Item price > gold you have | "Not enough gold" |
| An inventory app, like your cafe tracker | Using more of an item than is on hand | "Only 2 bags of beans on hand" |

Every one has the same shape: **read the current amount → compare → stop with a message, or let it through.**

**What if it's in a different place?**

| Where the check goes | What happens |
|---|---|
| ✅ After line 213, before the `push` | Correct: `fromEnvelopeId` is ready, nothing is logged yet |
| ❌ After the `push` (line 214) | The move is already in `transactions`. `return;` stops the save and the redraw, but the bad move stays in memory, and the next save (any other change) writes it to your data |
| ❌ Before line 210 | `fromEnvelopeId` doesn't exist yet: `Uncaught ReferenceError: Cannot access 'fromEnvelopeId' before initialization` |
| ⚠️ Before the amount check (line 205) | Works, but a bad amount like `abc` gives `NaN`, and `NaN > …` is `false`, so the guard waves it through to the amount check anyway. Keeping "is the typed amount valid?" first, then "is there enough?", reads in a logical order |

### Checks

Note your Available amount first. In these checks, `<Available>` means that amount.

| Do this | Expected |
|---|---|
| Move an amount bigger than `<Available>` (e.g. `99999`) | `Not enough in Available (<Available>).`, e.g. `Not enough in Available ($64.50).` Nothing changes |
| Move `<Available>` + `0.01` | Blocked, the same message |
| Console: `transactions.length` before and after a blocked move | The same number |
| Move exactly `<Available>` | `Moved <Available>`. Available is **$0.00** |
| Then move `0.01` | `Not enough in Available ($0.00).` |
| Add money in, then move a small amount | Allowed again |

If you'd rather not move everything out of Available for the exact-amount check, run it in the Console against a small made-up list instead: this checks the same comparison:

```js
100 > getAvailable([createMoneyIn(100, "test")])
```

`false` means $1.00 out of $1.00 is allowed.

**Gotcha:** if every move is blocked, even small ones, check `>`: it should be `amountCents > getAvailable(…)`, not `<`.

**Gotcha:** if the message shows `Not enough in Available (6450).`, the `formatCents(…)` around `getAvailable(transactions)` is missing.

**Gotcha:** if the Console shows `Uncaught SyntaxError` and the page doesn't load, count the quote marks and parentheses in the message line: 3 pieces joined with 2 `+`.

**Commit message suggestion:** `Block moving more than Available`

---

## Coming up (Chapter 4)

- **Step 7, envelope → envelope:** add the envelopes to the From dropdown too, block moving an envelope into itself, and block moving more than that envelope has
- **Later (your idea, Dec 20): more than one Available.** A cash Available and a credit card balance: purchases go on the card, and you pay the card from cash. Written down in the spec; we'll plan it after Chapter 4.
