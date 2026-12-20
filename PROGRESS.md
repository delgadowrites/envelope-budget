# Envelope Budget: Progress

Open this file first when you come back. It says what works, what each part of your code is, and exactly what to do next.

_Last updated: Sun Dec 20, 2026_

---

## Where you are

- **Done:** Chapters 1–3. Envelopes: add, rename, delete (protected when they have transactions). **Money in** from the page, with input checks. **Everything is saved** to `localStorage` after every change and **loaded when the page opens**. The app starts **blank** (no sample data): you're using it with your real data now.
- **Chapter 4 so far:** steps 1–2 done: the **Move money form** shows, and the **To** dropdown lists your envelopes (updated on every change). Its button doesn't do anything yet.
- **Next:** Chapter 4, step 3: **move your amount checks into `getAmountError`** (details at the bottom).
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

The rows above that mention Rent, Food or Travel were checked with the old sample data; the same behavior applies to your real envelopes.

## Map of your code (`script.js`)

| Lines | Name | What it is | What it does |
|---|---|---|---|
| 1 | `envelopes` | `let` array of envelope objects | Starts empty (`[]`). Replaced by the save when one exists. Each envelope has `id`, `name`, `targetCents` |
| 3 | `transactions` | `let` array of transaction objects | Starts empty (`[]`). Replaced by the save when one exists |
| 5–9 | `formatCents(cents)` | function | Turns cents into dollar text: `1250` → `"$12.50"` |
| 11–13 | `dollarsToCents(dollarsText)` | function | The opposite: dollar text into whole cents, `"12.50"` → `1250`. Text that isn't a number gives `NaN`; empty text gives `0` |
| 15–21 | `getTotalCents(transactions)` | function (practice) | Adds up every `amountCents`. The app doesn't use it |
| 23–31 | `getMoneyIn(transactions)` | function (practice) | Adds up only `"money in"`. The app doesn't use it |
| 33–43 | `getAvailable(transactions)` | function | Money in − money moved out of Available |
| 45–60 | `getEnvelopeBalance(targetEnvelopeId, transactions)` | function | One envelope's balance: moved in − moved out − spent |
| 62–69 | `hasTransactions(targetEnvelopeId, transactions)` | function | `true` as soon as one transaction's `envelopeId`, `toEnvelopeId` or `fromEnvelopeId` matches; `false` if none do |
| 71–74 | `saveData()` | function | Saves `{ envelopes, transactions }` as JSON text in `localStorage` under the key `"envelope-budget"` |
| 72 | `data` | variable (inside `saveData`) | The object being saved: `{ envelopes: envelopes, transactions: transactions }` |
| 76–84 | `loadData()` | function | Reads `"envelope-budget"`; if nothing is saved, stops; otherwise turns the text back into data with `JSON.parse` and replaces `envelopes` and `transactions` |
| 77 | `savedText` | variable (inside `loadData`) | The saved text, or `null` if nothing is saved |
| 81 | `saved` | variable (inside `loadData`) | The parsed object: `{ envelopes: […], transactions: […] }` |
| 86–129 | `renderEnvelopes()` | function | Builds the page: shows Available, empties the list, then adds one `<li>` (with working Rename and Delete buttons) per envelope |
| 88 | `list` | variable (inside `renderEnvelopes`) | The Envelope list, `<ul id="envelope-list">` |
| 90 | `envelope` | loop variable (inside `renderEnvelopes`) | The current envelope object on each pass of the loop |
| 91 | `item` | variable (inside the loop) | The new `<li>` for the current envelope |
| 92 | `balanceText` | variable (inside the loop) | The current envelope's balance as dollar text, e.g. `"$550.00"` |
| 94 | `renameButton` | variable (inside the loop) | The current envelope's Rename button, `<button class="rename-button">` |
| 98–110 | the Rename click listener | arrow function connected to `renameButton` | Asks for a name, stops on Cancel or a blank name, otherwise changes `envelope.name` (line 107), saves (line 108) and rebuilds the page (line 109) |
| 99 | `typedName` | variable (inside the Rename listener) | What `prompt` returned: the typed text, or `null` if Cancel was clicked |
| 103 | `cleanName` | variable (inside the Rename listener) | `typedName` without spaces at the start and end |
| 111 | `deleteButton` | variable (inside the loop) | The current envelope's Delete button, `<button class="delete-button">` |
| 115–125 | the Delete click listener | arrow function connected to `deleteButton` | Stops with `Can't delete <name>: it has transactions.` if the envelope is used; otherwise removes it (line 121), shows `Deleted: <name>`, saves (line 123), rebuilds the page (line 124) |
| 116–119 | the protection `if` | inside the Delete listener | Calls `hasTransactions(envelope.id, transactions)`; if `true`, shows the message and `return`s |
| 120 | `index` | variable (inside the Delete listener) | This envelope's position in `envelopes`, from `indexOf` |
| 128 | `renderMoveOptions();` | call (inside `renderEnvelopes`, after the loop) | Rebuilds the To dropdown on every draw |
| 131–140 | `renderMoveOptions()` | function | Empties the To dropdown (`move-to`), then adds one `<option>` per envelope: value = `envelope.id`, text = `envelope.name` |
| 132 | `moveTo` | variable (inside `renderMoveOptions`) | The To dropdown, `<select id="move-to">` |
| 135 | `option` | variable (inside the loop) | The new `<option>` for the current envelope |
| 142 | `envForm` | variable | The add-envelope form, `<form id="add-envelope-form">` |
| 143–155 | the add-envelope submit listener | function connected to `envForm` | Empty-name check, then adds the envelope (line 150), saves (line 151), rebuilds the page (line 152), empties the box, shows `Added: <name>` |
| 145 | `inputValue` | variable (inside the add-envelope listener) | The text typed in the box, with spaces at the start and end removed |
| 157 | `moneyInForm` | variable | The Money in form, `<form id="money-in-form">` |
| 158–186 | the Money in submit listener | function connected to `moneyInForm` | Stops the reload, reads both boxes, turns the amount into cents, rejects bad amounts, then logs good ones as transactions |
| 160 | `amountText` | variable (inside the Money in listener) | The text typed in the Amount box, spaces removed, e.g. `"12.50"` |
| 161 | `descriptionText` | variable (inside the Money in listener) | The text typed in the Description box, spaces removed |
| 162 | `amountCents` | variable (inside the Money in listener) | `dollarsToCents(amountText)`: the amount in cents, e.g. `1250` |
| 163–166 | empty check | `if` (inside the Money in listener) | `amountText === ""` → `Type an amount.` and stop |
| 167–170 | not-a-number check | `if` (inside the Money in listener) | `Number.isNaN(amountCents)` → `Type the amount as a number, like 12.50.` and stop |
| 171 | `amountParts` | variable (inside the Money in listener) | `amountText` cut at the dot: `"12.505"` → `["12", "505"]` |
| 172–175 | decimals check | `if` (inside the Money in listener) | a part after the dot with more than 2 characters → `Use at most 2 decimal places, like 12.50.` and stop |
| 176–179 | zero-or-negative check | `if` (inside the Money in listener) | `amountCents <= 0` → `The amount must be more than $0.` and stop |
| 180 | `transactions.push(createMoneyIn(…))` | inside the Money in listener | Adds the new money-in transaction to the end of `transactions` |
| 181 | `saveData();` | inside the Money in listener | Saves right after the new transaction is added |
| 182 | `renderEnvelopes();` | inside the Money in listener | Rebuilds the page so Available shows the new money |
| 183–184 | `.value = ""` | inside the Money in listener | Empties the Amount and Description boxes |
| 185 | the `Added:` message | inside the Money in listener | `"Added: " + formatCents(amountCents)`, e.g. `Added: $12.50` |
| 188 | `loadData();` | function call | Loads the save once when the page opens, before the first draw |
| 189 | `renderEnvelopes();` | function call | Builds the page once when it first loads |
| 191–193 | `createEnvelope(name)` | function | Returns a new envelope object: `{ id: "env-…", name: name, targetCents: null }` |
| 195–200 | `createMoneyIn(amountCents, description)` | function | Returns a new transaction: `{ id: "t-…", type: "money in", amountCents, description, date: today }` |
| 196 | `today` | variable (inside `createMoneyIn`) | Today's date as `"2026-12-17"`, from `new Date().toLocaleDateString("en-CA")` (local time, not UTC) |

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

- **Optional:** `index.html` line 8 is `<title>Document</title>`. That's the text on the browser tab, and later the name under the Home Screen icon. Change `Document` to something like `Envelope Budget`.
- **Optional, looks only:** line 80 is `};`. The `;` after an `if` block's `}` isn't needed (it's harmless). Your other `if` blocks end with just `}`.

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

Code **outside** any function runs once, top to bottom, when the page loads. Code **inside** a listener's `{ }` runs later, each time the event happens. `amountCents` (line 162) must be inside the Money in listener, because it needs what was just typed, and `amountText` only exists in there.

### Worth knowing: why `createEnvelope` works even though it's at the bottom

Your add-envelope listener (line 150) uses `createEnvelope`, which is written below it (line 191). It still works because JavaScript reads every `function name() { }` declaration before it runs any code. That's called hoisting. It only applies to functions written with the `function` keyword, not to `const` variables.

### Worth knowing: `() => { }` vs `function () { }`

Your click listeners (lines 98 and 115) are arrow functions, `() => { }`. Your submit listeners (lines 143 and 158) use `function (event) { }`. For these listeners they work the same way; arrow functions are just a shorter way to write a function.

### Worth knowing: why `envelope.name` still works after `splice` (line 122)

`splice` on line 121 takes the envelope object out of the array, but the `envelope` variable still holds that object. So line 122 can still read its name.

---

## Next step (Chapter 4, step 3): Move your amount checks into `getAmountError(amountText)`

The Move money form needs the **same** 4 amount checks as Money in (empty, not a number, more than 2 decimals, $0 or less). Instead of copying 17 lines, this step moves them into one function that both forms can use. After this step, **the Money in form works exactly as before**: same messages, same results. Only where the checks live changes. Step 4 then uses the function in the Move listener.

### New concept: a function that gives back a message, or `""` for "no problem"

Your checks do two jobs at once: they decide **what's wrong**, and they **show** it in `money-in-message`. A shared function can only do the first job, because each form shows its message in a different element (`money-in-message`, `move-message`). So the function only **returns** the message as text, and each listener decides where to show it. When nothing is wrong, it returns empty text, `""`.

| Call | Gives back |
|---|---|
| `getAmountError("")` | `"Type an amount."` |
| `getAmountError("abc")` | `"Type the amount as a number, like 12.50."` |
| `getAmountError("12.505")` | `"Use at most 2 decimal places, like 12.50."` |
| `getAmountError("0")` | `"The amount must be more than $0."` |
| `getAmountError("12.50")` | `""` (no error) |

Each `return` stops the function right there, just like the `return;` in your checks stopped the listener. So the order of the checks stays the same, for the same reasons as before.

### Part 1: Write `getAmountError`

**Where:** file `script.js`, right after `dollarsToCents` (it uses it):

```js
11  function dollarsToCents(dollarsText) {
12    return Math.round(Number(dollarsText) * 100);
13  };
14
15  function getTotalCents(transactions) {
```

Write it after line 14, with an empty line above and below.

**What to write:**

1. **Create** a function called `getAmountError` with one parameter, `amountText`.
2. Inside it, **create** a `const` called `amountCents`, set to `dollarsToCents(amountText)`. Same as your listener's line 162.
3. **Write** the same 4 `if` checks as your listener's lines 163–179, in the same order, with the same conditions, and with `amountParts` created right before the decimals check, as on line 171. The only difference: inside each `if`, instead of setting `money-in-message`'s text and `return;`, write **`return`** followed by the message text, e.g. `return "Type an amount.";`
4. After the 4th `if`, still inside the function, **write** `return "";`.

### Part 2: Use it in the Money in listener

**Where:** your Money in listener, lines 163–179, the 4 checks:

```js
162    const amountCents = dollarsToCents(amountText);
163    if (amountText === "") {
…
179    }
180    transactions.push(createMoneyIn(amountCents, descriptionText));
```

**What to write:**

1. **Delete** lines 163–179 (all 4 checks, and line 171's `amountParts`). Keep line 162: the listener still needs `amountCents` for `createMoneyIn` and the `Added:` message.
2. In their place, **create** a `const` called `amountError`, set to `getAmountError(amountText)`.
3. Then **write** one `if` whose condition is `amountError !== ""` (`!==` means "is not equal to"). Inside: **set** the text of `money-in-message` to `amountError`, then `return;`.

That's 17 lines replaced by 5. Tip: do Part 1 first by **cutting** lines 163–179 and pasting them into the new function, then edit each `if`'s inside. Then write Part 2 where they were.

### Why

- **The function returns, the listener shows:** `getAmountError` doesn't know which form is calling it. Step 4's Move listener will call the same function and show the message in `move-message`.
- **`amountCents` is calculated in both places:** the function needs it for its checks; the listener needs it for the transaction. That's fine: `dollarsToCents` is quick and gives the same answer both times.
- **`return "";` at the end:** if it's missing, the function gives back `undefined` for a good amount, `undefined !== ""` is `true`, and every amount (even `12.50`) would be rejected with an empty message.

### Checks

Reload the page.

| Do this | Expected |
|---|---|
| Console: `getAmountError("")` | `"Type an amount."` |
| Console: `getAmountError("abc")` | `"Type the amount as a number, like 12.50."` |
| Console: `getAmountError("12.505")` | `"Use at most 2 decimal places, like 12.50."` |
| Console: `getAmountError("0")` and `getAmountError("-5")` | `"The amount must be more than $0."` both times |
| Console: `getAmountError("12.50")` and `getAmountError("12")` | `""` both times |
| Money in form: empty, `abc`, `12.505`, `0` | The same messages under the form as before. Available doesn't change |
| Money in form: a real amount | `Added: $…`, Available goes up, exactly as before |

**Gotcha:** if every amount is rejected and the message under the form is empty, `return "";` is missing at the end of `getAmountError`.

**Gotcha:** if bad amounts get through, the Part 2 `if` says `===` instead of `!==`.

**Gotcha:** if the Console shows `Uncaught ReferenceError: amountCents is not defined` when you submit, line 162 was deleted too. Put it back above the new `const amountError` line.

**Commit message suggestion:** `Move amount checks into getAmountError`

---

## Coming up (Chapter 4)

- **Step 4, read and log the move:** submit listener on `move-form` that reads From, To and Amount, checks the amount with `getAmountError`, then creates a move with `createMove(amountCents, fromEnvelopeId, toEnvelopeId)` (Available = `null`), push, save, draw. Like old sample line 9: `{ id: "t-2", type: "move", amountCents: 55000, description: "transfer", date: "2026-12-06", fromEnvelopeId: null, toEnvelopeId: "env-travel" }`
- **Step 5, envelope → envelope:** add the envelopes to the From dropdown too, and block moving an envelope into itself
