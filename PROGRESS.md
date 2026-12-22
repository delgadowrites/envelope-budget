# Envelope Budget: Progress

Open this file first when you come back. It says what works, what each part of your code is, and exactly what to do next.

_Last updated: Mon Dec 21, 2026_

---

## Where you are

- **Done:** Chapters 1–3. Envelopes: add, rename, delete (protected when they have transactions). **Money in** from the page, with input checks. **Everything is saved** to `localStorage` after every change and **loaded when the page opens**. The app starts **blank** (no sample data): you're using it with your real data now.
- **Chapter 4 so far:** steps 1–6 done. **Move money from Available into an envelope works**, and moves bigger than Available are blocked (`Not enough in Available ($64.50).`).
- **Next:** Chapter 4, step 7: **envelopes in the From dropdown** (details at the bottom).
- **⚠️ Real data:** don't run `localStorage.removeItem("envelope-budget")` unless you want to wipe everything. Backup (Export / Import) comes in Chapter 7.
- **roadmap.sh:** all 15 JavaScript Foundations lessons done, including Just Enough Browser JavaScript (the DOM, events).

## What works right now

Checked by running your code on Dec 21:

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
| 194 | `moveForm` | variable | The Move money form, `<form id="move-form">` |
| 195–223 | the Move submit listener | function connected to `moveForm` | Reads From / To / Amount; guards: no envelopes, bad amount, more than Available; turns `"available"` into `null`; then adds the move (218), saves (219), redraws (220), empties the Amount box, shows `Moved $…` |
| 197 | `fromValue` | variable (inside the Move listener) | From's `.value`: `"available"` (or an envelope id, step 7) |
| 198 | `toEnvelopeId` | variable (inside the Move listener) | To's `.value`: the chosen envelope's id, or `""` with no envelopes |
| 199 | `amountText` | variable (inside the Move listener) | The move Amount text, spaces removed |
| 200 | `amountCents` | variable (inside the Move listener) | `dollarsToCents(amountText)` |
| 201–204 | no-envelope check | `if` (inside the Move listener) | `toEnvelopeId === ""` → `Add an envelope first.` |
| 205–209 | amount check | inside the Move listener | `getAmountError(amountText)`, shown in `move-message` |
| 210–213 | `fromEnvelopeId` | `let` (inside the Move listener) | Starts as `fromValue`; set to `null` when it's `"available"` |
| 214–217 | not-enough-in-Available guard | `if` (inside the Move listener) | `fromEnvelopeId === null && amountCents > getAvailable(transactions)` → `Not enough in Available ($…).` |
| 225 | `loadData();` | function call | Loads the save once when the page opens, before the first draw |
| 226 | `renderEnvelopes();` | function call | Builds the page once when it first loads |
| 228–230 | `createEnvelope(name)` | function | Returns a new envelope object: `{ id: "env-…", name: name, targetCents: null }` |
| 232–237 | `createMoneyIn(amountCents, description)` | function | Returns a new transaction: `{ id: "t-…", type: "money in", amountCents, description, date: today }` |
| 233 | `today` | variable (inside `createMoneyIn`) | Today's date as `"2026-12-20"`, from `new Date().toLocaleDateString("en-CA")` (local time, not UTC) |
| 239–244 | `createMove(amountCents, fromEnvelopeId, toEnvelopeId)` | function | Returns a new transaction: `{ id: "t-…", type: "move", amountCents, description: "move", date: today, fromEnvelopeId, toEnvelopeId }`. `fromEnvelopeId` is `null` for "from Available" |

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

- **Optional, looks only:** line 98 is `};`. The `;` after an `if` block's `}` isn't needed (it's harmless).

(Dec 21: renamed `moveFrom` → `moveForm`, added the `;` on line 202.)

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

Code **outside** any function runs once, top to bottom, when the page loads. Code **inside** a listener's `{ }` runs later, each time the event happens. `amountCents` (line 180) must be inside the Money in listener, because it needs what was just typed, and `amountText` only exists in there.

### Worth knowing: why `createEnvelope` works even though it's at the bottom

Your add-envelope listener (line 168) uses `createEnvelope`, which is written below it (line 228). It still works because JavaScript reads every `function name() { }` declaration before it runs any code. That's called hoisting. It only applies to functions written with the `function` keyword, not to `const` variables.

### Worth knowing: `() => { }` vs `function () { }`

Your click listeners (lines 116 and 133) are arrow functions, `() => { }`. Your submit listeners (lines 161, 176 and 195) use `function (event) { }`. For these listeners they work the same way; arrow functions are just a shorter way to write a function.

### Worth knowing: why `envelope.name` still works after `splice` (line 140)

`splice` on line 139 takes the envelope object out of the array, but the `envelope` variable still holds that object. So line 140 can still read its name.

---

## Next step (Chapter 4, step 7): Envelopes in the From dropdown

**Goal:** From lists `Available` **and** every envelope, so you can move money envelope → envelope. JavaScript now builds the whole From dropdown, including `Available`.

### New concept: one element, one place

An element can only be in **one** place on the page: `append`ing it somewhere else **moves** it. So each envelope needs **two** `<option>`s, one for To and one for From.

| Code | Result |
|---|---|
| `moveTo.append(option); moveFrom.append(option);` | ❌ option only in **From** (moved); To ends up empty |
| `moveTo.append(option); moveFrom.append(fromOption);` | ✅ one in each |

### Where

**`script.js`**, in `renderMoveOptions`:

```js
150    const moveTo = document.getElementById("move-to");
151    moveTo.replaceChildren();
       // ← Part 1 here
152    for (let envelope of envelopes) {
…
156      moveTo.append(option);
         // ← Part 2 here
157    }
```

**`index.html`**, line 26: the `Available` option (Part 3).

### What to write

**Part 1** (between 151 and 152):
1. `const moveFrom` = the `move-from` dropdown, then `moveFrom.replaceChildren();`
2. `const availableOption` = a new `"option"`; set `.value` to `"available"`, `.textContent` to `"Available"`; append it to `moveFrom`.

**Part 2** (between 156 and 157, inside the loop):
3. `const fromOption` = a new `"option"`; set `.value` to `envelope.id`, `.textContent` to `envelope.name`; append it to `moveFrom`.

**Part 3** (`index.html`):
4. Delete line 26, `<option value="available">Available</option>`. Leave `<select id="move-from">` and `</select>` on lines 25 and 27.

### Why there

| Rule | Reason |
|---|---|
| `replaceChildren()` on From | Same as To: without it, every redraw adds copies |
| `Available` added **before** the loop | So it's the first choice (the default) |
| Delete the HTML option | JavaScript makes it now; one source, no duplicate |
| `"available"` exactly | The Move listener checks `fromValue === "available"` (line 211) |

### Design notes: rebuild from data

**Pattern:** the dropdown is **rebuilt from your data** on every draw, the same as the envelope list. The page never keeps its own copy, so it can't fall out of date.

| Tool | Rebuilt from data |
|---|---|
| Bank app | "From account" list = your accounts |
| Email | Folder list = your folders |
| Your app | From / To = `envelopes` |

| Placement | Result |
|---|---|
| ✅ Part 1 before the loop | `Available` first, then envelopes |
| ❌ Part 1 inside the loop | From is emptied on every pass; only the last envelope survives |
| ❌ Keep the HTML option too | Works, but `Available` is defined in two places |

### Checks

| Do | Expected |
|---|---|
| Open From | `Available`, then each envelope, in list order |
| Open To | Each envelope (no `Available`), the same as before |
| Console: `document.getElementById("move-from").value` | `"available"` (the first choice) |
| Add / rename / delete an envelope | Both dropdowns update |
| Move `1` from Available | Still works: `Moved $1.00` |

**Not guarded yet:** choosing an envelope in From already moves money between envelopes, but the same-envelope and not-enough checks come in step 8. Test it only with tiny amounts.

### Gotchas

| Symptom | Fix |
|---|---|
| To is empty, From has the envelopes | You appended `option` to both; From needs its own `fromOption` |
| From has only the last envelope | Part 1 ended up inside the loop |
| Every move says `Add an envelope first.` | Same as the first row: To is empty |
| From has envelopes but no `Available` | `availableOption` is missing, or wasn't appended |

I tested this on a copy of your files, including the first gotcha (To came out empty).

**Commit:** `Add envelopes to the From dropdown`

---

## Coming up (Chapter 4)

- **Step 8, guard envelope moves:** block From = To (`Choose two different envelopes.`), and block moving more than the From envelope has (same guard as step 6, with `getEnvelopeBalance`)
- **After Chapter 4 (your idea, Dec 20): more than one Available**, cash + a credit card balance. In the spec; we'll plan it then.
