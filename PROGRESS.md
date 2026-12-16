# Envelope Budget: Progress

Open this file first when you come back. It says what works, what each part of your code is, and exactly what to do next.

_Last updated: Mon Dec 14, 2026 (evening)_

---

## Where you are

- **Done:** Chapter 1 (envelopes and balances show on the page) and **all of Chapter 2** (add, rename, delete envelopes; envelopes with transactions can't be deleted).
- **Next:** Chapter 3, step 1: **the Money in form** in `index.html` (details at the bottom).
- **roadmap.sh:** all 15 JavaScript Foundations lessons done, including Just Enough Browser JavaScript (the DOM, events).

## What works right now

Checked by running your code on Dec 14:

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

New envelopes, renames and deletes are undone when you reload the page. That's expected: saving comes later in Chapter 3.

## Map of your code (`script.js`)

| Lines | Name | What it is | What it does |
|---|---|---|---|
| 1–5 | `envelopes` | array of envelope objects | Your sample envelopes. Each has `id`, `name`, `targetCents` |
| 7–11 | `transactions` | array of transaction objects | Your sample money in, moves and purchases |
| 13–17 | `formatCents(cents)` | function | Turns cents into dollar text: `1250` → `"$12.50"` |
| 19–25 | `getTotalCents(transactions)` | function (practice) | Adds up every `amountCents`. The app doesn't use it |
| 27–35 | `getMoneyIn(transactions)` | function (practice) | Adds up only `"money in"`. The app doesn't use it |
| 37–47 | `getAvailable(transactions)` | function | Money in − money moved out of Available |
| 49–64 | `getEnvelopeBalance(targetEnvelopeId, transactions)` | function | One envelope's balance: moved in − moved out − spent |
| 66–73 | `hasTransactions(targetEnvelopeId, transactions)` | function | `true` as soon as one transaction's `envelopeId`, `toEnvelopeId` or `fromEnvelopeId` matches; `false` if none do |
| 75–115 | `renderEnvelopes()` | function | Builds the page: shows Available, empties the list, then adds one `<li>` (with working Rename and Delete buttons) per envelope |
| 77 | `list` | variable (inside `renderEnvelopes`) | The Envelope list, `<ul id="envelope-list">` |
| 79 | `envelope` | loop variable (inside `renderEnvelopes`) | The current envelope object on each pass of the loop |
| 80 | `item` | variable (inside the loop) | The new `<li>` for the current envelope |
| 81 | `balanceText` | variable (inside the loop) | The current envelope's balance as dollar text, e.g. `"$550.00"` |
| 83 | `renameButton` | variable (inside the loop) | The current envelope's Rename button, `<button class="rename-button">` |
| 87–98 | the Rename click listener | arrow function connected to `renameButton` | Asks for a name, stops on Cancel or a blank name, otherwise changes `envelope.name` and rebuilds the page |
| 88 | `typedName` | variable (inside the Rename listener) | What `prompt` returned: the typed text, or `null` if Cancel was clicked |
| 92 | `cleanName` | variable (inside the Rename listener) | `typedName` without spaces at the start and end |
| 99 | `deleteButton` | variable (inside the loop) | The current envelope's Delete button, `<button class="delete-button">` |
| 103–112 | the Delete click listener | arrow function connected to `deleteButton` | Stops with `Can't delete <name>: it has transactions.` if the envelope is used; otherwise removes it, shows `Deleted: <name>`, rebuilds the page |
| 104–107 | the protection `if` | inside the Delete listener | Calls `hasTransactions(envelope.id, transactions)`; if `true`, shows the message and `return`s |
| 108 | `index` | variable (inside the Delete listener) | This envelope's position in `envelopes`, from `indexOf` |
| 117 | `envForm` | variable | The form, `<form id="add-envelope-form">` |
| 118–129 | the submit listener | function connected to `envForm` | Runs each time the form is submitted (button click or Enter) |
| 120 | `inputValue` | variable (inside the submit listener) | The text typed in the box, with spaces at the start and end removed |
| 130 | `renderEnvelopes();` | function call | Builds the page once when it first loads |
| 132–134 | `createEnvelope(name)` | function | Returns a new envelope object: `{ id: "env-…", name: name, targetCents: null }` |

### Page elements (`index.html`)

| Lines | id / class | Element | What it's for |
|---|---|---|---|
| 11–22 | `envelopes-screen` | `<section>` | Holds everything on the Envelopes screen |
| 12–13 | `available-amount` | `<p>` | Available, in dollars. JavaScript fills it |
| 14–18 | `add-envelope-form` | `<form>` | The add-envelope form |
| 16 | `envelope-name-input` | `<input>` | The box where you type a new envelope's name |
| 19 | `envelope-message` | `<p>` | Messages like `Added: Pets`, `Deleted: Pets`, `Can't delete Food: …` |
| 20–21 | `envelope-list` | `<ul>` | The envelope list. JavaScript fills it |
| — | class `rename-button` | `<button>` | One Rename button inside each envelope's `<li>`. JavaScript creates them |
| — | class `delete-button` | `<button>` | One Delete button inside each envelope's `<li>`. JavaScript creates them |
| 23 | — | `<script src="script.js">` | Loads your JavaScript, last thing inside `<body>` |

## Small fixes

None open. (Dec 14: empty lines added around `hasTransactions`.)

### Worth knowing: why `createEnvelope` works even though it's at the bottom

Your submit listener (line 125) uses `createEnvelope`, which is written below it (line 132). It still works because JavaScript reads every `function name() { }` declaration before it runs any code. That's called hoisting. It only applies to functions written with the `function` keyword, not to `const` variables.

### Worth knowing: `() => { }` vs `function () { }`

Your click listeners (lines 87 and 103) are arrow functions, `() => { }`. Your submit listener (line 118) uses `function (event) { }`. For these listeners they work the same way; arrow functions are just a shorter way to write a function.

### Worth knowing: why `envelope.name` still works after `splice` (line 110)

`splice` on line 109 takes the envelope object out of the array, but the `envelope` variable still holds that object. So line 110 can still read its name.

---

## Next step (Chapter 3, step 1): The Money in form

Add a form where you type an amount of money coming in (a paycheck, a gift) and a short description. This step is **HTML only**: the form shows up, but clicking its button doesn't log anything yet. The next steps connect it.

It goes in its own `<section>`, because in the finished app money in lives on the **Activity** screen, not the Envelopes screen. For now both sections simply show one under the other; the tab bar that switches between them comes in Chapter 6.

### New concept: `inputmode="decimal"`

`inputmode` is an attribute (a setting written inside an element's opening tag) that tells a phone **which keyboard to show** when you tap the box. `inputmode="decimal"` shows a number pad with a decimal point. It changes only the keyboard: the box still accepts any text, and `.value` still gives back text.

| Box | Phone keyboard | Can a desktop user type letters? |
|---|---|---|
| `<input type="text">` | letters | yes |
| `<input type="text" inputmode="decimal">` | numbers and `.` | yes |
| `<input type="number">` | numbers (varies by phone) | it allows `e`, `-`, `+`, and an invalid entry gives back `""` |

Why not `type="number"`: browsers handle it differently, and it hides bad input from you by turning it into `""`. Your app's spec wants **your own** checks with plain messages (`$0`, negative, text, more than 2 decimals), so you need the exact text that was typed. `type="text"` with `inputmode="decimal"` gives you the right phone keyboard **and** the exact text.

### Where

File `index.html`, between the end of the Envelopes section and the `<script>` tag:

```html
22    </section>
23    <script src="script.js"></script>
```

The `<script>` tag must stay the last thing inside `<body>`, so the new section goes **above** it.

### What to write

1. **Create** a `<section>` with the id `activity-screen`.
2. Inside it, **create** a `<form>` with the id `money-in-form`.
3. Inside the form, **create** a `<label>` with the text `Amount`, whose `for` is `money-in-amount`.
4. Next, **create** an `<input>` with the id `money-in-amount`, `type="text"` and `inputmode="decimal"`.
5. Next, **create** a `<label>` with the text `Description`, whose `for` is `money-in-description`.
6. Next, **create** an `<input>` with the id `money-in-description` and `type="text"`.
7. Next, **create** a `<button>` with `type="submit"` and the text `Add money`.
8. After the form's closing `</form>`, still inside the section, **create** a `<p>` with the id `money-in-message`. Leave it empty: JavaScript will fill it, like `envelope-message`.

Your add-envelope form (lines 14–19) has the same shape, so you can look at it:

```html
14    <form id="add-envelope-form">
15      <label for="envelope-name-input">Envelope name</label>
16      <input id="envelope-name-input" type="text">
17      <button type="submit">Add envelope</button>
18    </form>
19    <p id="envelope-message"></p>
```

**Look-alike reminder:** a label's `for` must be exactly the same as its input's `id`. That's what connects them.

### Checks

Save, then reload the page.

| Do this | Expected |
|---|---|
| Look below the envelope list | `Amount` with a box, `Description` with a box, and an `Add money` button |
| Click the word `Amount` | The cursor jumps into the Amount box (proves `for` matches `id`) |
| Click the word `Description` | The cursor jumps into the Description box |
| Console: `document.getElementById("money-in-amount").inputMode` | `"decimal"` |
| Optional, on your phone or in DevTools' phone view: tap the Amount box | A number pad with a `.` |
| Click `Add money` | The page reloads by itself (the address may get a `?` at the end). **Expected:** there's no submit listener yet; the next step adds one with `event.preventDefault()`, like your envelope form on line 119 |
| Everything above the new form | Works the same as before |

**Gotcha:** if clicking `Amount` doesn't put the cursor in the box, the `for` and the `id` don't match exactly (check for a typo or a missing `-`).

**Commit message suggestion:** `Add the Money in form`

---

## Coming up (rest of Chapter 3)

1. **Read the form:** a submit listener on `money-in-form` that stops the reload and reads the amount text
2. **Dollars → cents:** turn text like `"12.50"` into `1250`
3. **Input checks:** reject an empty amount, `0`, a negative number, text, or more than 2 decimal places, with a plain message in `money-in-message`
4. **Log it:** create a `"money in"` transaction (with today's date), add it to `transactions`, rebuild the page so Available goes up
5. **Save** everything to `localStorage` under the key `envelope-budget`
6. **Load** it back when the page opens, so changes survive a reload
