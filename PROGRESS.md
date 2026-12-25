# Envelope Budget: Progress

Open this file first when you come back. It says what works, what each part of your code is, and exactly what to do next.

_Last updated: Fri Dec 25, 2026_

---

## Where you are

- **Done:** Chapters 1–3. Envelopes: add, rename, delete (protected when they have transactions). **Money in** from the page, with input checks. **Everything is saved** to `localStorage` after every change and **loaded when the page opens**. The app starts **blank** (no sample data): you're using it with your real data now.
- **Chapter 4 done** (Dec 22). Moves work Available → envelope and envelope → envelope, with 5 guards: no envelope, bad amount, not enough in Available, same envelope, not enough in that envelope.
- **Decided (Dec 22): cash + credit card.** Two lines at the top: **Available** (cash) and **Credit card** (what's owed, already taken from envelopes). Purchases pick Cash or Credit card; Pay card lowers the card line. One card in v1; the card line is always shown. Full rules in the spec.
- **Chapter 5 so far:** steps 1–10 done. **Purchases work**: Cash lowers only the envelope; Credit card lowers the envelope and raises the Credit card line; overspending goes through with a warning, and **negative envelopes show in red**. **Pay card works**: it lowers the Credit card line, and you can't pay more than you owe.
- **Next:** Chapter 5, step 11: **the Target button** (details at the bottom).
- **⚠️ Real data:** don't run `localStorage.removeItem("envelope-budget")` unless you want to wipe everything. Backup (Export / Import) comes in Chapter 7.
- **roadmap.sh:** all 15 JavaScript Foundations lessons done, including Just Enough Browser JavaScript (the DOM, events).

## What works right now

Checked by running your code on Dec 25:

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
| Open the page | `Available: $…` and `Credit card: $0.00`, each on its own line |
| A card purchase in `transactions`, then `renderEnvelopes()` | `Credit card: $20.00` |
| Purchase form | Envelope (empty), Paid with (`Credit card` = `"card"`, `Cash` = `"cash"`), Amount, Description, `Add purchase`. Each label points to its own box; no duplicate ids |
| Purchase Envelope dropdown | Every envelope, no `Available`; updates with add / rename / delete |
| Purchase with no envelopes | `Add an envelope first.` |
| Purchase `Credit card` $20 from Groceries ($30) | `Spent $20.00.` Groceries $10.00, Credit card $20.00, Available unchanged, boxes empty |
| Purchase `Cash` $5 | `Spent $5.00.` Groceries $5.00, Credit card unchanged |
| Purchase `Credit card` $10 more | `Spent $10.00. Warning: that envelope is now at -$5.00.` Credit card $30.00 |
| Purchase `abc` / empty | The usual amount messages; nothing changes |
| Reload / delete Groceries | Balances stay / blocked |
| An envelope below $0 | Shown in **red** (class `negative`, `styles.css`); back to normal at $0.00 or more |
| Console: `createCardPayment(1000)` | `{id: "t-…", type: "card payment", amountCents: 1000, description: "card payment", date: "<today>"}` |
| `getCardBalance` / `getAvailable` on a test list with a $30 card purchase and a $10 card payment | `2000` / `0` |
| Pay card form | `Amount` box (hint `100.00`, number pad on a phone) and `Pay card` button. The label points to its own box; no duplicate ids. |
| Pay card empty / `abc` | The usual amount messages; nothing changes |
| Pay card `25` when you owe $20.00 | Blocked: `That's more than you owe ($20.00).` |
| Pay card `5`, then `15` | `Paid $5.00.` (Credit card $15.00), `Paid $15.00.` (Credit card $0.00). Available and envelopes unchanged |
| Pay card `1` when you owe nothing | Blocked: `That's more than you owe ($0.00).` |
| Reload after paying | The Credit card line stays |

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
| 116–164 | `renderEnvelopes()` | function | Builds the page: shows Available (line 117) and the Credit card line (line 118), empties the list, adds one `<li>` (with Rename and Delete buttons) per envelope, then rebuilds the To dropdown |
| 119 | `list` | variable (inside `renderEnvelopes`) | The Envelope list, `<ul id="envelope-list">` |
| 121 | `envelope` | loop variable (inside `renderEnvelopes`) | The current envelope object on each pass of the loop |
| 122 | `item` | variable (inside the loop) | The new `<li>` for the current envelope |
| 123 | `balanceCents` | variable (inside the loop) | The current envelope's balance in cents, e.g. `-500` |
| 124 | `balanceText` | variable (inside the loop) | `formatCents(balanceCents)`, e.g. `"-$5.00"` |
| 126–128 | the red `if` | inside the loop | `balanceCents < 0` → `item.classList.add("negative")` |
| 129 | `renameButton` | variable (inside the loop) | The current envelope's Rename button |
| 133–145 | the Rename click listener | arrow function | Asks for a name, stops on Cancel or blank, otherwise changes `envelope.name` (line 142), saves (143), redraws (144) |
| 134 | `typedName` | variable (inside the Rename listener) | What `prompt` returned, or `null` on Cancel |
| 138 | `cleanName` | variable (inside the Rename listener) | `typedName` without spaces at the start and end |
| 146 | `deleteButton` | variable (inside the loop) | The current envelope's Delete button |
| 150–160 | the Delete click listener | arrow function | Blocked with `Can't delete <name>: it has transactions.` (lines 151–154); otherwise removes it (line 156), shows `Deleted: <name>`, saves (158), redraws (159) |
| 155 | `index` | variable (inside the Delete listener) | This envelope's position in `envelopes` |
| 163 | `renderEnvelopeOptions();` | call (inside `renderEnvelopes`, after the loop) | Rebuilds the To dropdown on every draw |
| 166–191 | `renderEnvelopeOptions()` | function | Rebuilds all 3 envelope dropdowns: From (`Available` + envelopes), To and purchase Envelope (envelopes). value = `envelope.id`, text = `envelope.name` |
| 167 | `moveTo` | variable (inside `renderEnvelopeOptions`) | The To dropdown, `<select id="move-to">` |
| 169 | `moveFrom` | variable (inside `renderEnvelopeOptions`) | The From dropdown, `<select id="move-from">` |
| 171 | `purchaseEnvelope` | variable (inside `renderEnvelopeOptions`) | The purchase Envelope dropdown, `<select id="purchase-envelope">` |
| 173 | `availableOption` | variable (inside `renderEnvelopeOptions`) | The `Available` option, made before the loop |
| 178 | `option` | variable (inside the loop) | The current envelope's option for **To** |
| 182 | `fromOption` | variable (inside the loop) | The current envelope's option for **From** (an element can only be in one place) |
| 186 | `purchaseOption` | variable (inside the loop) | The current envelope's option for the **purchase** dropdown |
| 193 | `envForm` | variable | The add-envelope form |
| 194–206 | the add-envelope submit listener | function | Empty-name check, then adds the envelope (line 185), saves (202), redraws (203), empties the box, shows `Added: <name>` |
| 196 | `inputValue` | variable (inside the add-envelope listener) | The typed name, spaces removed |
| 208 | `moneyInForm` | variable | The Money in form |
| 209–225 | the Money in submit listener | function | Stops the reload, reads both boxes, checks the amount with `getAmountError`, then adds the money-in transaction (219), saves (220), redraws (221), empties both boxes, shows `Added: $…` |
| 211 | `amountText` | variable (inside the Money in listener) | The text in the Amount box, spaces removed |
| 212 | `descriptionText` | variable (inside the Money in listener) | The text in the Description box, spaces removed |
| 213 | `amountCents` | variable (inside the Money in listener) | `dollarsToCents(amountText)`, for the transaction and the message |
| 214 | `amountError` | variable (inside the Money in listener) | `getAmountError(amountText)`: a message, or `""` |
| 215–218 | the error `if` | inside the Money in listener | `amountError !== ""` → shows it in `money-in-message` and stops |
| 227 | `moveForm` | variable | The Move money form, `<form id="move-form">` |
| 228–264 | the Move submit listener | function connected to `moveForm` | Reads From / To / Amount; guards: no envelopes, bad amount, more than Available; turns `"available"` into `null`; then adds the move (259), saves (260), redraws (261), empties the Amount box, shows `Moved $…` |
| 230 | `fromValue` | variable (inside the Move listener) | From's `.value`: `"available"` (or an envelope id, step 7) |
| 231 | `toEnvelopeId` | variable (inside the Move listener) | To's `.value`: the chosen envelope's id, or `""` with no envelopes |
| 232 | `amountText` | variable (inside the Move listener) | The move Amount text, spaces removed |
| 233 | `amountCents` | variable (inside the Move listener) | `dollarsToCents(amountText)` |
| 234–237 | no-envelope check | `if` (inside the Move listener) | `toEnvelopeId === ""` → `Add an envelope first.` |
| 238–242 | amount check | inside the Move listener | `getAmountError(amountText)`, shown in `move-message` |
| 243–246 | `fromEnvelopeId` | `let` (inside the Move listener) | Starts as `fromValue`; set to `null` when it's `"available"` |
| 247–250 | not-enough-in-Available guard | `if` (inside the Move listener) | `fromEnvelopeId === null && amountCents > getAvailable(transactions)` → `Not enough in Available ($…).` |
| 251–254 | same-envelope guard | `if` (inside the Move listener) | `fromEnvelopeId === toEnvelopeId` → `Choose two different envelopes.` |
| 255–258 | not-enough-in-envelope guard | `if` (inside the Move listener) | `fromEnvelopeId !== null && amountCents > getEnvelopeBalance(fromEnvelopeId, transactions)` → `Not enough in that envelope ($…).` |
| 266 | `purchaseForm` | variable | The purchase form, `<form id="purchase-form">` |
| 267–294 | the purchase submit listener | function connected to `purchaseForm` | Reads the 4 boxes; guards: no envelope, bad amount; adds the purchase (283), saves (284), redraws (285), empties both boxes; message `Spent $…`, plus a warning if the envelope went below $0 (288–293) |
| 269–272 | `envelopeId`, `paidWith`, `amountText`, `descriptionText` | variables (inside the purchase listener) | The 4 boxes (the last 2 trimmed) |
| 288 | `balanceAfter` | variable (inside the purchase listener) | The envelope's balance after the purchase, for the warning |
| 296 | `payCardFrom` | variable | The Pay card form, `<form id="pay-card-form">` |
| 297–315 | the Pay card submit listener | function connected to `payCardFrom` | Reads the Amount box; guards: bad amount (302–305), more than you owe (306–309); adds the card payment (310), saves (311), redraws (312), empties the box, shows `Paid $….` |
| 299–301 | `amountText`, `amountCents`, `amountError` | variables (inside the Pay card listener) | The typed text (trimmed), the same amount in cents, and the error message or `""` |
| 317 | `loadData();` | function call | Loads the save once when the page opens, before the first draw |
| 318 | `renderEnvelopes();` | function call | Builds the page once when it first loads |
| 322–324 | `createEnvelope(name)` | function | Returns a new envelope object: `{ id: "env-…", name: name, targetCents: null }` |
| 326–331 | `createMoneyIn(amountCents, description)` | function | Returns a new transaction: `{ id: "t-…", type: "money in", amountCents, description, date: today }` |
| 327 | `today` | variable (inside `createMoneyIn`) | Today's date as `"2026-12-20"`, from `new Date().toLocaleDateString("en-CA")` (local time, not UTC) |
| 333–338 | `createMove(amountCents, fromEnvelopeId, toEnvelopeId)` | function | Returns a new transaction: `{ id: "t-…", type: "move", amountCents, description: "move", date: today, fromEnvelopeId, toEnvelopeId }`. `fromEnvelopeId` is `null` for "from Available" |
| 340–345 | `createPurchase(amountCents, description, envelopeId, paidWith)` | function | Returns a new purchase: `{ id: "t-…", type: "purchase", amountCents, description, date: today, envelopeId, paidWith }`. `paidWith` is `"cash"` or `"card"` |
| 347–352 | `createCardPayment(amountCents)` | function | Returns a new card payment: `{ id: "t-…", type: "card payment", amountCents, description: "card payment", date: today }`. No envelope and no `paidWith` |

### Page elements (`index.html`)

| Lines | id / class | Element | What it's for |
|---|---|---|---|
| 7 | — | `<link rel="stylesheet" href="styles.css">` | Loads `styles.css`: `.negative { color: red; }` |
| 8 | — | `<title>` | The browser tab's text |
| 12–34 | `envelopes-screen` | `<section>` | Holds everything on the Envelopes screen |
| 13 | `available-amount` | `<span>` inside `<p>Available: …</p>` | The Available number. JavaScript fills it (script line 117) |
| 14 | `card-amount` | `<span>` inside `<p>Credit card: …</p>` | The Credit card number. JavaScript fills it (script line 118) |
| 15–19 | `add-envelope-form` | `<form>` | The add-envelope form |
| 17 | `envelope-name-input` | `<input placeholder="Pets">` | The box where you type a new envelope's name |
| 20 | `envelope-message` | `<p>` | Messages like `Added: Pets`, `Deleted: Pets`, `Can't delete Food: …` |
| 21–22 | `envelope-list` | `<ul>` | The envelope list. JavaScript fills it |
| — | class `rename-button` / `delete-button` | `<button>` | One of each inside every envelope's `<li>`. JavaScript creates them |
| 23–32 | `move-form` | `<form>` | The Move money form |
| 25–26 | `move-from` | `<select>` | From. Empty in the HTML; JavaScript fills it with `Available` + envelopes |
| 28 | `move-to` | `<select>` | To. Empty in the HTML; JavaScript fills it with envelopes |
| 30 | `move-amount` | `<input inputmode="decimal" placeholder="500.00">` | The move Amount box |
| 31 | — | `<button type="submit">` | `Move money` |
| 33 | `move-message` | `<p>` | Messages for the Move money form |
| 35–65 | `activity-screen` | `<section>` | The Activity screen: Money in, purchases and Pay card |
| 36–42 | `money-in-form` | `<form>` | The Money in form |
| 38 | `money-in-amount` | `<input inputmode="decimal" placeholder="500.00">` | The Money in Amount box |
| 40 | `money-in-description` | `<input placeholder="Paycheck">` | The Money in Description box |
| 41 | — | `<button type="submit">` | `Add money` |
| 43 | `money-in-message` | `<p>` | Messages for the Money in form |
| 44–57 | `purchase-form` | `<form>` | The purchase form |
| 46 | `purchase-envelope` | `<select>` | Which envelope pays. Empty in the HTML; JavaScript fills it (step 5) |
| 48–51 | `purchase-paid-with` | `<select>` | Fixed options: `card` (Credit card, default) and `cash` (Cash) |
| 53 | `purchase-amount` | `<input inputmode="decimal" placeholder="25.00">` | The purchase Amount box |
| 55 | `purchase-description` | `<input placeholder="Groceries">` | The purchase Description box |
| 56 | — | `<button type="submit">` | `Add purchase` |
| 58 | `purchase-message` | `<p>` | Messages for the purchase form |
| 59–63 | `pay-card-form` | `<form>` | The Pay card form |
| 61 | `pay-card-amount` | `<input inputmode="decimal" placeholder="100.00">` | The Pay card Amount box |
| 62 | — | `<button type="submit">` | `Pay card` |
| 64 | `pay-card-message` | `<p>` | Messages for the Pay card form |
| 66 | — | `<script src="script.js">` | Loads your JavaScript, last thing inside `<body>` |

## Small fixes

- **Typo in a name:** `payCardFrom` → `payCardForm` on lines 296 and 297. It works today because both lines match, so change both together.
- **Optional, looks only:** lines 351 and 352 end in `}`, while `createPurchase` ends both in `};`. Both work.
- **Optional, comment typo:** line 321 says `Funcitions` → `Functions`.

(Dec 22: added the period on line 229 and the `;` on line 152.)

### Worth knowing: calculate, don't store

No balance is ever saved. Available, each envelope, and the Credit card line are all **recalculated from `transactions`** on every draw, so they can't drift out of sync.

### Worth knowing: guards vs. warnings

A **guard** stops an action before it happens (`return;`), as in moves. A **warning** lets it happen and only changes the message, as in purchases that overspend.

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

Code **outside** any function runs once, top to bottom, when the page loads. Code **inside** a listener's `{ }` runs later, each time the event happens. `amountCents` (line 213) must be inside the Money in listener, because it needs what was just typed, and `amountText` only exists in there.

### Worth knowing: why `createEnvelope` works even though it's at the bottom

Your add-envelope listener (line 201) uses `createEnvelope`, which is written below it (line 322). It still works because JavaScript reads every `function name() { }` declaration before it runs any code. That's called hoisting. It only applies to functions written with the `function` keyword, not to `const` variables.

### Worth knowing: `() => { }` vs `function () { }`

Your click listeners (lines 133 and 150) are arrow functions, `() => { }`. Your submit listeners (lines 194, 209, 228 and 267) use `function (event) { }`. For these listeners they work the same way; arrow functions are just a shorter way to write a function.

### Worth knowing: why `envelope.name` still works after `splice` (line 157)

`splice` on line 156 takes the envelope object out of the array, but the `envelope` variable still holds that object. So line 157 can still read its name.

---

## Next step (Chapter 5, step 11): the Target button

**Goal:** a `Target` button on each envelope that saves its monthly target. Step 12 draws the progress bar from it. Messages: `Target for Groceries: $300.00` and `Target removed: Groceries`

### New concept: `null` as "no target"

`null` means "nothing here on purpose". This step has 2 of them, and they mean different things:

| Code | What `null` means |
|---|---|
| `typedTarget === null` | You clicked **Cancel** in the prompt: change nothing |
| `envelope.targetCents = null` | This envelope **has no target** (how every new envelope starts, line 323) |

An empty prompt + OK gives `""`, not `null`. That's how the code tells "remove the target" from "Cancel".

### Where

`script.js`, inside the `for` loop of `renderEnvelopes`, between the end of the Rename listener (line 145) and `deleteButton` (line 146):

```js
143        saveData();
144        renderEnvelopes();
145      });
         // ← new code here
146      const deleteButton = document.createElement("button");
```

### What to write

**Make the button** (same 4 lines as your `renameButton`, lines 129–132)

1. **On a new line right below line 145:** create a constant called `targetButton`. Set it to a new `"button"` element.
2. **Next line:** set `targetButton`'s `.textContent` to `"Target"`.
3. **Next line:** set `targetButton`'s `.className` to `"target-button"`.
4. **Next line:** append `targetButton` to `item`.

**Ask for the target**

5. **Next line:** add a `"click"` listener to `targetButton`, using `() => { }`. Items 6–14 go inside its `{ }`.
6. **Inside the listener, first line:** create a constant called `typedTarget`. Set it to `prompt( )` called with these 3 pieces joined with `+`: `"Monthly target for "`, then `envelope.name`, then `" (leave empty for no target):"`
7. **Next line:** write an `if` that checks whether `typedTarget` is equal to `null`. Inside it: `return;`
8. **Next line, right below that `if`'s closing `}`:** create a constant called `targetText`. Set it to `typedTarget`, trimmed.

**Empty: remove the target**

9. **Next line:** write an `if` that checks whether `targetText` is equal to `""`. Inside it, 5 lines in this order:
   1. Set `envelope.targetCents` to `null`.
   2. Call `saveData()`.
   3. Call `renderEnvelopes()`.
   4. Set `envelope-message`'s `.textContent` to `"Target removed: "` joined with `envelope.name`.
   5. `return;`

**Guard: bad amount**

10. **Next line, right below that `if`'s closing `}`:** create a constant called `targetError`. Set it to `getAmountError` called with `targetText`.
11. **Next line:** write an `if` that checks whether `targetError` is not equal to `""`. Inside it:
    1. First line: set `envelope-message`'s `.textContent` to `targetError`.
    2. Next line: `return;`

**Change → save → draw → message**

12. **Next line, right below the guard's closing `}`:** set `envelope.targetCents` to `dollarsToCents` called with `targetText`.
13. **Next 2 lines:** call `saveData()`, then on the line below it call `renderEnvelopes()`.
14. **Next line:** set `envelope-message`'s `.textContent` to these 4 pieces joined with `+`: `"Target for "`, then `envelope.name`, then `": "`, then `formatCents(envelope.targetCents)`.
15. **Next line:** close the listener with `});`. `const deleteButton` comes right after it.

**Order after the change:**

```
145  });                     (Rename listener ends)
146  targetButton            (4 lines: create, text, class, append)
150  listener opens
151    typedTarget
152    if Cancel: return
155    targetText
156    if empty: remove the target, return
163    targetError
164    guard: bad amount
168    envelope.targetCents
169    saveData
170    renderEnvelopes
171    "Target for …" message
172  });
173  deleteButton            (already there)
```

### Why there

| Rule | Reason |
|---|---|
| Inside the `for` loop | Each envelope needs its own button, and `item` and `envelope` only exist in there |
| Between Rename and Delete | Buttons show in the order they're appended. Delete stays last, away from the others |
| Cancel check before `.trim()` | `null` has no `.trim()`, so Cancel would crash the listener |
| Empty check before `getAmountError` | `getAmountError("")` gives `"Type an amount."`, so you could never remove a target |

### Design notes: store the setting, calculate the rest

**Pattern:** a target is a **setting** on the envelope, not a transaction.

**Why it fits:** setting a target moves no money, so no balance changes. The progress will be calculated from the balance and the target on every draw, never saved.

| Tool | Same pattern |
|---|---|
| Zendesk | The SLA goal is a setting. "Time left" is calculated from it |
| Step counter app | You set 10,000 steps. The ring is calculated |

| If the new code goes… | Result |
|---|---|
| ✅ Inside the loop, before `deleteButton` | `[Rename] [Target] [Delete]` on every envelope |
| ❌ After the loop's closing `}` | `Uncaught ReferenceError: item is not defined`, and the dropdowns stay empty |
| ❌ `saveData()` above `envelope.targetCents = …` | The message looks right, but the new target is gone after a reload |

### Checks

These need a blank app. Do A, B, C, D in order.

**Part A: back up your real data.** In the Console:

```js
localStorage.setItem("envelope-budget-backup", localStorage.getItem("envelope-budget"));
```

```js
localStorage.getItem("envelope-budget-backup") !== null
```

The second line must give `true`. If it doesn't, stop here.

**Part B: start blank.** Run this in the Console, then reload the page:

```js
localStorage.removeItem("envelope-budget");
```

You should see Available `$0.00`, Credit card `$0.00`, and no envelopes.

**Part C: test.** Each row builds on the one before. After each row, run `envelopes[0].targetCents` in the Console.

| # | Do this | Message | `envelopes[0].targetCents` |
|---|---|---|---|
| 1 | Add an envelope called `Groceries` | `Added: Groceries` | `null` |
| 2 | Look at the envelope's buttons | `Rename`, `Target`, `Delete`, in that order | `null` |
| 3 | Click `Target`, type `300`, OK | `Target for Groceries: $300.00` | `30000` |
| 4 | Click `Target`, then Cancel | Doesn't change | `30000` |
| 5 | Click `Target`, type `abc`, OK | `Type the amount as a number, like 12.50.` | `30000` |
| 6 | Click `Target`, type `0`, OK | `The amount must be more than $0.` | `30000` |
| 7 | Click `Target`, type `250.50`, OK | `Target for Groceries: $250.50` | `25050` |
| 8 | Click `Target`, leave it empty, OK | `Target removed: Groceries` | `null` |
| 9 | Click `Target`, type `300`, OK | `Target for Groceries: $300.00` | `30000` |
| 10 | Reload the page | No message | `30000` |

Available stays **$0.00** and Groceries stays **$0.00** the whole time.

**Part D: restore your real data.** In the Console:

```js
localStorage.setItem("envelope-budget", localStorage.getItem("envelope-budget-backup"));
```

**Reload right away, before clicking anything.** Your real envelopes and balances are back.

### Gotchas

| Symptom | Fix |
|---|---|
| Row 4: `Uncaught TypeError` that mentions `null` | The Cancel check is missing, or it's below `targetText` |
| Row 8 says `Type an amount.` and the Console gives `25050` | Move the empty check above `targetError` |
| Row 8 says `Type an amount.` and the Console gives `null` | `return;` is missing at the end of the empty check |
| Row 3 gives `"300"` or `300` instead of `30000` | Use `dollarsToCents(targetText)`, not `targetText` |
| Row 10 gives `null` | `saveData()` is missing, or it's above `envelope.targetCents = …` |

**Commit:** `Add Target button to envelopes`

---

## Coming up (Chapter 5)

- **Step 12 (last of Chapter 5):** the progress bar: how full each envelope is compared with its target
