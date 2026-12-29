# Envelope Budget: Progress

Open this file first when you come back. It says what works, what each part of your code is, and exactly what to do next.

_Last updated: Tue Dec 29, 2026_

---

## Where you are

- **Done:** Chapters 1–3. Envelopes: add, rename, delete (protected when they have transactions). **Money in** from the page, with input checks. **Everything is saved** to `localStorage` after every change and **loaded when the page opens**. The app starts **blank** (no sample data).
- **Chapter 4 done** (Dec 22). Moves work Available → envelope and envelope → envelope, with 5 guards: no envelope, bad amount, not enough in Available, same envelope, not enough in that envelope.
- **Decided (Dec 22): cash + credit card.** Two lines at the top: **Available** (cash) and **Credit card** (what's owed, already taken from envelopes). Purchases pick Cash or Credit card; Pay card lowers the card line. One card in v1; the card line is always shown. Full rules in the spec.
- **Chapter 5 done** (Dec 25). **Purchases work**: Cash lowers only the envelope; Credit card lowers the envelope and raises the Credit card line; overspending goes through with a warning, and **negative envelopes show in red**. **Pay card works**: it lowers the Credit card line, and you can't pay more than you owe. Each envelope can have a **target** with a **progress bar**.
- **Chapter 6 done** (Dec 27). The **Transactions** list shows every transaction, newest at the top, and says what happened, like `Move: Available → Groceries`. Each one has a **Delete** button, and its money goes back where it came from. **Two tabs** switch between Envelopes and Activity.
- **Chapter 7 so far:** steps 1–2 done. **Export** downloads your data as `envelope-budget.json`, and **Import** loads it back in.
- **Next:** Chapter 7, step 3: **the Import checks** (details at the bottom).
- **Test data only:** you wipe the app with `localStorage.removeItem("envelope-budget")` before each test. No backup needed.
- **roadmap.sh:** all 15 JavaScript Foundations lessons done, including Just Enough Browser JavaScript (the DOM, events).

## What works right now

Checked by running your code on Dec 29:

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
| `localStorage.removeItem("envelope-budget")`, reload | Blank again |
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
| Any money in, move, purchase or card payment | A new line at the top of Transactions, like `2026-12-27 Groceries (card): Milk $20.00` |
| A blocked action, or adding an envelope | No new line |
| Reload | Same list, same order |
| Lines in Transactions | `Money in: Paycheck`, `Move: Groceries → Rent`, `Groceries (card): Milk`, `Card payment`. No description: `Money in`, `Groceries (cash)` |
| Rename an envelope | Its old transactions show the new name |
| Click `Delete` on a purchase | The money goes back to the envelope. If it was on the card, Credit card goes down too |
| Click `Delete` on a move / money in | The move is undone / Available goes down |
| Reload after deleting | It stays deleted |
| Delete all of an envelope's transactions | The envelope can be deleted: `Deleted: Groceries` |
| Open or reload the page | Opens on the Envelopes screen |
| Click `Activity` / `Envelopes` | Shows that screen, hides the other. The tab buttons stay |
| Change something on one screen, then switch | The other screen is up to date |
| Click `Export` | `envelope-budget.json` downloads with all envelopes and transactions. Message: `Exported: envelope-budget.json` |
| Import `envelope-budget.json` | Its envelopes and transactions replace what was in the app, and stay after a reload. Message: `Imported: envelope-budget.json` |
| Import the same file twice | Works both times |
| Console: `getEnvelopeName` with a test list (Rent = `"env-a"`, Food = `"env-b"`) | `"env-a"` → `"Rent"`, `"env-b"` → `"Food"`, `null` → `"Available"`, `"env-z"` → `"Unknown envelope"` |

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
| 92–102 | `getEnvelopeName(targetEnvelopeId, envelopes)` | function | An envelope's name from its id. `null` gives `"Available"`; an id with no match gives `"Unknown envelope"` |
| 104–119 | `getTransactionText(transaction, envelopes)` | function | The words for one line in the Transactions list, like `Move: Available → Groceries` or `Groceries (card): Milk` |
| 111 | `text` | `let` (inside `getTransactionText`) | Starts as `"Money in"`; replaced for a purchase (113); the description is added at the end (116) |
| 121–128 | `hasTransactions(targetEnvelopeId, transactions)` | function | `true` as soon as one transaction's `envelopeId`, `toEnvelopeId` or `fromEnvelopeId` matches; `false` if none do |
| 130–133 | `saveData()` | function | Saves `{ envelopes, transactions }` as JSON text in `localStorage` under the key `"envelope-budget"` |
| 131 | `data` | variable (inside `saveData`) | The object being saved |
| 135–143 | `loadData()` | function | Reads `"envelope-budget"`; if nothing is saved, stops; otherwise `JSON.parse`s it and replaces `envelopes` and `transactions` |
| 136 | `savedText` | variable (inside `loadData`) | The saved text, or `null` if nothing is saved |
| 140 | `saved` | variable (inside `loadData`) | The parsed object: `{ envelopes: […], transactions: […] }` |
| 145–228 | `renderEnvelopes()` | function | Builds the page: shows Available (line 146) and the Credit card line (line 147), empties the list, adds one `<li>` (with Rename, Target and Delete buttons) per envelope, then rebuilds the To dropdown |
| 148 | `list` | variable (inside `renderEnvelopes`) | The Envelope list, `<ul id="envelope-list">` |
| 150 | `envelope` | loop variable (inside `renderEnvelopes`) | The current envelope object on each pass of the loop |
| 151 | `item` | variable (inside the loop) | The new `<li>` for the current envelope |
| 152 | `balanceCents` | variable (inside the loop) | The current envelope's balance in cents, e.g. `-500` |
| 153 | `balanceText` | variable (inside the loop) | `formatCents(balanceCents)`, e.g. `"-$5.00"` |
| 155–157 | the red `if` | inside the loop | `balanceCents < 0` → `item.classList.add("negative")` |
| 158–164 | the target `if` | inside the loop | Only when the envelope has a target: adds ` of $…` (159) and the progress bar (160–163) |
| 160 | `progressBar` | variable (inside the target `if`) | The `<progress>` element. `.max` is the target, `.value` is the balance |
| 165 | `renameButton` | variable (inside the loop) | The current envelope's Rename button |
| 169–181 | the Rename click listener | arrow function | Asks for a name, stops on Cancel or blank, otherwise changes `envelope.name` (line 178), saves (179), redraws (180) |
| 170 | `typedName` | variable (inside the Rename listener) | What `prompt` returned, or `null` on Cancel |
| 174 | `cleanName` | variable (inside the Rename listener) | `typedName` without spaces at the start and end |
| 182 | `targetButton` | variable (inside the loop) | The current envelope's Target button |
| 186–208 | the Target click listener | arrow function | Asks for a monthly target. Cancel stops (188–190); empty removes the target (192–198); a bad amount shows a message (200–203); otherwise sets `envelope.targetCents` (204), saves (205), redraws (206), shows `Target for <name>: $…` |
| 187 | `typedTarget` | variable (inside the Target listener) | What `prompt` returned, or `null` on Cancel |
| 191 | `targetText` | variable (inside the Target listener) | `typedTarget` without spaces at the start and end |
| 199 | `targetError` | variable (inside the Target listener) | `getAmountError(targetText)`: a message, or `""` |
| 209 | `deleteButton` | variable (inside the loop) | The current envelope's Delete button |
| 213–223 | the Delete click listener | arrow function | Blocked with `Can't delete <name>: it has transactions.` (lines 214–217); otherwise removes it (line 219), shows `Deleted: <name>`, saves (221), redraws (222) |
| 218 | `index` | variable (inside the Delete listener) | This envelope's position in `envelopes` |
| 226 | `renderEnvelopeOptions();` | call (inside `renderEnvelopes`, after the loop) | Rebuilds the To dropdown on every draw |
| 227 | `renderTransactions();` | call (inside `renderEnvelopes`, after the loop) | Redraws the Transactions list on every draw |
| 230–255 | `renderEnvelopeOptions()` | function | Rebuilds all 3 envelope dropdowns: From (`Available` + envelopes), To and purchase Envelope (envelopes). value = `envelope.id`, text = `envelope.name` |
| 231 | `moveTo` | variable (inside `renderEnvelopeOptions`) | The To dropdown, `<select id="move-to">` |
| 233 | `moveFrom` | variable (inside `renderEnvelopeOptions`) | The From dropdown, `<select id="move-from">` |
| 235 | `purchaseEnvelope` | variable (inside `renderEnvelopeOptions`) | The purchase Envelope dropdown, `<select id="purchase-envelope">` |
| 237 | `availableOption` | variable (inside `renderEnvelopeOptions`) | The `Available` option, made before the loop |
| 242 | `option` | variable (inside the loop) | The current envelope's option for **To** |
| 246 | `fromOption` | variable (inside the loop) | The current envelope's option for **From** (an element can only be in one place) |
| 250 | `purchaseOption` | variable (inside the loop) | The current envelope's option for the **purchase** dropdown |
| 257–275 | `renderTransactions()` | function | Empties the Transactions list, then adds one line per transaction, newest at the top |
| 258 | `transactionList` | variable (inside `renderTransactions`) | The Transactions list, `<ul id="transaction-list">` |
| 260 | `transaction` | loop variable (inside `renderTransactions`) | The current transaction on each pass of the loop |
| 261 | `item` | variable (inside the loop) | The new `<li>` for the current transaction |
| 263 | `deleteButton` | variable (inside the loop) | The current transaction's Delete button |
| 267–272 | the transaction Delete click listener | arrow function | Finds the transaction's position (268), removes it (269), saves (270), redraws (271) |
| 268 | `index` | variable (inside the transaction Delete listener) | This transaction's position in `transactions` |
| 277 | `envForm` | variable | The add-envelope form |
| 278–290 | the add-envelope submit listener | function | Empty-name check, then adds the envelope (line 285), saves (286), redraws (287), empties the box, shows `Added: <name>` |
| 280 | `inputValue` | variable (inside the add-envelope listener) | The typed name, spaces removed |
| 292 | `moneyInForm` | variable | The Money in form |
| 293–309 | the Money in submit listener | function | Stops the reload, reads both boxes, checks the amount with `getAmountError`, then adds the money-in transaction (303), saves (304), redraws (305), empties both boxes, shows `Added: $…` |
| 295 | `amountText` | variable (inside the Money in listener) | The text in the Amount box, spaces removed |
| 296 | `descriptionText` | variable (inside the Money in listener) | The text in the Description box, spaces removed |
| 297 | `amountCents` | variable (inside the Money in listener) | `dollarsToCents(amountText)`, for the transaction and the message |
| 298 | `amountError` | variable (inside the Money in listener) | `getAmountError(amountText)`: a message, or `""` |
| 299–302 | the error `if` | inside the Money in listener | `amountError !== ""` → shows it in `money-in-message` and stops |
| 311 | `moveForm` | variable | The Move money form, `<form id="move-form">` |
| 312–348 | the Move submit listener | function connected to `moveForm` | Reads From / To / Amount; guards: no envelopes, bad amount, more than Available; turns `"available"` into `null`; then adds the move (343), saves (344), redraws (345), empties the Amount box, shows `Moved $…` |
| 314 | `fromValue` | variable (inside the Move listener) | From's `.value`: `"available"` (or an envelope id, step 7) |
| 315 | `toEnvelopeId` | variable (inside the Move listener) | To's `.value`: the chosen envelope's id, or `""` with no envelopes |
| 316 | `amountText` | variable (inside the Move listener) | The move Amount text, spaces removed |
| 317 | `amountCents` | variable (inside the Move listener) | `dollarsToCents(amountText)` |
| 318–321 | no-envelope check | `if` (inside the Move listener) | `toEnvelopeId === ""` → `Add an envelope first.` |
| 322–326 | amount check | inside the Move listener | `getAmountError(amountText)`, shown in `move-message` |
| 327–330 | `fromEnvelopeId` | `let` (inside the Move listener) | Starts as `fromValue`; set to `null` when it's `"available"` |
| 331–334 | not-enough-in-Available guard | `if` (inside the Move listener) | `fromEnvelopeId === null && amountCents > getAvailable(transactions)` → `Not enough in Available ($…).` |
| 335–338 | same-envelope guard | `if` (inside the Move listener) | `fromEnvelopeId === toEnvelopeId` → `Choose two different envelopes.` |
| 339–342 | not-enough-in-envelope guard | `if` (inside the Move listener) | `fromEnvelopeId !== null && amountCents > getEnvelopeBalance(fromEnvelopeId, transactions)` → `Not enough in that envelope ($…).` |
| 350 | `purchaseForm` | variable | The purchase form, `<form id="purchase-form">` |
| 351–378 | the purchase submit listener | function connected to `purchaseForm` | Reads the 4 boxes; guards: no envelope, bad amount; adds the purchase (367), saves (368), redraws (369), empties both boxes; message `Spent $…`, plus a warning if the envelope went below $0 (372–377) |
| 353–356 | `envelopeId`, `paidWith`, `amountText`, `descriptionText` | variables (inside the purchase listener) | The 4 boxes (the last 2 trimmed) |
| 372 | `balanceAfter` | variable (inside the purchase listener) | The envelope's balance after the purchase, for the warning |
| 380 | `payCardForm` | variable | The Pay card form, `<form id="pay-card-form">` |
| 381–399 | the Pay card submit listener | function connected to `payCardForm` | Reads the Amount box; guards: bad amount (386–389), more than you owe (390–393); adds the card payment (394), saves (395), redraws (396), empties the box, shows `Paid $….` |
| 383–385 | `amountText`, `amountCents`, `amountError` | variables (inside the Pay card listener) | The typed text (trimmed), the same amount in cents, and the error message or `""` |
| 401 | `envelopesTab` | variable | The Envelopes tab button |
| 402–405 | the Envelopes tab click listener | arrow function | Shows `envelopes-screen`, hides `activity-screen` |
| 407 | `activityTab` | variable | The Activity tab button |
| 408–411 | the Activity tab click listener | arrow function | Hides `envelopes-screen`, shows `activity-screen` |
| 413 | `exportButton` | variable | The Export button |
| 414–422 | the Export click listener | arrow function | Downloads all the data as `envelope-budget.json`: collects it (415), makes the file (416), makes a link to it (417–419), clicks the link (420), shows the message (421) |
| 415 | `data` | variable (inside the Export listener) | The object being exported: `{ envelopes, transactions }` |
| 416 | `file` | variable (inside the Export listener) | The file in memory, a `Blob` |
| 417 | `link` | variable (inside the Export listener) | The download link, never shown on the page |
| 423 | `importFile` | variable | The file input, `<input type="file" id="import-file">` |
| 424–434 | the Import change listener | `async` arrow function | Reads the picked file (425–427), replaces `envelopes` and `transactions` (428–429), saves (430), redraws (431), empties the file input (432), shows the message (433) |
| 425 | `file` | variable (inside the Import listener) | The picked file |
| 426 | `text` | variable (inside the Import listener) | The file's text |
| 427 | `saved` | variable (inside the Import listener) | The object made from the text: `{ envelopes, transactions }` |
| 436 | `loadData();` | function call | Loads the save once when the page opens, before the first draw |
| 437 | `renderEnvelopes();` | function call | Builds the page once when it first loads |
| 441–443 | `createEnvelope(name)` | function | Returns a new envelope object: `{ id: "env-…", name: name, targetCents: null }` |
| 445–450 | `createMoneyIn(amountCents, description)` | function | Returns a new transaction: `{ id: "t-…", type: "money in", amountCents, description, date: today }` |
| 446 | `today` | variable (inside `createMoneyIn`) | Today's date as `"2026-12-20"`, from `new Date().toLocaleDateString("en-CA")` (local time, not UTC) |
| 452–457 | `createMove(amountCents, fromEnvelopeId, toEnvelopeId)` | function | Returns a new transaction: `{ id: "t-…", type: "move", amountCents, description: "move", date: today, fromEnvelopeId, toEnvelopeId }`. `fromEnvelopeId` is `null` for "from Available" |
| 459–464 | `createPurchase(amountCents, description, envelopeId, paidWith)` | function | Returns a new purchase: `{ id: "t-…", type: "purchase", amountCents, description, date: today, envelopeId, paidWith }`. `paidWith` is `"cash"` or `"card"` |
| 466–471 | `createCardPayment(amountCents)` | function | Returns a new card payment: `{ id: "t-…", type: "card payment", amountCents, description: "card payment", date: today }`. No envelope and no `paidWith` |

### Page elements (`index.html`)

| Lines | id / class | Element | What it's for |
|---|---|---|---|
| 7 | — | `<link rel="stylesheet" href="styles.css">` | Loads `styles.css`: `.negative { color: red; }` |
| 8 | — | `<title>` | The browser tab's text |
| 12–15 | — | `<nav>` | The two tab buttons |
| 13 | `envelopes-tab` | `<button type="button">` | Shows the Envelopes screen |
| 14 | `activity-tab` | `<button type="button">` | Shows the Activity screen |
| 16–38 | `envelopes-screen` | `<section>` | Holds everything on the Envelopes screen |
| 17 | `available-amount` | `<span>` inside `<p>Available: …</p>` | The Available number. JavaScript fills it (script line 146) |
| 18 | `card-amount` | `<span>` inside `<p>Credit card: …</p>` | The Credit card number. JavaScript fills it (script line 147) |
| 19–23 | `add-envelope-form` | `<form>` | The add-envelope form |
| 21 | `envelope-name-input` | `<input placeholder="Pets">` | The box where you type a new envelope's name |
| 24 | `envelope-message` | `<p>` | Messages like `Added: Pets`, `Deleted: Pets`, `Can't delete Food: …` |
| 25–26 | `envelope-list` | `<ul>` | The envelope list. JavaScript fills it |
| — | class `rename-button` / `delete-button` | `<button>` | One of each inside every envelope's `<li>`. JavaScript creates them |
| 27–36 | `move-form` | `<form>` | The Move money form |
| 29–30 | `move-from` | `<select>` | From. Empty in the HTML; JavaScript fills it with `Available` + envelopes |
| 32 | `move-to` | `<select>` | To. Empty in the HTML; JavaScript fills it with envelopes |
| 34 | `move-amount` | `<input inputmode="decimal" placeholder="500.00">` | The move Amount box |
| 35 | — | `<button type="submit">` | `Move money` |
| 37 | `move-message` | `<p>` | Messages for the Move money form |
| 39–76 | `activity-screen` | `<section hidden>` | The Activity screen: Money in, purchases, Pay card and Transactions |
| 40–46 | `money-in-form` | `<form>` | The Money in form |
| 42 | `money-in-amount` | `<input inputmode="decimal" placeholder="500.00">` | The Money in Amount box |
| 44 | `money-in-description` | `<input placeholder="Paycheck">` | The Money in Description box |
| 45 | — | `<button type="submit">` | `Add money` |
| 47 | `money-in-message` | `<p>` | Messages for the Money in form |
| 48–61 | `purchase-form` | `<form>` | The purchase form |
| 50 | `purchase-envelope` | `<select>` | Which envelope pays. Empty in the HTML; JavaScript fills it (step 5) |
| 52–55 | `purchase-paid-with` | `<select>` | Fixed options: `card` (Credit card, default) and `cash` (Cash) |
| 57 | `purchase-amount` | `<input inputmode="decimal" placeholder="25.00">` | The purchase Amount box |
| 59 | `purchase-description` | `<input placeholder="Groceries">` | The purchase Description box |
| 60 | — | `<button type="submit">` | `Add purchase` |
| 62 | `purchase-message` | `<p>` | Messages for the purchase form |
| 63–67 | `pay-card-form` | `<form>` | The Pay card form |
| 65 | `pay-card-amount` | `<input inputmode="decimal" placeholder="100.00">` | The Pay card Amount box |
| 66 | — | `<button type="submit">` | `Pay card` |
| 68 | `pay-card-message` | `<p>` | Messages for the Pay card form |
| 70 | `transaction-list` | `<ul>` | The Transactions list. JavaScript fills it |
| 72 | `export-button` | `<button type="button">` | `Export` |
| 74 | `import-file` | `<input type="file" accept=".json">` | The Import file picker |
| 75 | `backup-message` | `<p>` | Messages for Export and Import |
| 77 | — | `<script src="script.js">` | Loads your JavaScript, last thing inside `<body>` |

## Small fixes

- **Optional, looks only:** lines 264 and 265 have no `;` at the end. They work, but your other lines have one.
- **Optional:** line 256 is a leftover `// new function here` comment. You can delete it, or change it to say what the function does.
- **Optional, comment typo:** line 440 says `Funcitions` → `Functions`.

### Worth knowing: `=` sets, `===` checks

`if (envelope.id = targetEnvelopeId)` **changes** the id, and then counts as true for any text that isn't empty. The clue: a function always gives back the **first** item. (Dec 27: `getEnvelopeName` returned `"Rent"` for every id.)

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

Code **outside** any function runs once, top to bottom, when the page loads. Code **inside** a listener's `{ }` runs later, each time the event happens. `amountCents` (line 297) must be inside the Money in listener, because it needs what was just typed, and `amountText` only exists in there.

### Worth knowing: why `createEnvelope` works even though it's at the bottom

Your add-envelope listener (line 285) uses `createEnvelope`, which is written below it (line 441). It still works because JavaScript reads every `function name() { }` declaration before it runs any code. That's called hoisting. It only applies to functions written with the `function` keyword, not to `const` variables.

### Worth knowing: `() => { }` vs `function () { }`

Your click listeners (lines 169 and 213) are arrow functions, `() => { }`. Your submit listeners (lines 278, 293, 312 and 351) use `function (event) { }`. For these listeners they work the same way; arrow functions are just a shorter way to write a function.

### Worth knowing: why `envelope.name` still works after `splice` (line 220)

`splice` on line 219 takes the envelope object out of the array, but the `envelope` variable still holds that object. So line 220 can still read its name.

---

## Next step (Chapter 7, step 3): the Import checks

**Goal:** a wrong file shows a message and changes nothing, and the app asks before it replaces your data. This is the last step of Chapter 7.

Messages: `That file isn't a backup from this app.` and `Import canceled.`

### New concept: `try` and `catch`

`JSON.parse` causes an error when the text isn't JSON, and an error stops the listener. `try` / `catch` lets you decide what happens instead.

```js
try {
  // code that might cause an error
} catch {
  // runs only if there was an error
}
```

Also new:

| Syntax | What it does |
|---|---|
| `confirm("Question?")` | Shows the question with OK and Cancel. Gives `true` for OK, `false` for Cancel |
| `let saved;` | Creates a variable with no value yet. A variable created inside `try { }` only exists inside it, so this one is created above |
| `undefined` | What you get from a property that doesn't exist, like `saved.envelopes` on the wrong file |

### What to write

All in `script.js`, inside the Import listener. Do these in order.

**1. Line 432: move it up**

```js
426    const text = await file.text();
       // ← move line 432 here
427    const saved = JSON.parse(text);
…
432    importFile.value = ""
```

- Cut line 432 and paste it right below line 426. Add the missing `;`.

**2. Line 428: replace it with `try` / `catch`**

```js
427    importFile.value = "";
428    const saved = JSON.parse(text);     // ← replace this line
429    envelopes = saved.envelopes;
```

- **First line:** create a `let` variable called `saved`, with no value.
- **Next line:** open a `try` block.
- **Next line, inside `try`:** set `saved` to `JSON.parse` called with `text`. No `const` or `let`.
- **Next line:** close `try` and open `catch`.
- **Next line, inside `catch`:** set `backup-message`'s `.textContent` to `"That file isn't a backup from this app."`
- **Next line:** `return;`
- **Next line:** close `catch` with `}`.

**3. Right below the `catch` block's `}`: two checks**

```js
    }                                // the catch block ends
    // ← new code here
    envelopes = saved.envelopes;
```

The first check, for a JSON file that isn't a backup:

- **First line:** write an `if` that checks whether `saved.envelopes` is equal to `undefined`, **or** `saved.transactions` is equal to `undefined`. "Or" is `||`.
- **Next line, inside the `if`:** set `backup-message`'s `.textContent` to `"That file isn't a backup from this app."`
- **Next line:** `return;`
- **Next line:** close the `if` with `}`.

The second check, right below it, asks before replacing:

- **First line:** write an `if` that checks whether `confirm("Replace everything in the app with this backup?")` is equal to `false`.
- **Next line, inside the `if`:** set `backup-message`'s `.textContent` to `"Import canceled."`
- **Next line:** `return;`
- **Next line:** close the `if` with `}`. `envelopes = saved.envelopes;` comes right after it.

### Checks

**Make 2 wrong files** in VS Code. Save both in your Downloads folder, and delete any old `envelope-budget.json` there.

| File name | What's in it |
|---|---|
| `broken.json` | `hello` |
| `other.json` | `{ "color": "blue" }` |

**Start blank.** Run this in the Console, then reload the page:

```js
localStorage.removeItem("envelope-budget");
```

Each row builds on the one before.

| # | Do this | Expected |
|---|---|---|
| 1 | Add an envelope called `Groceries` | `Added: Groceries` |
| 2 | Click `Activity`. Money in: Amount `500`, Description `Paycheck` | 1 line in Transactions |
| 3 | Click `Export` | `envelope-budget.json` downloads |
| 4 | Money in: Amount `25`, Description `Gift` | 2 lines in Transactions |
| 5 | Import `broken.json` | `That file isn't a backup from this app.` Still 2 lines |
| 6 | Import `other.json` | Same message. Still 2 lines |
| 7 | Import `envelope-budget.json`, then click Cancel | `Import canceled.` Still 2 lines |
| 8 | Import `envelope-budget.json`, then click OK | `Imported: envelope-budget.json`. Only the `Paycheck` line is left |
| 9 | Reload the page | Available **$500.00**, and `Groceries` is there |

### Gotchas

| Symptom | Fix |
|---|---|
| `ReferenceError: saved is not defined` | `saved` was created inside `try`. Put `let saved;` above `try` |
| Row 5: no message, and `SyntaxError: JSON.parse` in the Console | `JSON.parse(text)` is still outside `try` |
| Row 6: the question shows up | The `undefined` check is missing, it's below the `confirm` check, or its `return;` is missing |
| Row 5: the message shows, but so does `TypeError: saved is undefined` in the Console | `return;` is missing inside `catch` |
| Row 8: nothing happens | `importFile.value = "";` is still at the bottom. Move it right below `const text` |

**Commit:** `Add checks to Import`

---

## Coming up

- **Chapter 7 is done after this step.**
- **Design (CSS):** Claude helps directly with this part
- **Chapter 8, Ship:** GitHub Pages, Home Screen setup, README
