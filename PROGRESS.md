# Envelope Budget: Progress

Open this file first when you come back. It says what works, what each part of your code is, and exactly what to do next.

_Last updated: Sun Dec 20, 2026_

---

## Where you are

- **Done:** Chapters 1–3. Envelopes: add, rename, delete (protected when they have transactions). **Money in** from the page, with input checks. **Everything is saved** to `localStorage` after every change and **loaded when the page opens**. The app starts **blank** (no sample data): you're using it with your real data now.
- **Chapter 4 so far:** step 1 done: the **Move money form** shows (From: `Available`, To: empty, Amount, `Move money`). Its button doesn't do anything yet.
- **Next:** Chapter 4, step 2: **fill the To dropdown with your envelopes** (details at the bottom).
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
| 86–128 | `renderEnvelopes()` | function | Builds the page: shows Available, empties the list, then adds one `<li>` (with working Rename and Delete buttons) per envelope |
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
| 130 | `envForm` | variable | The add-envelope form, `<form id="add-envelope-form">` |
| 131–143 | the add-envelope submit listener | function connected to `envForm` | Empty-name check, then adds the envelope (line 138), saves (line 139), rebuilds the page (line 140), empties the box, shows `Added: <name>` |
| 133 | `inputValue` | variable (inside the add-envelope listener) | The text typed in the box, with spaces at the start and end removed |
| 145 | `moneyInForm` | variable | The Money in form, `<form id="money-in-form">` |
| 146–174 | the Money in submit listener | function connected to `moneyInForm` | Stops the reload, reads both boxes, turns the amount into cents, rejects bad amounts, then logs good ones as transactions |
| 148 | `amountText` | variable (inside the Money in listener) | The text typed in the Amount box, spaces removed, e.g. `"12.50"` |
| 149 | `descriptionText` | variable (inside the Money in listener) | The text typed in the Description box, spaces removed |
| 150 | `amountCents` | variable (inside the Money in listener) | `dollarsToCents(amountText)`: the amount in cents, e.g. `1250` |
| 151–154 | empty check | `if` (inside the Money in listener) | `amountText === ""` → `Type an amount.` and stop |
| 155–158 | not-a-number check | `if` (inside the Money in listener) | `Number.isNaN(amountCents)` → `Type the amount as a number, like 12.50.` and stop |
| 159 | `amountParts` | variable (inside the Money in listener) | `amountText` cut at the dot: `"12.505"` → `["12", "505"]` |
| 160–163 | decimals check | `if` (inside the Money in listener) | a part after the dot with more than 2 characters → `Use at most 2 decimal places, like 12.50.` and stop |
| 164–167 | zero-or-negative check | `if` (inside the Money in listener) | `amountCents <= 0` → `The amount must be more than $0.` and stop |
| 168 | `transactions.push(createMoneyIn(…))` | inside the Money in listener | Adds the new money-in transaction to the end of `transactions` |
| 169 | `saveData();` | inside the Money in listener | Saves right after the new transaction is added |
| 170 | `renderEnvelopes();` | inside the Money in listener | Rebuilds the page so Available shows the new money |
| 171–172 | `.value = ""` | inside the Money in listener | Empties the Amount and Description boxes |
| 173 | the `Added:` message | inside the Money in listener | `"Added: " + formatCents(amountCents)`, e.g. `Added: $12.50` |
| 176 | `loadData();` | function call | Loads the save once when the page opens, before the first draw |
| 177 | `renderEnvelopes();` | function call | Builds the page once when it first loads |
| 179–181 | `createEnvelope(name)` | function | Returns a new envelope object: `{ id: "env-…", name: name, targetCents: null }` |
| 183–188 | `createMoneyIn(amountCents, description)` | function | Returns a new transaction: `{ id: "t-…", type: "money in", amountCents, description, date: today }` |
| 184 | `today` | variable (inside `createMoneyIn`) | Today's date as `"2026-12-17"`, from `new Date().toLocaleDateString("en-CA")` (local time, not UTC) |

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

Code **outside** any function runs once, top to bottom, when the page loads. Code **inside** a listener's `{ }` runs later, each time the event happens. `amountCents` (line 150) must be inside the Money in listener, because it needs what was just typed, and `amountText` only exists in there.

### Worth knowing: why `createEnvelope` works even though it's at the bottom

Your add-envelope listener (line 138) uses `createEnvelope`, which is written below it (line 179). It still works because JavaScript reads every `function name() { }` declaration before it runs any code. That's called hoisting. It only applies to functions written with the `function` keyword, not to `const` variables.

### Worth knowing: `() => { }` vs `function () { }`

Your click listeners (lines 98 and 115) are arrow functions, `() => { }`. Your submit listeners (lines 131 and 146) use `function (event) { }`. For these listeners they work the same way; arrow functions are just a shorter way to write a function.

### Worth knowing: why `envelope.name` still works after `splice` (line 122)

`splice` on line 121 takes the envelope object out of the array, but the `envelope` variable still holds that object. So line 122 can still read its name.

---

## Next step (Chapter 4, step 2): Fill the To dropdown with your envelopes

A function that puts one `<option>` per envelope into the **To** dropdown (`move-to`): the envelope's **name** is what you see, its **id** is the option's `value`. It runs every time the page is drawn, so adding, renaming or deleting an envelope updates the dropdown too.

(The **From** dropdown keeps only `Available` for now. Envelope → envelope comes in step 5.)

### New concept: an `<option>` built in JavaScript has two texts to set

You already build `<li>` elements with `createElement` and `append`. An `<option>` is built the same way, but it needs **two** properties set, one for each text from step 1:

| Property | Set to | Who sees it | Like the HTML |
|---|---|---|---|
| `option.textContent` | `envelope.name`, e.g. `"Rent"` | the person, in the dropdown | the text between `<option>` and `</option>` |
| `option.value` | `envelope.id`, e.g. `"env-4ff6…"` | your JavaScript, through `move-to`'s `.value` | the `value="…"` attribute |

So after this step, choosing **Rent** in the To dropdown makes `document.getElementById("move-to").value` give Rent's id. That id is exactly what a move transaction stores (`toEnvelopeId`).

**Look-alike:** `option.value = envelope.id` **sets** the option's value (left of `=`). `document.getElementById("move-to").value` **gets** the chosen option's value.

### Where

**Part 1, the new function:** file `script.js`, right after `renderEnvelopes` ends:

```js
126      list.append(item);
127    }
128  };
129
130  const envForm = document.getElementById("add-envelope-form");
```

Write it after line 129, with an empty line above and below it.

**Part 2, the call:** inside `renderEnvelopes`, between the loop's closing `}` (line 127) and the function's closing `};` (line 128).

### What to write

**Part 1:**

1. **Create** a function called `renderMoveOptions`, with no parameters.
2. Inside it, **create** a `const` called `moveTo`, set to `document.getElementById("move-to")`.
3. **Empty** it with `moveTo.replaceChildren();`. Same as `list.replaceChildren();` on line 89.
4. **Write** a `for...of` loop over `envelopes` with `envelope` as the loop variable, the same as line 90.
5. Inside the loop: **create** a `const` called `option`, set to `document.createElement("option")`.
6. **Set** `option.value` to `envelope.id`.
7. **Set** `option.textContent` to `envelope.name`.
8. **Add** it to the dropdown: `moveTo.append(option);`.

**Part 2:** **call** `renderMoveOptions();` on its own line, between line 127 (`  }`) and line 128 (`};`). Indent it like line 87, one level inside `renderEnvelopes`.

### Why there

- **Called from inside `renderEnvelopes`:** every change you can make (add, rename, delete) already ends with `renderEnvelopes();`, and so does page load (line 177). Calling it from there means the dropdown is always rebuilt with the current envelopes, without adding a call in 5 places.
- **After the loop, not inside it:** inside the loop, it would rebuild the whole dropdown once **per envelope**. After the loop, it runs once per draw.
- **`replaceChildren()` first:** without it, every draw adds the envelopes again, and the dropdown fills up with copies (Rent, Rent, Rent…).
- **Only `move-to`, not `move-from`:** `replaceChildren()` on `move-from` would also delete your `Available` option from the HTML.

### Checks

Reload the page.

| Do this | Expected |
|---|---|
| Open the To dropdown | One choice per envelope, in the same order as your envelope list. No `Available` |
| Choose an envelope in To, then Console: `document.getElementById("move-to").value` | That envelope's id, like `"env-4ff6…"` |
| Console: `document.getElementById("move-to").value === envelopes[0].id` (with the first envelope chosen) | `true` |
| Add an envelope `Test` | `Test` appears in the To dropdown right away |
| Rename `Test` to `Test 2` | The dropdown shows `Test 2` |
| Delete `Test 2` | It's gone from the dropdown |
| Open the From dropdown | Still only `Available` |
| Reload | The To dropdown has your saved envelopes |

**Gotcha:** if the To dropdown has each envelope 2, 3, 4… times after a few changes, `moveTo.replaceChildren();` is missing.

**Gotcha:** if the dropdown shows ids like `env-4ff6…` instead of names, `.value` and `.textContent` are swapped.

**Gotcha:** if the dropdown stays empty but there's no error, `renderMoveOptions();` isn't being called: check that Part 2 is inside `renderEnvelopes`, after the loop.

**Gotcha:** if the From dropdown loses `Available`, the function is emptying `move-from` instead of `move-to`.

Note: after any change, the To dropdown jumps back to the first envelope, because it's rebuilt. That's expected.

**Commit message suggestion:** `Fill the To dropdown with envelopes`

---

## Coming up (Chapter 4)

- **Step 3, read the form:** submit listener; reuse your amount checks by moving them into a function that gives back the error message (or nothing)
- **Step 4, log the move:** `createMove(amountCents, fromEnvelopeId, toEnvelopeId)` (Available = `null`), push, save, draw. Like old sample line 9: `{ id: "t-2", type: "move", amountCents: 55000, description: "transfer", date: "2026-12-06", fromEnvelopeId: null, toEnvelopeId: "env-travel" }`
- **Step 5, envelope → envelope:** add the envelopes to the From dropdown too, and block moving an envelope into itself
