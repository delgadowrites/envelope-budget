# Envelope Budget: Progress

Open this file first when you come back. It says what works, what each part of your code is, and exactly what to do next.

_Last updated: Fri Dec 25, 2026_

---

## Where you are

- **Done:** Chapters 1–3. Envelopes: add, rename, delete (protected when they have transactions). **Money in** from the page, with input checks. **Everything is saved** to `localStorage` after every change and **loaded when the page opens**. The app starts **blank** (no sample data): you're using it with your real data now.
- **Chapter 4 done** (Dec 22). Moves work Available → envelope and envelope → envelope, with 5 guards: no envelope, bad amount, not enough in Available, same envelope, not enough in that envelope.
- **Decided (Dec 22): cash + credit card.** Two lines at the top: **Available** (cash) and **Credit card** (what's owed, already taken from envelopes). Purchases pick Cash or Credit card; Pay card lowers the card line. One card in v1; the card line is always shown. Full rules in the spec.
- **Chapter 5 done** (Dec 25). **Purchases work**: Cash lowers only the envelope; Credit card lowers the envelope and raises the Credit card line; overspending goes through with a warning, and **negative envelopes show in red**. **Pay card works**: it lowers the Credit card line, and you can't pay more than you owe. Each envelope can have a **target** with a **progress bar**.
- **Next:** Chapter 6, step 1: **the transaction list** (details at the bottom).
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
| Click `Target`, type `300`, OK | `Target for Groceries: $300.00`; `envelopes[0].targetCents` is `30000`. It stays after a reload |
| Click `Target`, Cancel | Nothing changes |
| Click `Target`, type `abc` / `0` | The usual amount messages; the target doesn't change |
| Click `Target`, leave it empty, OK | `Target removed: Groceries`; `targetCents` is `null` |
| Rename an envelope with a target | It keeps its target |
| An envelope with a target | Shows `$50.00 of $200.00` and a bar (a quarter full). Below $0: empty bar. Above the target: full bar |
| An envelope with no target | No `of …`, no bar |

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
| 116–198 | `renderEnvelopes()` | function | Builds the page: shows Available (line 117) and the Credit card line (line 118), empties the list, adds one `<li>` (with Rename, Target and Delete buttons) per envelope, then rebuilds the To dropdown |
| 119 | `list` | variable (inside `renderEnvelopes`) | The Envelope list, `<ul id="envelope-list">` |
| 121 | `envelope` | loop variable (inside `renderEnvelopes`) | The current envelope object on each pass of the loop |
| 122 | `item` | variable (inside the loop) | The new `<li>` for the current envelope |
| 123 | `balanceCents` | variable (inside the loop) | The current envelope's balance in cents, e.g. `-500` |
| 124 | `balanceText` | variable (inside the loop) | `formatCents(balanceCents)`, e.g. `"-$5.00"` |
| 126–128 | the red `if` | inside the loop | `balanceCents < 0` → `item.classList.add("negative")` |
| 129–135 | the target `if` | inside the loop | Only when the envelope has a target: adds ` of $…` (130) and the progress bar (131–134) |
| 131 | `progressBar` | variable (inside the target `if`) | The `<progress>` element. `.max` is the target, `.value` is the balance |
| 136 | `renameButton` | variable (inside the loop) | The current envelope's Rename button |
| 140–152 | the Rename click listener | arrow function | Asks for a name, stops on Cancel or blank, otherwise changes `envelope.name` (line 149), saves (150), redraws (151) |
| 141 | `typedName` | variable (inside the Rename listener) | What `prompt` returned, or `null` on Cancel |
| 145 | `cleanName` | variable (inside the Rename listener) | `typedName` without spaces at the start and end |
| 153 | `targetButton` | variable (inside the loop) | The current envelope's Target button |
| 157–179 | the Target click listener | arrow function | Asks for a monthly target. Cancel stops (159–161); empty removes the target (163–169); a bad amount shows a message (171–174); otherwise sets `envelope.targetCents` (175), saves (176), redraws (177), shows `Target for <name>: $…` |
| 158 | `typedTarget` | variable (inside the Target listener) | What `prompt` returned, or `null` on Cancel |
| 162 | `targetText` | variable (inside the Target listener) | `typedTarget` without spaces at the start and end |
| 170 | `targetError` | variable (inside the Target listener) | `getAmountError(targetText)`: a message, or `""` |
| 180 | `deleteButton` | variable (inside the loop) | The current envelope's Delete button |
| 184–194 | the Delete click listener | arrow function | Blocked with `Can't delete <name>: it has transactions.` (lines 185–188); otherwise removes it (line 190), shows `Deleted: <name>`, saves (192), redraws (193) |
| 189 | `index` | variable (inside the Delete listener) | This envelope's position in `envelopes` |
| 197 | `renderEnvelopeOptions();` | call (inside `renderEnvelopes`, after the loop) | Rebuilds the To dropdown on every draw |
| 200–225 | `renderEnvelopeOptions()` | function | Rebuilds all 3 envelope dropdowns: From (`Available` + envelopes), To and purchase Envelope (envelopes). value = `envelope.id`, text = `envelope.name` |
| 201 | `moveTo` | variable (inside `renderEnvelopeOptions`) | The To dropdown, `<select id="move-to">` |
| 203 | `moveFrom` | variable (inside `renderEnvelopeOptions`) | The From dropdown, `<select id="move-from">` |
| 205 | `purchaseEnvelope` | variable (inside `renderEnvelopeOptions`) | The purchase Envelope dropdown, `<select id="purchase-envelope">` |
| 207 | `availableOption` | variable (inside `renderEnvelopeOptions`) | The `Available` option, made before the loop |
| 212 | `option` | variable (inside the loop) | The current envelope's option for **To** |
| 216 | `fromOption` | variable (inside the loop) | The current envelope's option for **From** (an element can only be in one place) |
| 220 | `purchaseOption` | variable (inside the loop) | The current envelope's option for the **purchase** dropdown |
| 227 | `envForm` | variable | The add-envelope form |
| 228–240 | the add-envelope submit listener | function | Empty-name check, then adds the envelope (line 235), saves (236), redraws (237), empties the box, shows `Added: <name>` |
| 230 | `inputValue` | variable (inside the add-envelope listener) | The typed name, spaces removed |
| 242 | `moneyInForm` | variable | The Money in form |
| 243–259 | the Money in submit listener | function | Stops the reload, reads both boxes, checks the amount with `getAmountError`, then adds the money-in transaction (253), saves (254), redraws (255), empties both boxes, shows `Added: $…` |
| 245 | `amountText` | variable (inside the Money in listener) | The text in the Amount box, spaces removed |
| 246 | `descriptionText` | variable (inside the Money in listener) | The text in the Description box, spaces removed |
| 247 | `amountCents` | variable (inside the Money in listener) | `dollarsToCents(amountText)`, for the transaction and the message |
| 248 | `amountError` | variable (inside the Money in listener) | `getAmountError(amountText)`: a message, or `""` |
| 249–252 | the error `if` | inside the Money in listener | `amountError !== ""` → shows it in `money-in-message` and stops |
| 261 | `moveForm` | variable | The Move money form, `<form id="move-form">` |
| 262–298 | the Move submit listener | function connected to `moveForm` | Reads From / To / Amount; guards: no envelopes, bad amount, more than Available; turns `"available"` into `null`; then adds the move (293), saves (294), redraws (295), empties the Amount box, shows `Moved $…` |
| 264 | `fromValue` | variable (inside the Move listener) | From's `.value`: `"available"` (or an envelope id, step 7) |
| 265 | `toEnvelopeId` | variable (inside the Move listener) | To's `.value`: the chosen envelope's id, or `""` with no envelopes |
| 266 | `amountText` | variable (inside the Move listener) | The move Amount text, spaces removed |
| 267 | `amountCents` | variable (inside the Move listener) | `dollarsToCents(amountText)` |
| 268–271 | no-envelope check | `if` (inside the Move listener) | `toEnvelopeId === ""` → `Add an envelope first.` |
| 272–276 | amount check | inside the Move listener | `getAmountError(amountText)`, shown in `move-message` |
| 277–280 | `fromEnvelopeId` | `let` (inside the Move listener) | Starts as `fromValue`; set to `null` when it's `"available"` |
| 281–284 | not-enough-in-Available guard | `if` (inside the Move listener) | `fromEnvelopeId === null && amountCents > getAvailable(transactions)` → `Not enough in Available ($…).` |
| 285–288 | same-envelope guard | `if` (inside the Move listener) | `fromEnvelopeId === toEnvelopeId` → `Choose two different envelopes.` |
| 289–292 | not-enough-in-envelope guard | `if` (inside the Move listener) | `fromEnvelopeId !== null && amountCents > getEnvelopeBalance(fromEnvelopeId, transactions)` → `Not enough in that envelope ($…).` |
| 300 | `purchaseForm` | variable | The purchase form, `<form id="purchase-form">` |
| 301–328 | the purchase submit listener | function connected to `purchaseForm` | Reads the 4 boxes; guards: no envelope, bad amount; adds the purchase (317), saves (318), redraws (319), empties both boxes; message `Spent $…`, plus a warning if the envelope went below $0 (322–327) |
| 303–306 | `envelopeId`, `paidWith`, `amountText`, `descriptionText` | variables (inside the purchase listener) | The 4 boxes (the last 2 trimmed) |
| 322 | `balanceAfter` | variable (inside the purchase listener) | The envelope's balance after the purchase, for the warning |
| 330 | `payCardFrom` | variable | The Pay card form, `<form id="pay-card-form">` |
| 331–349 | the Pay card submit listener | function connected to `payCardFrom` | Reads the Amount box; guards: bad amount (336–339), more than you owe (340–343); adds the card payment (344), saves (345), redraws (346), empties the box, shows `Paid $….` |
| 333–335 | `amountText`, `amountCents`, `amountError` | variables (inside the Pay card listener) | The typed text (trimmed), the same amount in cents, and the error message or `""` |
| 351 | `loadData();` | function call | Loads the save once when the page opens, before the first draw |
| 352 | `renderEnvelopes();` | function call | Builds the page once when it first loads |
| 356–358 | `createEnvelope(name)` | function | Returns a new envelope object: `{ id: "env-…", name: name, targetCents: null }` |
| 360–365 | `createMoneyIn(amountCents, description)` | function | Returns a new transaction: `{ id: "t-…", type: "money in", amountCents, description, date: today }` |
| 361 | `today` | variable (inside `createMoneyIn`) | Today's date as `"2026-12-20"`, from `new Date().toLocaleDateString("en-CA")` (local time, not UTC) |
| 367–372 | `createMove(amountCents, fromEnvelopeId, toEnvelopeId)` | function | Returns a new transaction: `{ id: "t-…", type: "move", amountCents, description: "move", date: today, fromEnvelopeId, toEnvelopeId }`. `fromEnvelopeId` is `null` for "from Available" |
| 374–379 | `createPurchase(amountCents, description, envelopeId, paidWith)` | function | Returns a new purchase: `{ id: "t-…", type: "purchase", amountCents, description, date: today, envelopeId, paidWith }`. `paidWith` is `"cash"` or `"card"` |
| 381–386 | `createCardPayment(amountCents)` | function | Returns a new card payment: `{ id: "t-…", type: "card payment", amountCents, description: "card payment", date: today }`. No envelope and no `paidWith` |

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

- **Typo in a name:** `payCardFrom` → `payCardForm` on lines 330 and 331. It works today because both lines match, so change both together.
- **Match your other checks:** line 129 uses `!= null`. Your other `if`s use `!==`, so change it to `!== null`. It works the same here.
- **Optional, looks only:** lines 385 and 386 end in `}`, while `createPurchase` ends both in `};`. Both work.
- **Optional, comment typo:** line 355 says `Funcitions` → `Functions`.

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

Code **outside** any function runs once, top to bottom, when the page loads. Code **inside** a listener's `{ }` runs later, each time the event happens. `amountCents` (line 247) must be inside the Money in listener, because it needs what was just typed, and `amountText` only exists in there.

### Worth knowing: why `createEnvelope` works even though it's at the bottom

Your add-envelope listener (line 235) uses `createEnvelope`, which is written below it (line 356). It still works because JavaScript reads every `function name() { }` declaration before it runs any code. That's called hoisting. It only applies to functions written with the `function` keyword, not to `const` variables.

### Worth knowing: `() => { }` vs `function () { }`

Your click listeners (lines 140 and 184) are arrow functions, `() => { }`. Your submit listeners (lines 228, 243, 262 and 301) use `function (event) { }`. For these listeners they work the same way; arrow functions are just a shorter way to write a function.

### Worth knowing: why `envelope.name` still works after `splice` (line 191)

`splice` on line 190 takes the envelope object out of the array, but the `envelope` variable still holds that object. So line 191 can still read its name.

---

## Next step (Chapter 6, step 1): the transaction list

**Goal:** a `Transactions` list on the page with one line per transaction, newest at the top, like `2026-12-25 Milk $20.00`. Step 2 improves the wording of each line.

### New concept: `prepend`

`prepend` adds an element at the **start**. It's the opposite of `append`, which you already use.

| Code | Where the new `item` goes |
|---|---|
| `list.append(item)` | At the bottom |
| `transactionList.prepend(item)` | At the top |

`transactions` is stored oldest first. Prepending each one pushes the older ones down, so the newest ends up on top.

### Where

3 places. Do them in this order, so the line numbers stay right.

**Place 1:** `index.html`, between lines 64 and 65:

```html
63      </form>
64      <p id="pay-card-message"></p>
        <!-- ← new code here -->
65    </section>
```

**Place 2:** `script.js`, between the end of `renderEnvelopeOptions` (line 225) and `envForm` (line 227):

```js
225  };
226
     // ← new function here, then one empty line
227  const envForm = document.getElementById("add-envelope-form");
```

**Place 3:** `script.js`, at the end of `renderEnvelopes`, between lines 197 and 198:

```js
196    }
197    renderEnvelopeOptions();
       // ← new code here
198  };
```

### What to write

**Place 1: the empty list (`index.html`)**

1. **On a new line right below line 64:** create an `<h2>` with the text `Transactions`.
2. **Next line, right above `</section>`:** create an empty `<ul>` with the id `transaction-list`.

**Place 2: the function (`script.js`)**

3. **On a new line right below the empty line 226:** create a function called `renderTransactions` with no parameters. Items 4–9 go inside its `{ }`.
4. **Inside the function, first line:** create a constant called `transactionList`. Set it to the element with the id `transaction-list`.
5. **Next line:** call `replaceChildren()` on `transactionList`, to empty it.
6. **Next line:** start a `for` loop that goes through `transactions`. Call the loop variable `transaction`. Items 7–9 go inside the loop.
7. **Inside the loop, first line:** create a constant called `item`. Set it to a new `"li"` element.
8. **Next line:** set `item`'s `.textContent` to these 5 pieces joined with `+`: `transaction.date`, then `" "`, then `transaction.description`, then `" "`, then `formatCents(transaction.amountCents)`.
9. **Next line:** prepend `item` to `transactionList`. Close the loop, then the function. Leave one empty line before `envForm`.

**Place 3: the call (`script.js`)**

10. **On a new line right below line 197, above the `};`:** call `renderTransactions()`.

**Order after the change (`script.js`):**

```
196    }                            (the envelope loop ends)
197    renderEnvelopeOptions();     (already there)
198    renderTransactions();        (new)
199  };
…
226  };                             (renderEnvelopeOptions ends)
227  (empty line)
228  renderTransactions function
229    transactionList
230    empty it
231    loop opens
232      item
233      item's text
234      prepend item
235    loop closes
236  };
237  (empty line)
238  envForm                        (already there)
```

### Why there

| Rule | Reason |
|---|---|
| Inside `activity-screen` | The Activity screen is where transactions live |
| `replaceChildren()` before the loop | The list is rebuilt on every draw. Without emptying it, every transaction shows again each time |
| Called at the end of `renderEnvelopes` | Every action already calls `renderEnvelopes()`, so the list updates everywhere with 1 line |
| The call goes **after** the loop's `}` | Inside the loop it would run once per envelope, and never with no envelopes |

### Design notes: one source, several views

**Pattern:** one list of data, drawn in several ways. `transactions` already gives you Available, Credit card and the envelope balances. Now it also gives you the history.

**Why it fits:** all of them are drawn from the same array, so the history always matches the balances.

| Tool | Same pattern |
|---|---|
| Bank app | The balance and the history come from the same transactions |
| Zendesk | One set of tickets, shown as different views |

| If… | Result |
|---|---|
| ✅ Call after `renderEnvelopeOptions();` | The list updates after every action |
| ❌ Call inside the envelope loop | With no envelopes, the list stays empty even after Money in |
| ❌ Call at the bottom of the file, next to `renderEnvelopes();` | It draws once when the page opens. New transactions only show after a reload |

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

You should see Available `$0.00`, Credit card `$0.00`, no envelopes, and the `Transactions` heading with nothing under it.

**Part C: test.** Each row builds on the one before. `<today>` is today's date, like `2026-12-25`.

| # | Do this | Top line of the list | Lines in the list |
|---|---|---|---|
| 1 | Money in: Amount `500`, Description `Paycheck`, click `Add money` | `<today> Paycheck $500.00` | 1 |
| 2 | Add an envelope called `Groceries` | Same: an envelope isn't a transaction | 1 |
| 3 | Move: From `Available`, To `Groceries`, Amount `50`, click `Move money` | `<today> move $50.00` | 2 |
| 4 | Purchase: `Groceries`, `Credit card`, Amount `20`, Description `Milk`, click `Add purchase` | `<today> Milk $20.00` | 3 |
| 5 | Pay card: Amount `20`, click `Pay card` | `<today> card payment $20.00` | 4 |
| 6 | Pay card: Amount `1`, click `Pay card` | Same: `That's more than you owe ($0.00).` | 4 |
| 7 | Reload the page | `<today> card payment $20.00` | 4 |

At the end, Available is **$450.00**, Credit card is **$0.00** and Groceries is **$30.00**. `Paycheck` is the bottom line.

**Part D: restore your real data.** In the Console:

```js
localStorage.setItem("envelope-budget", localStorage.getItem("envelope-budget-backup"));
```

**Reload right away, before clicking anything.** Your real envelopes and balances are back, and your real transactions are now listed.

### Gotchas

| Symptom | Fix |
|---|---|
| Row 1: nothing in the list | The call is missing, or it's inside the envelope loop |
| `Uncaught TypeError` that mentions `null` when the page loads | The `<ul>`'s id isn't exactly `transaction-list` |
| Row 3 shows 3 lines instead of 2 | `transactionList.replaceChildren();` is missing |
| `Paycheck` is at the top in row 4 | You used `append`. Use `prepend` |
| A line shows `undefined` | A property name is misspelled: `date`, `description`, `amountCents` |

**Commit:** `Add transaction list`

---

## Coming up (Chapter 6)

- **Step 2:** clearer lines: what kind of transaction it is and which envelope it used
- **Step 3:** delete a transaction
- **Step 4:** the tab bar (HTML)
- **Step 5:** the tabs switch between Envelopes and Activity
